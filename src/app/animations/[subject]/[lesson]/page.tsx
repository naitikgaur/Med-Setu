import { notFound } from 'next/navigation';
import Link from 'next/link';
import { REVISE_SUBJECTS, getNotes } from '../../../../lib/notes';
import { lessons, lessonPath, matchesLessonTopic, subjectAnimationsPath } from '../../../../lib/animations';
import LazyModel from '../../../../components/animations/LazyModel';
import { animationMedia } from '../../../../lib/animation-media';
import { Player } from '../../../../components/animations/Player';
import { animationMetadata, AnimationBreadcrumb, AnimationLayout, LessonCard, RelatedStudy } from '../../animation-ui';

type Props = { params: { subject: string; lesson: string } };
export const dynamicParams = false;
export function generateStaticParams() {
  return lessons.map(({ slug, subject }) => ({ lesson: slug, subject }));
}

export function generateMetadata({ params }: Props) {
  const lesson = lessons.find(({ subject, slug }) => subject === params.subject && slug === params.lesson);
  if (!lesson) return {};
  const media = animationMedia[lesson.slug];
  const metadata = animationMetadata(`${lesson.title} ${media?.kind === 'model' ? '3D Model' : 'Animation'}`, lesson.summary, lessonPath(lesson));
  if (media?.kind === 'clip') {
    metadata.openGraph = { ...metadata.openGraph, images: [{ url: media.poster, alt: lesson.title }] };
    metadata.twitter = { ...metadata.twitter, images: [media.poster] };
  }
  return metadata;
}

export default function AnimationLessonPage({ params }: Props) {
  const lesson = lessons.find(({ subject, slug }) => subject === params.subject && slug === params.lesson);
  const subject = REVISE_SUBJECTS.find(({ slug }) => slug === params.subject);
  if (!lesson || !subject) notFound();
  const noteIndex = getNotes(subject.slug)?.topics.findIndex((topic) => matchesLessonTopic(lesson, topic.title)) ?? -1;
  const media = animationMedia[lesson.slug];
  const related = lessons.filter((candidate) => candidate.subject === subject.slug && candidate.slug !== lesson.slug);
  return <AnimationLayout>
    <article className="animation-container animation-article">
      <AnimationBreadcrumb entries={[
        { name: subject.name, href: subjectAnimationsPath(subject.slug) },
        { name: lesson.title, href: lessonPath(lesson) },
      ]} />
      <div className="animation-title">
        <h1>{lesson.title}</h1>
        <p>{lesson.summary}</p>
      </div>
      {media?.kind === 'model' ? <LazyModel src={media.src} /> : media?.kind === 'clip' ? (
        <div className="animation-player">
          <video className="animation-video" src={media.src} poster={media.poster} controls
            controlsList="nodownload" preload="none" playsInline aria-label={lesson.title} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            '@context': 'https://schema.org', '@type': 'VideoObject',
            name: lesson.title, description: lesson.summary, uploadDate: media.date,
            thumbnailUrl: `https://med-setu.netlify.app${media.poster}`,
            contentUrl: `https://med-setu.netlify.app${media.src}`,
          }) }} />
        </div>
      ) : <Player lesson={lesson} />}
      <div className="animation-reading">
        <section>
          <h2>Lesson summary</h2>
          <ol>{lesson.steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol>
        </section>
        <aside>
          <h2>Reference and review</h2>
          <p>Source-checked study material. Independent medical review pending.</p>
          <a href={lesson.reference.url}>{lesson.reference.title}</a>
          {media && <div className="mt-4 border-t border-line pt-2">
            <a href={media.source}>Original media by {media.author}</a>
            <p>{media.licenseUrl ? <a href={media.licenseUrl}>{media.license}</a> : media.license}</p>
            <p>{media.changes}</p>
          </div>}
          {noteIndex >= 0 && <Link href={`/notes/${subject.slug}/#topic-${noteIndex + 1}`}>Related short notes</Link>}
        </aside>
      </div>
      <section className="animation-catalogue" aria-labelledby="related-lessons-title">
        <h2 id="related-lessons-title">More {subject.name} animations</h2>
        <ul className="animation-grid">
          {related.map((candidate) => <LessonCard key={candidate.slug} lesson={candidate} />)}
        </ul>
      </section>
      <RelatedStudy subject={subject.slug} />
    </article>
  </AnimationLayout>;
}
