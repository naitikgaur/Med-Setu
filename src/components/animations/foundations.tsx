import { Arrow, Chart, Dot, Label, Line, clamp, mix, oscillate, palette as c, type Frame } from './diagrams';

const roots = [72, 108, 144, 180, 216];
const trunks = [90, 144, 198];
const plexusPaths = [
  roots.map((y, i) => {
    const end = trunks[[0, 0, 1, 2, 2][i]];
    return `M60 ${y}C111 ${y} 120 ${end} 174 ${end}`;
  }),
  trunks.flatMap((y) => [-13, 13].map((offset) => `M174 ${y}Q228 ${y} 283 ${y + offset}`)),
  trunks.flatMap((y, i) => [`M283 ${y - 13}C346 ${y - 13} 371 ${i === 2 ? 206 : 83} 450 ${i === 2 ? 206 : 83}`, `M283 ${y + 13}C346 ${y + 13} 371 144 450 144`]),
];
export function Plexus({ step, t }: Frame) {
  return <>
    {['Roots', 'Trunks', 'Divisions', 'Cords'].map((label, i) => <Label key={label} x={[50, 174, 283, 472][i]} y={36} color={step === i ? c.gold : c.muted}>{label}</Label>)}
    {plexusPaths.map((paths, group) => paths.map((d, i) => <g key={d}>
      <Line d={d} width={3} color={c.rail} />
      <Line d={d} width={4} progress={step > group + 1 ? 1 : step === group + 1 ? t : 0} color={group === 2 && i % 2 ? c.violet : c.teal} />
    </g>))}
    {roots.map((y, i) => <Label key={y} x={46} y={y + 5} align="end" color={step === 0 ? c.gold : c.ink}>{['C5', 'C6', 'C7', 'C8', 'T1'][i]}</Label>)}
    {trunks.map((y, i) => <g key={y}><Dot x={174} y={y} r={5} /><Label x={181} y={y - 9} align="start" size={13}>{['Upper', 'Middle', 'Lower'][i]}</Label></g>)}
    {[83, 144, 206].map((y, i) => <g key={y}><Dot x={450} y={y} color={i === 1 ? c.violet : c.teal} /><Label x={465} y={y + 5} align="start">{['Lateral', 'Posterior', 'Medial'][i]}</Label></g>)}
    <Label x={300} y={249} color={c.muted} size={14}>Anterior divisions in teal · Posterior routes in violet</Label>
  </>;
}

export function ActionPotential({ step, t }: Frame) {
  const phases = ['M75 194H154Q171 194 202 162', 'M202 162C223 155 226 60 263 64', 'M263 64C315 64 319 200 366 211', 'M366 211C412 221 429 194 482 194H548'];
  return <Chart xLabel="Time" yLabel="Membrane potential">
    <Line d="M75 162H548" color={c.rail} width={1} />
    <Label x={545} y={150} align="end" color={c.muted} size={13}>Threshold</Label>
    {phases.map((d, i) => <g key={d}><Line d={d} width={3} /><Line d={d} progress={i < step ? 1 : i === step ? t : 0} color={i === 1 ? c.gold : i >= 2 ? c.blue : c.teal} width={4} /></g>)}
    <Label x={122} y={185} color={c.muted} size={13}>Rest</Label>
    {step === 1 && <Label x={257} y={100} color={c.gold}>Na⁺ enters</Label>}
    {step === 2 && <Label x={410} y={125} color={c.blue}>K⁺ leaves</Label>}
  </Chart>;
}

