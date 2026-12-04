import { Arrow, Chart, Dot, Label, Line, clamp, mix, oscillate, palette as c, type Frame } from './diagrams';

export function Gallstones({ step, t }: Frame) {
  const stone = [{x: 190, y: 119}, {x: 253, y: 140}, {x: 316, y: 168}, {x: 342, y: 217}];
  const a = stone[Math.max(0, step - 1)];
  const b = stone[step];
  return <>
    <path d="M59 54Q126 16 247 40L299 64Q289 95 227 100Q203 85 157 110Q102 127 59 94Z" fill="#875962" stroke={c.rose} strokeWidth="2" />
    <path d="M171 124Q164 99 188 93Q211 96 215 128Q209 154 189 150Q174 148 171 124Z" fill="#417a6a" stroke={c.teal} strokeWidth="2" />
    <path d="M414 96C367 89 351 118 360 151S381 207 355 222Q341 233 376 246H471" fill="none" stroke="#ca8372" strokeWidth="20" strokeLinecap="round" />
    <path d="M463 160Q517 152 521 180Q497 211 427 208Q401 204 374 214L358 204Q370 173 409 169Z" fill="#7e6959" stroke={c.gold} strokeWidth="2" />
    <Line d="M250 64Q283 76 281 104M305 61Q277 85 281 104L283 126Q290 150 316 168L342 217" color={c.teal} width={6} />
    <Line d="M203 128Q231 159 253 140L283 125" color={c.teal} width={6} />
    <Line d="M495 178Q437 187 391 194L342 217" color={c.blue} width={4} />
    <Label x={148} y={66}>Liver</Label><Label x={137} y={164}>Gallbladder</Label>
    <Label x={227} y={185} size={13}>Cystic duct</Label>
    <Label x={341} y={117} size={13}>Common bile duct</Label>
    <Label x={471} y={233} color={c.blue}>Pancreas</Label>
    {step > 0 ? <Dot x={mix(a.x, b.x, t)} y={mix(a.y, b.y, t)} r={8} color={c.gold} /> :
      <Dot x={mix(283, 341, t)} y={mix(126, 216, t)} r={4} />}
  </>;
}

export function OvarianCycle({ step, t }: Frame) {
  const x = mix([81, 254, 307, 342][step], [254, 307, 342, 549][step], t);
  return <Chart xLabel="Cycle progression · schematic" yLabel="Relative hormone levels">
    <Line d="M76 200C155 199 242 140 264 115Q282 90 308 175Q372 116 447 150Q509 170 550 199" color={c.rose} width={3} />
    <Line d="M76 210H245Q275 210 290 68Q303 28 319 188Q321 212 345 210H550" color={c.teal} width={3} />
    <Line d="M76 217H326Q353 200 400 132Q435 114 467 155Q510 211 550 217" color={c.gold} width={3} />
    <Line d={`M${x} 62V227`} color={c.ink} width={2} /><Dot x={x} y={226} r={4} color={c.ink} />
    <Label x={138} y={94} color={c.rose} size={13}>Oestradiol</Label>
    <Label x={294} y={51} color={c.teal} size={13}>LH</Label>
    <Label x={453} y={111} color={c.gold} size={13}>Progesterone</Label>
  </Chart>;
}

const epidemicCounts = [[0, 1, 4, 10, 16, 11, 7, 3, 1, 0, 0, 0, 0, 0, 0, 0], [0, 1, 4, 2, 0, 1, 7, 9, 4, 1, 2, 8, 13, 9, 3, 1]];
export function EpidemicCurves({ step, t }: Frame) {
  const values = epidemicCounts[step >= 2 ? 1 : 0];
  return <Chart xLabel="Time of onset" yLabel="Cases">
    {values.map((n, i) => {
      const h = n * 9 * (step === 0 ? .4 : step === 3 ? 1 : clamp(t * 18 - i));
      return <rect key={i} x={88 + i * 28} y={226 - h} width={23} height={h} rx={2} fill={step >= 2 ? c.violet : c.teal} />;
    })}
    {step > 0 && <Label x={545} y={49} align="end" color={c.muted} size={13}>{step === 1 ? 'Point source' : 'Propagated spread'}</Label>}
  </Chart>;
}

