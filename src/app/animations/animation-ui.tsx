import Link from 'next/link';
import type { Metadata } from 'next';
import { SiteHeader } from '../../components/SiteHeader';
import { SiteFooter } from '../../components/SiteChrome';
import { animationsPath, lessonPath, subjectAnimationsPath, type AnimationLesson } from '../../lib/animations';
import { CardArrow } from './CardArrow';
import './animations.css';

const origin = 'https://med-setu.netlify.app';

export function animationMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | MedSetu`;
  return {
    title: fullTitle, description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website', siteName: 'MedSetu by Naitik Library', title: fullTitle, description, url: path,
      images: [{ url: '/og.png', width: 1200, height: 630, alt: 'MedSetu by Naitik Library' }],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: ['/og.png'] },
  };
}

export function AnimationLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-screen flex-col">
    <SiteHeader />
    <main id="content" className="animation-shell flex-1">{children}</main>
    <SiteFooter />
  </div>;
}

export function AnimationBreadcrumb({ entries }: { entries: { name: string; href: string }[] }) {
  const items = [{ name: 'MedSetu', href: '/' }, { name: 'Learn with Animations', href: animationsPath }, ...entries];
  return <>
    <nav aria-label="Breadcrumb" className="animation-breadcrumb"><ol>
      {items.map(({ name, href }, index) => <li key={href}>{index === items.length - 1
        ? <span aria-current="page">{name}</span>
        : <Link href={href}>{name}</Link>}</li>)}
    </ol></nav>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: items.map(({ name, href }, index) => ({ '@type': 'ListItem', position: index + 1, name, item: `${origin}${href}` })),
    }) }} />
  </>;
}

export function LessonCard({ lesson }: { lesson: AnimationLesson }) {
  return <li>
    <Link href={lessonPath(lesson)} prefetch={false} className="animation-card">
      <div>
        <h3>{lesson.title}</h3>
        <p>{lesson.summary}</p>
      </div>
      <CardArrow />
    </Link>
  </li>;
}

export function RelatedStudy({ subject }: { subject: string }) {
  return <nav aria-label="Related study resources" className="animation-related">
    <Link href={subjectAnimationsPath(subject)}>Subject animations</Link>
    <Link href={`/notes/${subject}/`}>Short notes</Link>
    <Link href={`/flashcards/${subject}/`}>Flashcards</Link>
    <Link href={`/qbank/${subject}/`}>Question bank</Link>
  </nav>;
}