export function OxidativePhosphorylation({ step, t }: Frame) {
  const pumps = [136, 309, 412];
  return <>
    <rect x={48} y={117} width={508} height={53} rx={12} fill={c.panel} stroke={c.rail} />
    <Label x={52} y={39} align="start" color={c.muted}>Intermembrane space</Label>
    <Label x={52} y={245} align="start" color={c.muted}>Matrix</Label>
    {[136, 220, 309, 412, 511].map((x, i) => <g key={x}>
      <rect x={x - 25} y={106} width={50} height={74} rx={14} fill="#235061" stroke={i === 4 ? c.violet : c.rail} strokeWidth={2} />
      <Label x={x} y={148}>{['I', 'II', 'III', 'IV', 'ATP'][i]}</Label>
    </g>)}
    {step === 0 && <><Arrow x={101} y={212} toX={131} toY={185} /><Arrow x={250} y={210} toX={222} toY={185} />
      <Label x={88} y={222}>NADH</Label><Label x={267} y={224}>Succinate</Label>
      <Dot x={mix(101, 131, t)} y={mix(212, 185, t)} color={c.gold} /></>}
    {step >= 1 && <>
      <Line d="M160 143H195M245 143H283M336 143H384" width={2} />
      <Label x={266} y={110} color={c.muted} size={13}>Q</Label><Label x={358} y={110} color={c.muted} size={13}>Cyt c</Label>
      {pumps.map((x) => <g key={x}><Arrow x={x} y={102} toX={x} toY={60} color={c.gold} />
        <Dot x={x} y={step === 1 ? mix(102, 60, t) : 60} color={c.gold} />
        <Label x={x + 21} y={68} color={c.gold}>H⁺</Label></g>)}
    </>}
    {step === 2 && <Label x={402} y={218} color={c.blue}>O₂ → H₂O</Label>}
    {step === 3 && <><Arrow x={511} y={67} toX={511} toY={205} color={c.violet} /><Dot x={511} y={mix(68, 200, t)} color={c.gold} /><Label x={505} y={234} color={c.violet}>ATP synthesis</Label></>}
  </>;
}

export function Recruitment({ step, t }: Frame) {
  const x = step === 0 ? mix(96, 295, t) : step === 3 ? mix(344, 456, t) : step === 2 ? mix(295, 344, t) : 295;
  const y = [113 + oscillate(t, 3) * 5, 116, mix(115, 199, t), mix(199, 224, t)][step];
  return <>
    <rect x={38} y={51} width={524} height={119} fill="#362d40" rx={22} />
    <Arrow x={70} y={84} toX={149} toY={84} color={c.rose} />
    <Label x={180} y={89} align="start" color={c.muted}>Venule lumen</Label>
    {[40, 142, 244, 346, 448].map((p) => <rect key={p} x={p === 346 && step === 2 ? p + 12 : p} y={146} width="95" height="28" rx="14" fill="#ba6979" />)}
    <Label x={54} y={214} align="start" color={c.muted}>Tissue</Label>
    {step === 3 && [384, 420, 458, 494, 526].map((p, i) => <Dot key={p} x={p} y={185 + i * 8} r={3 + i} color={c.gold} />)}
    {step <= 1 && [-12, 0, 12].map((offset) => <Line key={offset} d={`M${x + offset} 136v10`} color={step === 0 ? c.gold : c.teal} width={3} />)}
    <circle cx={x} cy={y} r={step === 2 ? 22 - Math.sin(t * Math.PI) * 7 : 23} fill="#d8e9ed" />
    <path transform={`translate(${x} ${y})`} d="M-13 3Q-16 -13 -7 -10L2 -3Q4 -15 12 -9Q20 -1 9 5Q8 17 -1 12L-5 3Z" fill="#6959a3" />
  </>;
}

export function GramStain({ step, t }: Frame) {
  const colors = ['#b698ff', '#9b76f0', '#e9d6ca', '#ff8dae'];
  return <>
    {[180, 420].map((x, i) => <g key={x}>
      <Label x={x} y={57}>{i ? 'Gram-negative' : 'Gram-positive'}</Label>
      {i === 1 && <rect x={x - 89} y={89} width={178} height={104} rx={50} fill="#30556a" stroke={c.blue} strokeWidth={4} />}
      <rect x={x - 80} y={98} width={160} height={86} rx={43} fill="#4b516b" stroke={i ? c.rose : c.gold} strokeWidth={i ? 4 : 12} />
      <rect x={x - 67} y={107} width={134} height={68} rx={34} fill={i ? colors[Math.max(0, step - 1)] : colors[0]} />
      <rect x={x - 67} y={107} width={134} height={68} rx={34} fill={i ? colors[step] : colors[step === 0 ? 0 : 1]} opacity={t} />
      <Label x={x} y={223} color={c.muted} size={13}>{i ? 'Outer membrane + thin wall' : 'Thick peptidoglycan'}</Label>
    </g>)}
  </>;
}