export function BirthCirculation({ step, t }: Frame) {
  const lungFlow = step === 0 ? .15 : step === 1 ? mix(.15, 1, t) : 1;
  const shunt = step < 2 ? 1 : step === 2 ? mix(1, .25, t) : mix(.25, 0, t);
  const artery = step < 3 ? 1 : mix(1, 0, t);
  return <>
    <path d="M114 47Q84 72 99 102Q130 131 167 105L170 52Q155 39 144 56Q131 34 114 47ZM427 52L434 105Q472 131 502 102Q515 72 487 47Q468 34 456 56Q442 39 427 52Z" fill="#745975" stroke={c.rose} strokeWidth={2} />
    <path d="M240 135C240 112 264 98 297 119C335 95 361 119 361 147C356 195 316 220 297 242C272 221 237 182 240 135Z" fill="#533e55" stroke={c.rose} strokeWidth={2} />
    <Line d="M299 123V227M246 155H350" width={2} />
    <Label x={268} y={145} size={13}>RA</Label><Label x={328} y={145} size={13}>LA</Label>
    <Label x={269} y={180} size={13}>RV</Label><Label x={326} y={180} size={13}>LV</Label>
    <Label x={300} y={29} color={c.muted}>{step ? 'Transition after birth' : 'Fetal flow'}</Label>
    <Label x={300} y={257} color={c.muted} size={13}>Chamber positions are schematic</Label>
    <Line d="M265 192Q204 206 194 125Q190 78 164 78M265 192Q202 100 432 78" color={c.blue} progress={lungFlow} width={4} />
    <Line d="M432 102Q384 108 345 139M164 101Q220 92 345 139" color={c.rose} progress={lungFlow} width={3} />
    {shunt > .03 && <><Line d="M253 151H339" color={c.gold} progress={shunt} width={3} /><Label x={235} y={144} align="end" color={c.gold} size={13}>Foramen ovale</Label></>}
    <Line d="M328 192Q406 207 404 129Q405 90 395 60" color={c.rose} width={4} />
    {artery > .02 && <><Line d="M223 110Q294 53 401 111" color={c.violet} progress={artery} width={3} /><Label x={303} y={65} color={c.violet} size={13}>Ductus arteriosus</Label></>}
  </>;
}

export function Accommodation({ step, t }: Frame) {
  const round = [0, 0, t, 1][step];
  const focus = [462, 500, mix(500, 462, t), 462][step];
  const lens = mix(13, 26, round);
  const y = step ? 84 : 100;
  return <>
    <path d="M209 131Q232 68 304 48Q410 20 461 93Q498 148 453 206Q390 254 305 219Q230 197 209 131Z" fill="#284754" stroke={c.blue} strokeWidth={3} />
    <path d="M437 76Q491 133 439 200" stroke={c.rose} strokeWidth="5" fill="none" />
    <ellipse cx={297} cy={132} rx={lens} ry={49} fill="#8cc7ff" fillOpacity=".19" stroke={c.blue} strokeWidth={2} />
    <Line d={`M278 ${mix(64, 75, round)}L294 83M278 ${mix(200, 189, round)}L294 181`} width={3} color={c.violet} />
    {[-1, 1].map((sign) => <Line key={sign} d={`M57 ${step ? 132 : 132 + sign * (132 - y)}L297 ${132 + sign * (132 - y)}L${focus} 132`} color={c.gold} width={2} />)}
    <Dot x={Math.min(focus, 462)} y={132} color={c.gold} />
    <Label x={294} y={245} color={c.blue}>Lens</Label><Label x={489} y={200} color={c.rose}>Retina</Label>
    <Label x={53} y={42} align="start" color={c.muted}>{step ? 'Near object' : 'Distant object'}</Label>
    {step === 1 && <Label x={518} y={112} color={c.gold} size={13}>Focus behind retina</Label>}
  </>;
}

