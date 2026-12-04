import { Arrow, Chart, Dot, Label, Line, clamp, mix, palette as c, type Frame } from './diagrams';

const bilirubinStops = [{ x: 114, y: 145 }, { x: 250, y: 145 }, { x: 385, y: 145 }, { x: 496, y: 191 }];
export function Bilirubin({ step, t }: Frame) {
  const previous = bilirubinStops[Math.max(0, step - 1)];
  const next = bilirubinStops[step];
  const pigment = step > 1 ? c.teal : c.gold;
  return <>
    <circle cx={113} cy={145} r={44} fill="#574158" stroke={c.violet} strokeWidth={3} />
    <path d="M97 122q17 -12 26 6t-3 19q-12 6 -19 -5z" fill="#a987b6" />
    <path d="M153 135H313M153 155H313" stroke="#915c73" strokeWidth="5" />
    <path d="M321 121Q371 58 463 98Q484 112 452 139Q435 158 408 158Q357 194 321 162Z" fill="#875663" stroke={c.rose} strokeWidth={2} />
    <path d="M416 154Q436 181 490 190h44" stroke="#6ebba8" strokeWidth="6" fill="none" strokeLinecap="round" />
    {step === 1 && <ellipse cx={mix(previous.x, next.x, t)} cy={145} rx={17} ry={8} fill={c.violet} />}
    <Dot x={mix(previous.x, next.x, t)} y={mix(previous.y, next.y, t)} color={pigment} r={6} />
    <Label x={113} y={215} size={13}>Macrophage</Label>
    <Label x={239} y={178} size={13}>Blood</Label>
    <Label x={391} y={117}>Liver</Label>
    <Label x={501} y={217} size={13}>Bile</Label>
    <Label x={300} y={38} color={pigment}>{['Haem breakdown', 'Albumin-bound bilirubin', 'Conjugation in the liver', 'Biliary excretion'][step]}</Label>
  </>;
}

export function ImmuneMemory({ step, t }: Frame) {
  return <Chart yLabel="Antibody level" xLabel="Time · illustrative">
    <Line d="M75 218H551" width={1} />
    <Arrow x={113} y={170} toX={113} toY={214} color={c.muted} />
    <Label x={118} y={155} align="start" size={13}>First exposure</Label>
    {step > 0 && <Line d="M113 218H144C164 216 168 177 198 167C235 150 257 201 322 210" color={c.teal} width={4}
      progress={step === 1 ? t : 1} />}
    {step >= 2 && <Label x={283} y={188} color={c.teal} size={13}>Memory persists</Label>}
    {step === 3 && <>
      <Arrow x={322} y={130} toX={322} toY={207} color={c.muted} />
      <Label x={302} y={117} align="end" size={13}>Repeat exposure</Label>
      <Line d="M322 210C359 202 348 59 412 62C470 65 491 136 550 154" color={c.gold} width={4} progress={t} />
    </>}
  </Chart>;
}

const kinetics = {
  first: 'M90 66C188 155 278 195 395 213Q462 221 552 224',
  zero: 'M90 66L455 204',
};
export function Elimination({ step, t }: Frame) {
  return <Chart yLabel="Drug concentration" xLabel="Time · schematic">
    {[90, 213, 336, 459].map((x) => <Line key={x} d={`M${x} 43V226`} width={1} color="#3f6266" />)}
    <Dot x={90} y={66} color={c.ink} />
    {step > 0 && <Line d={kinetics.first} color={c.teal} width={4} progress={step === 1 ? t : 1} />}
    {step > 1 && <Line d={kinetics.zero} color={c.gold} width={4} progress={step === 2 ? t : 1} />}
    {step > 0 && <Label x={254} y={193} color={c.teal} size={13}>First order</Label>}
    {step > 1 && <Label x={374} y={131} color={c.gold} size={13}>Zero order</Label>}
  </Chart>;
}

