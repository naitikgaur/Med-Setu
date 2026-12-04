'use client';

import { useEffect, useRef, useState } from 'react';
import type { AnimationLesson } from '../../lib/animations';
import { ActionPotential, Antagonism, GramStain, HeartBlock, Lividity, OxidativePhosphorylation, Plexus, Recruitment } from './foundations';
import { Accommodation, Avoidance, BirthCirculation, BlisterPlanes, Capnography, ComputedTomography, EpidemicCurves, FractureHealing, Gallstones, MiddleEar, OvarianCycle } from './clinical';
import { Haematomas, Haemostasis, LungVolumes } from './comparisons';
import {
  Bilirubin, Canalithiasis, ClosedLoop, Elimination, GrowthChart, ImmuneMemory, Psoriasis,
  Rigor, SleepStages, SodiumBlock, Tamponade, Threshold, VisualFields,
} from './visual-comparisons';
import { type Frame } from './diagrams';
import {
  SpinalTracts, PressureVolume, Glycolysis, Oedema, AntibodyForms,
  PacemakerTiming, CoolingCurves, AcidBase, HerniaPaths, PlacentalLocation,
  StudyDirection, SeptalFlow, AqueousFlow, VocalFolds, DeadSpace,
  CompartmentPressure, Comedones, MoodCourse, ChestProjection,
} from './extended-mechanisms';

export const SECONDS_PER_STEP = 5;
const diagrams: Record<string, (frame: Frame) => JSX.Element> = {
  'brachial-plexus': Plexus, 'action-potential': ActionPotential, 'oxidative-phosphorylation': OxidativePhosphorylation,
  'leukocyte-recruitment': Recruitment, 'gram-stain': GramStain, 'competitive-antagonism': Antagonism,
  'postmortem-lividity': Lividity, 'complete-heart-block': HeartBlock, 'gallstone-obstruction': Gallstones,
  'ovarian-cycle': OvarianCycle, 'epidemic-curves': EpidemicCurves, 'circulation-at-birth': BirthCirculation,
  accommodation: Accommodation, 'middle-ear-transmission': MiddleEar, 'capnography-waveform': Capnography,
  'fracture-healing': FractureHealing, 'blister-planes': BlisterPlanes, 'avoidance-cycle': Avoidance,
  'computed-tomography': ComputedTomography, 'extra-axial-haematomas': Haematomas,
  'lung-volumes': LungVolumes, haemostasis: Haemostasis,
  'bilirubin-transport': Bilirubin, 'immune-memory': ImmuneMemory, 'elimination-kinetics': Elimination,
  'rigor-mortis': Rigor, 'cardiac-tamponade': Tamponade, 'closed-loop-obstruction': ClosedLoop,
  'screening-threshold': Threshold, 'growth-chart-trends': GrowthChart, 'optic-chiasm-fields': VisualFields,
  'positional-vertigo-mechanism': Canalithiasis, 'psoriasis-epidermis': Psoriasis, 'sleep-architecture': SleepStages,
  'local-anaesthetic-block': SodiumBlock,
  'ascending-spinal-tracts': SpinalTracts,
  'ventricular-pressure-volume': PressureVolume,
  'glycolysis-accounting': Glycolysis,
  'oedema-filtration': Oedema,
  'immunoglobulin-forms': AntibodyForms,
  'autonomic-heart-rate': PacemakerTiming,
  'postmortem-cooling': CoolingCurves,
  'acid-base-compensation': AcidBase,
  'inguinal-hernia-paths': HerniaPaths,
  'placental-location': PlacentalLocation,
  'cohort-case-control': StudyDirection,
  'ventricular-septal-flow': SeptalFlow,
  'aqueous-outflow': AqueousFlow,
  'vocal-fold-motion': VocalFolds,
  'physiological-dead-space': DeadSpace,
  'compartment-pressure': CompartmentPressure,
  'comedone-formation': Comedones,
  'bipolar-mood-course': MoodCourse,
  'chest-projection-magnification': ChestProjection,
};

