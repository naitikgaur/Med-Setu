'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import RequireName from '../../components/RequireName';
import { QBANK_META } from '../../lib/qbank';
import { getName } from '../../lib/store';

/**
 * The post-gate choice: grand tests, full previous-year papers, one subject
 * at a time, the question bank — plus rapid revision with short notes, mind
 * maps and flashcards. Rendered only after the name gate has passed on the
 * device, so the exported /choose page itself carries nothing.
 */
export default function ChooseGate() {
  const [name, setNameState] = useState('');
  useEffect(() => {
    setNameState(getName());
  }, []);

  return (
    <RequireName>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-ink">Choose a study tool</h1>
          <p className="mt-1.5 text-body2 text-inksoft">
            {name ? (
              <>
                Hi, <span className="font-semibold text-ink">{name}</span>. Choose what you want to work on today.
              </>
            ) : (
              'Choose what you want to work on today.'
            )}
          </p>
        </div>
        <Link
          href="/start/"
          className="rounded-md border border-line bg-white px-3.5 py-2 text-sm font-semibold text-ink shadow-card transition-colors hover:border-med-line hover:text-med-deep"
        >
          Change name
        </Link>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Link
          href="/tests/"
          className="group flex flex-col rounded-2xl border border-med-line bg-med-soft/40 p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:border-med hover:shadow-lift"
        >
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">Test Series</h2>
          <p className="mt-2 text-body2 leading-relaxed text-inksoft">
            30 full-syllabus grand tests — 300 questions each in the official NBEMS mix, with a
            learning for every question and an eight-part analysis.
          </p>
          <p className="mt-4 text-sm font-semibold tabular-nums text-inksoft">
            30 tests · 9,000 questions
          </p>
          <span className="mt-auto pt-5 text-body2 font-bold text-med group-hover:underline">
            Go to the Test Series →
          </span>
        </Link>

        <Link
          href="/papers/"
          className="group flex flex-col rounded-2xl border border-line/70 bg-white p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:border-med-line hover:shadow-lift"
        >
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">PYP Tests</h2>
          <p className="mt-2 text-body2 leading-relaxed text-inksoft">
            Complete previous-year papers as full mock tests — 300 questions, two parts, the fixed
            pass mark of 150.
          </p>
          <p className="mt-4 text-sm font-semibold tabular-nums text-inksoft">
            12 papers · 3,600 questions
          </p>
          <span className="mt-auto pt-5 text-body2 font-bold text-med group-hover:underline">
            Go to PYP Tests →
          </span>
        </Link>

        <Link
          href="/subjects/"
          className="group flex flex-col rounded-2xl border border-line/70 bg-white p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:border-med-line hover:shadow-lift"
        >
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">Subject-wise Tests</h2>
          <p className="mt-2 text-body2 leading-relaxed text-inksoft">
            One subject per test — 19 to 50 questions in the same exam window, with a full analysis
            against the 50% mark.
          </p>
          <p className="mt-4 text-sm font-semibold tabular-nums text-inksoft">
            16 subjects · 30 tests · 1,059 questions
          </p>
          <span className="mt-auto pt-5 text-body2 font-bold text-med group-hover:underline">
            Go to Subject-wise Tests →
          </span>
        </Link>

        <Link
          href="/qbank/"
          className="group flex flex-col rounded-2xl border border-line/70 bg-white p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:border-med-line hover:shadow-lift"
        >
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">Question Bank</h2>
          <p className="mt-2 text-body2 leading-relaxed text-inksoft">
            Question by question, by subject and topic — Practice mode explains as you go; Exam mode locks answers until you submit.
          </p>
          <p className="mt-4 text-sm font-semibold tabular-nums text-inksoft">
            19 subjects · {QBANK_META.total.toLocaleString('en-IN')} questions
          </p>
          <span className="mt-auto pt-5 text-body2 font-bold text-med group-hover:underline">
            Go to the Question Bank →
          </span>
        </Link>

        <Link
          href="/notes/"
          className="group flex flex-col rounded-2xl border border-med-line bg-med-soft/40 p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:border-med hover:shadow-lift"
        >
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">Short Notes</h2>
          <p className="mt-2 text-body2 leading-relaxed text-inksoft">
            Every subject condensed to what the exam actually asks — fact lines, comparison tables,
            exam traps, golden points and a mind map per subject.
          </p>
          <p className="mt-4 text-sm font-semibold tabular-nums text-inksoft">
            19 subjects · 2,064 must-know points
          </p>
          <span className="mt-auto pt-5 text-body2 font-bold text-med group-hover:underline">
            Revise with Short Notes →
          </span>
        </Link>

        <Link href="/animations/"
          className="group flex flex-col rounded-2xl border border-line/70 bg-white p-6 shadow-card transition-colors hover:border-med-line">
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">Learn with Animations</h2>
          <p className="mt-2 text-body2 leading-relaxed text-inksoft">
            Explore silent animations, clips and an anatomy model across all 19 subjects.
          </p>
          <span className="mt-auto pt-5 text-body2 font-bold text-med group-hover:underline">Browse animations →</span>
        </Link>

        <Link
          href="/flashcards/"
          className="group flex flex-col rounded-2xl border border-line/70 bg-white p-6 shadow-card transition duration-200 hover:-translate-y-1 hover:border-med-line hover:shadow-lift"
        >
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-ink">Flashcards</h2>
          <p className="mt-2 text-body2 leading-relaxed text-inksoft">
            Flip, answer from memory, mark what you know — missed cards come back until they stick.
          </p>
          <p className="mt-4 text-sm font-semibold tabular-nums text-inksoft">
            19 subjects · 950 cards
          </p>
          <span className="mt-auto pt-5 text-body2 font-bold text-med group-hover:underline">
            Practise with Flashcards →
          </span>
        </Link>
      </div>
    </RequireName>
  );
}