export function Antagonism({ step, t }: Frame) {
  const shift = step ? mix(0, 110, step === 1 ? t : 1) : 0;
  const curve = (dx: number) => `M78 225C${147 + dx} 225 ${182 + dx} 215 ${214 + dx} 170S${265 + dx} 77 ${309 + dx} 66S${381 + dx} 58 548 58`;
  return <Chart xLabel="Log agonist concentration" yLabel="Response">
    <Line d={curve(0)} color={c.teal} width={4} />
    <Label x={269} y={90} color={c.teal} size={13}>Agonist alone</Label>
    {step > 0 && <><Line d={curve(shift)} color={c.gold} width={4} /><Label x={437} y={126} color={c.gold} size={13}>With antagonist</Label></>}
    {step >= 2 && <Arrow x={243} y={146} toX={343} toY={146} color={c.gold} />}
    {step === 3 && <Label x={544} y={48} align="end" color={c.muted} size={13}>Same maximum</Label>}
  </Chart>;
}

export function Lividity({ step, t }: Frame) {
  return <>
    <Label x={55} y={44} align="start" color={c.muted}>Side view · body lying on its back</Label>
    <path d="M117 183Q77 185 74 161Q76 129 111 131L124 145Q162 145 185 128Q239 117 298 140Q322 147 361 148L491 156Q510 158 520 180L528 187H120Z"
      fill="#947ba3" stroke={c.violet} strokeWidth={2} />
    <path d="M82 171Q96 182 143 178H496Q508 178 519 186H120Q90 185 82 171Z"
      fill="#66375e" opacity={step < 2 ? 0 : step === 2 ? t : 1} />
    {step >= 1 && [161, 215, 267, 321, 373, 428, 480].map((x, i) =>
      <Dot key={x} x={x} y={step === 1 ? mix(150 + i % 2 * 7, 175, t) : 175} color={c.rose} r={4} />)}
    {step === 3 && <>
      <path d="M190 184h42m62 0h28m143 0h30" stroke="#ead1ce" strokeWidth={5} strokeLinecap="round" opacity={t} />
      <Label x={300} y={237} color={c.gold}>Pressure points are paler</Label>
    </>}
    <Line d="M61 190H542" />
    {step === 1 && <Arrow x={546} y={114} toX={546} toY={169} color={c.gold} />}
  </>;
}

export function HeartBlock({ step, t }: Frame) {
  const normal = 'M56 164h24q10 -24 21 0h18l5 7 7 -57 7 76 8 -26h10q16 -28 34 0h20';
  const p = [77, 161, 245, 329, 413, 497];
  const qrs = [115, 277, 439];
  return <>
    {[64, 89, 114, 139, 164, 189, 214].map((y) => <Line key={y} d={`M56 ${y}H548`} color="#334d59" width={1} />)}
    {Array.from({ length: 20 }, (_, i) => 56 + i * 25).map((x) => <Line key={x} d={`M${x} 64V214`} color="#334d59" width={1} />)}
    {step === 0 ? [0, 160, 320].map((offset) => <g key={offset} transform={`translate(${offset} 0)`}><Line d={normal} color={c.teal} width={3} progress={clamp(t * 3 - offset / 160)} /></g>) :
      <>
        <Line d="M56 164H548" width={1} />
        {p.map((x, i) => <g key={x}><Line d={`M${x} 164q9 -22 18 0`} color={c.gold} progress={step === 1 ? clamp(t * p.length - i) : 1} />
          {step === 3 && <Label x={x + 9} y={130} size={13} color={c.gold}>P</Label>}</g>)}
        {step >= 2 && qrs.map((x, i) => <g key={x}><Line d={`M${x} 164l5 6 7 -60 8 79 8 -25h9q13 -24 28 0`} color={c.teal} progress={step === 2 ? clamp(t * 3 - i) : 1} />
          {step === 3 && <Label x={x + 16} y={205} size={13} color={c.teal}>QRS</Label>}</g>)}
      </>}
    <Label x={56} y={42} align="start" color={c.muted}>{step ? 'Complete AV block · schematic' : 'Sinus rhythm · schematic'}</Label>
  </>;
}