export function Rigor({ step, t }: Frame) {
  const strength = step === 0 ? 1 - Math.sin(t * Math.PI) : step === 3 ? 1 - t : 1;
  return <>
    <Line d="M70 105H529" width={11} color="#6f4d81" />
    <Line d="M70 180H529" width={18} color="#526c80" />
    <Label x={77} y={74} align="start" color={c.violet}>Actin</Label>
    <Label x={77} y={228} align="start" color={c.blue}>Myosin</Label>
    {[138, 216, 294, 372, 450].map((x, i) => {
      const y = step === 1 ? mix(132, 105, clamp(t * 1.7 - i * .14)) : mix(145, 105, strength);
      return <Line key={x} d={`M${x} 176Q${x - 12} ${y + 16} ${x + 16} ${y}`} color={c.teal} width={5}
        progress={step === 3 ? clamp(1.2 - t * 1.2 + (i % 2) * .15) : 1} />;
    })}
    {step < 2 && <Label x={506} y={40} color={c.gold} size={13}>{step === 0 ? 'ATP available' : 'ATP falls'}</Label>}
    {step === 2 && <Label x={485} y={40} color={c.gold} size={13}>Attachments persist</Label>}
  </>;
}

export function Tamponade({ step, t }: Frame) {
  const fluid = step === 0 ? 0 : step === 1 ? mix(0, .85, t) : .85;
  const expansion = step < 2 ? 1 + .1 * Math.sin(t * 2 * Math.PI) : step === 2 ? mix(1, .73, t) : .73 + .022 * Math.sin(t * 2 * Math.PI);
  return <>
    <ellipse cx={288} cy={139} rx={135} ry={100} fill="#608fca" fillOpacity={fluid * .58} stroke={c.blue} strokeWidth={3} />
    <path transform={`translate(289 143) scale(${expansion})`}
      d="M0 -56C-39 -101 -99 -73 -91 -20C-82 36 -18 72 -4 80C19 68 79 20 90 -18C104 -66 45 -101 0 -56Z"
      fill="#a25568" stroke={c.rose} strokeWidth={3} />
    <path d="M288 106Q273 137 297 192" fill="none" stroke="#ed9c97" strokeWidth="3" />
    <Label x={288} y={28} color={c.muted}>Pericardial space</Label>
    {step === 1 && <Label x={456} y={86} size={13} color={c.blue}>Fluid builds up</Label>}
    {step >= 2 && <>
      <Arrow x={169} y={141} toX={215} toY={141} color={c.blue} />
      <Arrow x={407} y={141} toX={362} toY={141} color={c.blue} />
      <Label x={288} y={261} color={c.blue} size={13}>{step === 2 ? 'Reduced diastolic expansion' : 'Reduced filling limits output'}</Label>
    </>}
  </>;
}

export function ClosedLoop({ step, t }: Frame) {
  const distension = step < 2 ? 0 : step === 2 ? t * 10 : 10 + t * 5;
  const d = 'M69 185H204C249 185 224 72 303 72C373 72 353 185 411 185H523';
  return <>
    <Line d={d} width={34 + distension} color={step === 3 ? '#9a4960' : '#a76d73'} />
    <Line d={d} width={20 + distension} color="#5c3e54" />
    {!step && <Line d={d} width={5} color={c.teal} progress={t} />}
    {step >= 1 && <Line d="M396 164l-9 34m15 -34l-9 36" width={5} color={c.gold} />}
    {step >= 2 && <Line d="M216 163l20 31m-15 -39l20 34" width={5} color={c.gold} />}
    {step === 1 && <Arrow x={mix(86, 190, t)} y={185} toX={mix(132, 221, t)} toY={185} color={c.teal} />}
    {step >= 2 && <Label x={302} y={129} color={c.gold}>Trapped loop</Label>}
    {step === 3 && <Line d="M300 208v-64m0 20l-35 -45m35 45l35 -45" width={3} color={c.rose} progress={1 - t * .6} />}
    <Label x={300} y={246} color={c.muted} size={13}>{['Open lumen', 'One blockage', 'Two points obstruct the same segment', 'Distension can impair perfusion'][step]}</Label>
  </>;
}

export function Threshold({ step, t }: Frame) {
  const x = [300, 300, mix(300, 245, t), mix(245, 365, t)][step];
  return <Chart yLabel="Frequency · illustrative" xLabel="Test score">
    <path d="M75 226C155 226 150 92 229 91C309 92 305 224 382 226Z" fill={c.blue} fillOpacity=".25" stroke={c.blue} strokeWidth="2" />
    <path d="M215 226C292 226 298 112 379 108C456 110 462 226 546 226Z" fill={c.rose} fillOpacity=".22" stroke={c.rose} strokeWidth="2" />
    <Label x={192} y={78} color={c.blue} size={13}>Condition absent</Label>
    <Label x={410} y={95} color={c.rose} size={13}>Condition present</Label>
    {step > 0 && <>
      <rect x={x} y={49} width={553 - x} height={177} fill={c.gold} opacity={.10} />
      <Line d={`M${x} 49V226`} color={c.gold} width={2} />
      <Label x={552} y={47} align="end" color={c.gold} size={13}>Positive results</Label>
    </>}
  </Chart>;
}