export function Player({ lesson }: { lesson: AnimationLesson }) {
  const duration = lesson.steps.length * SECONDS_PER_STEP;
  const time = useRef(0);
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [chapterPreview, setChapterPreview] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const frame = Math.min(lesson.steps.length - 1, Math.floor(position / SECONDS_PER_STEP));
  const progress = chapterPreview ? 1 : position / SECONDS_PER_STEP - frame;
  const Diagram = diagrams[lesson.slug];

  useEffect(() => {
    if (!playing) return;
    let scheduled = 0;
    let previous = performance.now();
    const tick = (now: number) => {
      time.current = Math.min(duration, time.current + Math.max(0, Math.min(100, now - previous)) * speed / 1000);
      previous = now;
      setPosition(time.current);
      if (time.current >= duration) setPlaying(false);
      else scheduled = requestAnimationFrame(tick);
    };
    const pauseHidden = () => { if (document.hidden) setPlaying(false); };
    scheduled = requestAnimationFrame(tick);
    document.addEventListener('visibilitychange', pauseHidden);
    return () => {
      cancelAnimationFrame(scheduled);
      document.removeEventListener('visibilitychange', pauseHidden);
    };
  }, [playing, duration, speed]);

  function seek(at: number) {
    time.current = at;
    setPosition(at);
  }

  function toggle() {
    if (time.current >= duration) seek(0);
    setChapterPreview(false);
    setPlaying((value) => !value);
  }

  return <section className="animation-player" aria-label={`${lesson.title} player`}>
    <div className={`animation-stage${zoomed ? ' animation-stage-zoomed' : ''}`}>
      <div className="animation-viewport" role={zoomed ? 'region' : undefined}
        aria-label={zoomed ? 'Scrollable enlarged diagram' : undefined} tabIndex={zoomed ? 0 : undefined}>
      <svg viewBox="0 0 600 276" role="img" aria-label={lesson.steps[frame].title} className="animation-diagram">
        <title>{lesson.title}</title>
        <desc>{lesson.steps[frame].description}</desc>
        <Diagram step={frame} t={progress} />
      </svg>
      </div>
    </div>
    <div className="animation-controls">
      <button className="animation-play" type="button" onClick={toggle}>
        {playing ? <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4v12m6-12v12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>
          : <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 9 6-9 6z" fill="currentColor" /></svg>}
        {playing ? 'Pause' : position >= duration ? 'Replay' : 'Play'}
      </button>
      <span className="animation-time" aria-hidden="true">{Math.floor(position)} / {duration} s</span>
      <input type="range" className="animation-timeline" min={0} max={duration} step={.25}
        value={position} aria-label="Playback position" aria-valuetext={`${Math.round(position)} of ${duration} seconds`}
        onChange={(event) => { setPlaying(false); setChapterPreview(false); seek(Number(event.target.value)); }} />
      <label className="sr-only" htmlFor="animation-speed">Playback speed</label>
      <select id="animation-speed" value={speed} onChange={(event) => setSpeed(Number(event.target.value))}>
        <option value={.5}>0.5×</option><option value={1}>1×</option><option value={1.5}>1.5×</option>
      </select>
      <button className="animation-zoom" type="button" aria-pressed={zoomed} onClick={() => setZoomed((value) => !value)}>
        Zoom
      </button>
    </div>
    <div className="animation-caption">
      <h2>{lesson.steps[frame].title}</h2>
      <p>{lesson.steps[frame].description}</p>
    </div>
    <ol className="animation-steps" aria-label="Animation chapters">
      {lesson.steps.map((step, index) => <li key={step.title}>
        <button type="button" aria-current={frame === index ? 'step' : undefined}
          onClick={() => { setPlaying(false); setChapterPreview(true); seek(index * SECONDS_PER_STEP); }}>
          {step.title}
        </button>
      </li>)}
    </ol>
  </section>;
}