export function MiddleEar({ step, t }: Frame) {
  const wave = oscillate(t, 4) * 5;
  return <>
    <path d="M42 103H184Q204 105 225 124M42 167H184Q204 165 225 144" fill="none" stroke="#886176" strokeWidth="17" strokeLinecap="round" />
    <Line d={`M222 87L${229 + wave} 135L226 184`} color={c.rose} width={5} />
    <path transform={`translate(${step > 0 ? wave : 0} 0)`} d="M230 131L253 105L271 100Q263 79 277 80L298 91L309 117L331 130"
      fill="none" stroke="#efceaa" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
    <path transform={`translate(${step > 1 ? wave / 2 : 0} 0)`} d="M333 125L356 114L356 146L333 135Z" fill="none" stroke="#efceaa" strokeWidth="5" />
    <path d="M360 111Q373 56 431 64Q498 74 501 137Q503 190 455 203Q413 213 392 178Q377 152 390 125Q403 102 430 104Q454 103 465 125Q476 153 452 164Q432 173 422 153"
      fill="none" stroke="#4a78a4" strokeWidth="17" strokeLinecap="round" />
    {step === 0 && [0, 1, 2].map((i) => <path key={i} d={`M${63 + i * 29 + t * 26} 113q22 22 0 44`} fill="none" stroke={c.gold} strokeWidth="3" />)}
    {step >= 2 && <Dot x={360} y={130} r={5 + Math.abs(wave)} color={c.teal} />}
    {step === 3 && <><Dot x={395 + t * 62} y={80 + 39 * t} color={c.blue} r={5} /><Line d={`M368 163q${12 + wave} 10 0 21`} color={c.teal} width={4} /></>}
    <Label x={209} y={220} color={c.rose} size={13}>Eardrum</Label><Label x={284} y={62} color={c.gold} size={13}>Ossicles</Label>
    <Label x={349} y={199} color={c.teal} size={13}>{step === 3 ? 'Round window' : 'Oval window'}</Label>
    <Label x={471} y={236} color={c.blue}>Cochlea</Label>
  </>;
}

export function Capnography({ step, t }: Frame) {
  const paths = ['M75 213H166', 'M166 213Q178 211 192 171T229 101', 'M229 101Q295 91 448 77', 'M448 77Q460 80 475 178Q483 211 497 213H552'];
  return <Chart yLabel="Exhaled CO₂" xLabel="Time">
    {paths.map((d, i) => <g key={d}><Line d={d} color={c.rail} /><Line d={d} width={4} color={i === 3 ? c.blue : c.teal} progress={i < step ? 1 : i === step ? t : 0} /></g>)}
    {step >= 2 && <><Dot x={448} y={77} color={c.gold} /><Label x={443} y={56} color={c.gold} size={13}>End-tidal CO₂</Label></>}
  </Chart>;
}

export function FractureHealing({ step, t }: Frame) {
  const color = [c.rose, c.blue, c.gold, c.ink][step];
  const callus = [mix(0, 37, t), mix(37, 58, t), 58, mix(58, 26, t)][step];
  return <>
    <Label x={300} y={44} color={c.muted}>Long-bone shaft · longitudinal section</Label>
    <ellipse cx={300} cy={136} rx={callus + 21} ry={callus} fill={color} fillOpacity=".45" stroke={color} strokeWidth={2} />
    <path d="M50 108H279L294 127L282 137L294 153L273 168H50ZM551 108H314L305 127L314 141L306 154L322 168H551Z" fill="#e7d0a7" stroke="#f4dfbe" strokeWidth="2" />
    <path d="M50 121H276L284 130L273 138L285 151L272 155H50ZM551 121H318L316 127L327 140L319 153L327 155H551Z" fill="#796252" />
    {step >= 2 && <path d="M259 110Q277 86 319 98Q338 101 343 116M267 163Q291 181 316 169L345 162" stroke={color} strokeWidth={step === 2 ? 9 : 5} fill="none" opacity={step === 2 ? t : 1} />}
    <Label x={300} y={234} color={color}>{['Fracture haematoma', 'Fibrocartilaginous callus', 'Woven bone', 'Remodelled bone'][step]}</Label>
  </>;
}

