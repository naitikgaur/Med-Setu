import Link from 'next/link';
import { REVISE_SUBJECTS } from '../../lib/notes';
import { animationsPath, lessons, lessonPath, subjectAnimationsPath } from '../../lib/animations';
import Filter from './Filter';
import { CardArrow } from './CardArrow';
import { animationMetadata, AnimationBreadcrumb, AnimationLayout } from './animation-ui';

const description = 'Explore silent medical animations for FMGE and MBBS across 19 subjects. Pause, replay or step through processes at your own pace.';
export const metadata = animationMetadata('Learn with Animations for FMGE & MBBS', description, animationsPath);

export default function AnimationsPage() {
  const subjects = [...REVISE_SUBJECTS].sort((a, b) => a.name.localeCompare(b.name));
  const feature = lessons.find((lesson) => lesson.slug === 'action-potential')!;
  return <AnimationLayout>
    <div className="animation-container">
      <AnimationBreadcrumb entries={[]} />
      <div className="animation-hero">
        <div>
          <h1>Learn with Animations</h1>
          <p>Follow a nerve impulse, trace blood flow or see how an imaging technique works. Play a silent lesson or pause and study each step.</p>
          <a href="#browse-animations" className="animation-hero-link">Browse {lessons.length} lessons across 19 subjects <span aria-hidden="true">↓</span></a>
        </div>
        <Link href={lessonPath(feature)} className="animation-feature">
          <div className="animation-feature-frame">
            <svg viewBox="0 0 288 104" aria-hidden="true" fill="none">
              <path d="M9 72h54q9 0 23-15q8-7 15-23q12-33 24-16q10 13 24 50q11 29 28 23q14-5 26-14q8-5 27-5h47" stroke="#6fe4d0" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M9 57h268m-268 15h268m-215-63v85m63-85v85m61-85v85m62-85v85" stroke="#527479" strokeOpacity=".42" strokeWidth="1" />
              <circle cx="125" cy="18" r="5" fill="#ffcc7d" />
            </svg>
          </div>
          <span><strong>Neuronal action potential</strong><CardArrow /></span>
        </Link>
      </div>
      <Filter subjects={subjects.map((subject) => ({
        name: subject.name, href: subjectAnimationsPath(subject.slug),
        lessons: lessons.filter((lesson) => lesson.subject === subject.slug).map((lesson) => lesson.title),
      }))} />
    </div>
  </AnimationLayout>;
}
