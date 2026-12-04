import { notFound } from 'next/navigation';
import { REVISE_SUBJECTS } from '../../../lib/notes';
import { lessons, subjectAnimationsPath } from '../../../lib/animations';
import { animationMetadata, AnimationBreadcrumb, AnimationLayout, LessonCard, RelatedStudy } from '../animation-ui';

type Props = { params: { subject: string } };
export const dynamicParams = false;
export function generateStaticParams() {
  return REVISE_SUBJECTS.map(({ slug }) => ({ subject: slug }));
}

export function generateMetadata({ params }: Props) {
  const subject = REVISE_SUBJECTS.find(({ slug }) => slug === params.subject);
  if (!subject) return {};
  const topics = lessons.filter((lesson) => lesson.subject === subject.slug).slice(-2).map((lesson) => lesson.title.toLowerCase()).join(' and ');
  return animationMetadata(`${subject.name} Animations for FMGE`, `Explore ${subject.name} with silent, step-by-step animations on MedSetu, including ${topics}.`, subjectAnimationsPath(subject.slug));
}

export default function SubjectAnimations({ params }: Props) {
  const subject = REVISE_SUBJECTS.find(({ slug }) => slug === params.subject);
  if (!subject) notFound();
  return <AnimationLayout>
    <div className="animation-container">
      <AnimationBreadcrumb entries={[{ name: subject.name, href: subjectAnimationsPath(subject.slug) }]} />
      <div className="animation-title">
        <h1>{subject.name} animations</h1>
        <p>Explore mechanisms and spatial relationships at your own pace.</p>
      </div>
      <section aria-labelledby="lessons-title" className="animation-catalogue">
        <h2 id="lessons-title">Available lessons</h2>
        <ul className="animation-grid">
          {lessons.filter((lesson) => lesson.subject === subject.slug).map((lesson) => <LessonCard key={lesson.slug} lesson={lesson} />)}
        </ul>
      </section>
      <RelatedStudy subject={subject.slug} />
    </div>
  </AnimationLayout>;
}