const growth = [[113, 192], [191, 160], [269, 135], [352, 114], [435, 99], [516, 89]];
export function GrowthChart({ step, t }: Frame) {
  const added = step === 0 ? 0 : step === 1 ? 1 : Math.floor(1 + t * 5);
  return <Chart yLabel="Size measurement" xLabel="Age · synthetic data">
    {[0, 1, 2].map((i) => {
      const dy = i * 32;
      return <Line key={i} d={`M76 ${192 + dy}C181 ${135 + dy} 348 ${68 + dy} 551 ${52 + dy}`} width={2}
        color={i === 1 ? '#7b9ca2' : c.rail} />;
    })}
    {growth.slice(0, step === 3 ? growth.length : added).map(([x, y], i, points) => <g key={x}>
      {i > 0 && <Line d={`M${points[i - 1][0]} ${points[i - 1][1]}L${x} ${y}`} color={c.teal} />}
      <Dot x={x} y={y} />
    </g>)}
    {step === 3 && <Line d="M113 191L191 168L269 159L352 154L435 153L516 154" color={c.gold} width={3} progress={t} />}
    {step === 3 && <Label x={503} y={176} color={c.gold} size={13}>Change in trajectory</Label>}
  </Chart>;
}

export function VisualFields({ step, t }: Frame) {
  return <>
    {[164, 437].map((x, panel) => <g key={x}>
      <circle cx={x} cy={82} r={47} fill="#255861" stroke={c.teal} strokeWidth={2} />
      <Line d={`M${x} 35v94`} width={1} />
      {step === 3 && <path d={`M${x} 35A47 47 0 0 ${panel} ${x} 129Z`} fill="#112730" stroke={c.gold} strokeWidth={2} opacity={clamp(t * 1.8)} />}
      <Label x={x} y={23} size={13}>{panel ? 'Right eye' : 'Left eye'}</Label>
      <Label x={x + (panel ? 60 : -60)} y={86} align={panel ? 'start' : 'end'} size={12} color={c.muted}>Temporal</Label>
    </g>)}
    <Line d="M149 135Q149 200 202 242M452 135Q452 200 399 242" color={c.blue} width={3} />
    <Line d="M180 135Q195 177 300 183Q380 190 399 242M421 135Q405 177 300 183Q221 190 202 242"
      color={c.teal} width={4} progress={step === 0 ? .28 : step === 1 ? t : 1} />
    {step >= 2 && <><Dot x={300} y={183} color={c.rose} r={8} /><Label x={300} y={211} color={c.rose} size={13}>Midline lesion</Label></>}
    {step < 2 && <Label x={302} y={213} color={c.muted} size={13}>Optic chiasm</Label>}
  </>;
}

export function Canalithiasis({ step, t }: Frame) {
  const turn = step === 2 ? mix(0, 24, t) : step === 3 ? 24 : 0;
  return <>
    <g transform={`rotate(${turn} 300 139)`}>
      <ellipse cx={300} cy={126} rx={97} ry={86} fill="none" stroke="#5e9db3" strokeWidth={20} />
      <path d="M211 168C218 216 261 237 307 213C320 206 337 205 359 204" fill="none" stroke="#5e9db3" strokeWidth="30" />
      <path d={`M221 185q${step === 3 ? 15 - 14 * t : 2} 18 -7 23`} fill="none" stroke={c.violet} strokeWidth="5" />
      {step > 0 && [0, 1, 2].map((i) => {
        const angle = (step === 1 ? 48 - t * 22 : step === 2 ? 26 + t * 97 : 123) * Math.PI / 180 + i * .11;
        return <Dot key={i} x={300 + Math.cos(angle) * 97} y={126 + Math.sin(angle) * 86} color={c.gold} r={4} />;
      })}
    </g>
    <Label x={301} y={31} color={c.muted}>Single semicircular canal · schematic</Label>
    {step === 2 && <Arrow x={467} y={91} toX={467} toY={164} color={c.gold} />}
    {step === 3 && <Label x={115} y={222} color={c.violet} size={13}>Cupula</Label>}
  </>;
}