export function BlisterPlanes({ step, t }: Frame) {
  return <>
    {[0, 1].map((panel) => {
      const x = 49 + panel * 270;
      const active = step === 3 || step === panel + 1;
      const bulge = active ? (step === 3 ? 1 : t) * 47 : 0;
      const split = panel ? 155 : 133;
      const surface = `M${x} 101h55q51 ${-bulge} 103 0h65`;
      return <g key={x}>
        <rect x={x} y={155} width={223} height={62} rx={3} fill="#ad6c6a" />
        <rect x={x} y={103} width={223} height={52} fill="#bd877c" />
        <Line d={`M${x} 155h223`} color={c.gold} width={2} />
        {active && <path d={`M${x + 54} ${split}Q${x + 106} ${split - bulge} ${x + 158} ${split}Z`} fill="#608cba" stroke={c.blue} strokeWidth={2} />}
        <Line d={surface} color="#eed0b5" width={7} />
        <Label x={x + 111} y={63} color={active ? c.blue : c.muted}>{panel ? 'Subepidermal' : 'Intraepidermal'}</Label>
        <Label x={x + 111} y={245} size={13} color={c.muted}>{panel ? 'Bullous pemphigoid' : 'Pemphigus vulgaris'}</Label>
      </g>;
    })}
  </>;
}

const fearSegments = ['M75 202Q128 206 182 105', 'M182 105Q214 69 270 72', 'M270 72Q306 77 345 185Q377 203 420 195', 'M420 195Q465 192 503 103L550 76'];
export function Avoidance({ step, t }: Frame) {
  return <Chart yLabel="Illustrative distress" xLabel="Sequence">
    {fearSegments.map((d, i) => <g key={d}><Line d={d} /><Line d={d} color={i === 2 ? c.blue : c.gold} width={4} progress={i < step ? 1 : i === step ? t : 0} /></g>)}
    {step >= 0 && <Label x={126} y={84} size={13}>Trigger</Label>}
    {step >= 1 && <Label x={261} y={54} size={13}>Avoidance</Label>}
    {step >= 2 && <Label x={381} y={174} size={13}>Relief</Label>}
    {step >= 3 && <Label x={509} y={126} size={13}>Next trigger</Label>}
  </Chart>;
}

export function ComputedTomography({ step, t }: Frame) {
  const angle = step === 0 ? -35 : step === 1 ? mix(-35, 325, t) : 325;
  return <>
    <circle cx={181} cy={137} r={105} stroke={c.rail} strokeWidth={13} fill={c.panel} />
    <ellipse cx={181} cy={137} rx={60} ry={46} fill="#597486" stroke={c.blue} strokeWidth={2} />
    <circle cx={165} cy={123} r={13} fill="#c0d0d8" /><circle cx={208} cy={147} r={8} fill="#223d4d" />
    <g transform={`rotate(${angle} 181 137)`}>
      <path d="M181 31L132 221Q181 242 230 221Z" fill={c.gold} opacity={step <= 1 ? .29 : .1} />
      <Dot x={181} y={32} r={9} color={c.gold} /><Line d="M132 223Q181 249 230 223" color={c.teal} width={7} />
    </g>
    <Label x={181} y={263} color={c.muted} size={13}>Rotating source and detectors</Label>
    {step >= 1 && <Arrow x={302} y={138} toX={367} toY={138} color={c.muted} />}
    <rect x={386} y={66} width={151} height={143} rx={11} fill="#162630" stroke={c.rail} />
    {step === 1 && [0, 1, 2, 3, 4, 5].map((row) => <g key={row} opacity={clamp(t * 6 - row)}>{[0, 1, 2, 3, 4].map((n) => <rect key={n} x={405 + n * 21} y={85 + row * 19} width={18} height={10} fill={['#304c60', '#557686', '#dae3e2', '#8097a2'][(row + n * n) % 4]} />)}</g>)}
    {step >= 2 && <g opacity={step === 2 ? mix(.15, 1, t) : 1}>
      <ellipse cx={461} cy={138} rx={60} ry={46} fill="#899399" />
      <circle cx={445} cy={124} r={13} fill="#edf0ed" /><circle cx={488} cy={148} r={8} fill="#31404a" />
    </g>}
    <Label x={461} y={234} size={13} color={c.muted}>{step < 2 ? 'Projection data' : 'Reconstructed slice'}</Label>
  </>;
}
