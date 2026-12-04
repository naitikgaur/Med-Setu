// build-seo-files.mjs — regenerate public/sitemap.xml and public/feed.xml.
//
// Sitemap rules (2026-11-28, from the SEO/GEO research dossier):
// - Google ignores <priority> and <changefreq> entirely — they are omitted.
// - <lastmod> is used ONLY because ours is honest: blog posts carry their
//   real frontmatter dateModified, /blog/ carries the newest post date, and
//   every other page carries 2026-11-25, the date of the last sitewide edit
//   pass (V8). Never stamp the build date on all URLs.
// - The URL inventory is the union of the previous sitemap's <loc> list and
//   every article in src/data/blog/ — nothing is invented.
//
// Feed: RSS 2.0 with the 30 most recent posts. Discovery aid for Google,
// Bing and feed readers; complements (never replaces) the XML sitemap.

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://med-setu.netlify.app';
const SITEWIDE_EDIT_DATE = '2026-11-25';

// ---- blog inventory -------------------------------------------------------
const blogDir = join(root, 'src', 'data', 'blog');
const posts = readdirSync(blogDir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const raw = readFileSync(join(blogDir, f), 'utf8');
    const fm = {};
    const m = raw.match(/^---\n([\s\S]*?)\n---/);
    for (const line of (m ? m[1] : '').split('\n')) {
      const i = line.indexOf(':');
      if (i > 0) fm[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
    return {
      slug: fm.slug,
      title: fm.title || fm.slug,
      excerpt: fm.excerpt || '',
      category: fm.category || '',
      datePublished: fm.datePublished || '2026-11-24',
      dateModified: fm.dateModified || fm.datePublished || '2026-11-24',
    };
  });

// ---- sitemap --------------------------------------------------------------
const prev = readFileSync(join(root, 'public', 'sitemap.xml'), 'utf8');
const prevLocs = [...prev.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1]);

const lastmod = new Map();
for (const p of posts) lastmod.set(`${ORIGIN}/blog/${p.slug}/`, p.dateModified);
const newestPost = posts.map((p) => p.dateModified).sort().at(-1);
lastmod.set(`${ORIGIN}/blog/`, newestPost);

const animationLessons = JSON.parse(readFileSync(join(root, 'src', 'data', 'animations', 'lessons.json'), 'utf8'));
const locs = new Set(prevLocs.filter((url) => !url.startsWith(`${ORIGIN}/animations/`)));
locs.add(`${ORIGIN}/animations/`);
for (const lesson of animationLessons) {
  const subject = `${ORIGIN}/animations/${lesson.subject}/`;
  locs.add(subject);
  locs.add(`${subject}${lesson.slug}/`);
}
for (const p of posts) locs.add(`${ORIGIN}/blog/${p.slug}/`);

const urls = [...locs].sort((a, b) => {
  // homepage first, then alphabetical for stable diffs
  if (a === `${ORIGIN}/`) return -1;
  if (b === `${ORIGIN}/`) return 1;
  return a.localeCompare(b);
});

const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls
    .map((u) => {
      const date = lastmod.get(u) || (u.startsWith(`${ORIGIN}/animations/`) ? '' : SITEWIDE_EDIT_DATE);
      return `  <url>\n    <loc>${u}</loc>${date ? `\n    <lastmod>${date}</lastmod>` : ''}\n  </url>`;
    })
    .join('\n') +
  `\n</urlset>\n`;
writeFileSync(join(root, 'public', 'sitemap.xml'), sitemap);
console.log(`sitemap.xml: ${urls.length} URLs`);

// ---- RSS feed ---------------------------------------------------------------
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const recent = [...posts]
  .sort((a, b) => b.datePublished.localeCompare(a.datePublished) || a.title.localeCompare(b.title))
  .slice(0, 30);
const rfc822 = (iso) => new Date(`${iso}T06:00:00+05:30`).toUTCString();

const feed =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n` +
  `<title>MedSetu Blog — FMGE guides by Naitik Library</title>\n` +
  `<link>${ORIGIN}/blog/</link>\n` +
  `<atom:link href="${ORIGIN}/feed.xml" rel="self" type="application/rss+xml"/>\n` +
  `<description>Free guides for FMGE aspirants and medical students: preparation plans, subject strategy, revision science, MBBS abroad, research explained and careers. By Naitik Library, New Delhi.</description>\n` +
  `<language>en-IN</language>\n` +
  `<lastBuildDate>${rfc822(newestPost)}</lastBuildDate>\n` +
  recent
    .map(
      (p) =>
        `<item>\n<title>${esc(p.title)}</title>\n<link>${ORIGIN}/blog/${p.slug}/</link>\n<guid isPermaLink="true">${ORIGIN}/blog/${p.slug}/</guid>\n<pubDate>${rfc822(p.datePublished)}</pubDate>\n<category>${esc(p.category)}</category>\n<description>${esc(p.excerpt)}</description>\n</item>`,
    )
    .join('\n') +
  `\n</channel>\n</rss>\n`;
writeFileSync(join(root, 'public', 'feed.xml'), feed);
console.log(`feed.xml: ${recent.length} items`);