export function Psoriasis({ step, t }: Frame) {
  return <>
    {[0, 1].map((panel) => {
      const x = 46 + panel * 270;
      const thick = panel && step > 0 ? (step === 1 ? t : 1) : 0;
      return <g key={panel}>
        <rect x={x} y={134} width={240} height={90} rx={6} fill="#a36072" />
        <path d={`M${x} ${107 - thick * 45}h240v37q-15 0 -28 ${thick * 52}t-29 ${-thick * 18}t-31 ${thick * 18}t-30 ${-thick * 25}t-30 ${thick * 25}t-32 ${-thick * 18}t-30 ${thick * 18}t-30 ${-thick * 52}z`}
          fill="#ce9391" />
        <Line d={`M${x + 1} ${107 - thick * 45}h238`} color="#f2ceb0" width={8} />
        {panel === 1 && step >= 2 && [0, 1, 2].map((i) => <Line key={i} d={`M${x + 9 + i * 70} ${58 - i * 2}q23 -15 57 0`} color="#f2ceb0" width={5} progress={step === 2 ? t : 1} />)}
        <Label x={x + 120} y={252}>{panel ? 'Psoriatic plaque' : 'Normal skin'}</Label>
      </g>;
    })}
  </>;
}

const sleepSegments = [
  'M78 62H98v46h39v41h44v62h51v-62h28v-69h28',
  'M288 80v72h20v57h31v-57h22v-72h30',
  'M391 80v69h25v-37h24v-32h39',
  'M479 80v69h17v-40h15v-29h35v-18h5',
];
export function SleepStages({ step, t }: Frame) {
  return <Chart yLabel="Sleep stage" xLabel="Time asleep · illustrative">
    {[['Wake', 61], ['REM', 80], ['N1', 110], ['N2', 151], ['N3', 212]].map(([name,y]) =>
      <Label key={name} x={65} y={Number(y) + 3} align="end" size={13} color={c.muted}>{name}</Label>)}
    {sleepSegments.map((d, i) => <Line key={d} d={d} color={c.teal} width={3}
      progress={i < step ? 1 : i === step ? t : 0} />)}
    {step > 0 && <Line d="M181 211h51" color={c.violet} width={5} />}
    {step >= 2 && <Line d="M260 80h28m73 0h30" color={c.gold} width={4} />}
    {step === 3 && <Line d="M440 80h39m32 0h35" color={c.gold} width={4} progress={t} />}
  </Chart>;
}

export function SodiumBlock({ step, t }: Frame) {
  const opening = step === 0 ? 0 : 1;
  const sodium = step === 1 ? mix(60, 176, t) : step === 2 ? Math.min(107, mix(61, 176, t)) : 63;
  return <>
    <rect x={47} y={104} width={506} height={41} rx={6} fill={c.panel} stroke={c.rail} />
    {[173, 301, 429].map((x) => <g key={x}>
      <path d={`M${x - 31} 88h20l${-opening * 8} 30 6 43h-26z M${x + 31} 88h-20l${opening * 8} 30 -6 43h26z`}
        fill="#33829a" stroke={c.blue} strokeWidth="2" />
      {step === 0 && <Line d={`M${x - 13} 128h26`} color={c.rose} width={5} />}
      {step === 1 && <Dot x={x} y={sodium} color={c.gold} r={6} />}
      {step >= 2 && <Dot x={x} y={mix(167, 128, step === 2 ? t : 1)} color={c.rose} r={9} />}
    </g>)}
    <Label x={55} y={35} align="start" color={c.muted}>Outside axon</Label>
    <Label x={55} y={232} align="start" color={c.muted}>Inside axon</Label>
    {step === 1 && <Label x={300} y={66} color={c.gold}>Na⁺</Label>}
    {step >= 2 && <Label x={300} y={203} color={c.rose} size={13}>Local anaesthetic occupies the pore</Label>}
    {step === 3 && <Line d="M58 249H134" width={4} color={c.gold} progress={t} />}
  </>;
}
