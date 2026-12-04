import { Arrow, Chart, Dot, Label, Line, mix, oscillate, palette as c, type Frame } from './diagrams';

const faint = { fill: c.panel, stroke: c.rail, strokeWidth: 2 };

export function SpinalTracts({ step, t }: Frame) {
  return <>
    <path d="M189 211V96Q189 65 164 48H436Q411 65 411 96V211Z" {...faint} />
    <path d="M158 49H442L416 86H184Z" fill="#264552" />
    <Line d="M300 47V213" width={1} />
    <Label x={300} y={34}>Medulla</Label>
    <Label x={300} y={245}>Spinal cord</Label>
    <Label x={116} y={231} color={c.muted} size={12}>Same side</Label>
    <Label x={483} y={231} color={c.muted} size={12}>Opposite side</Label>
    <Line d="M91 202H218" color={c.ink} progress={step ? 1 : t} />
    {step >= 1 && <Line d="M218 202Q240 173 294 173Q370 173 382 147V63" color={c.rose} progress={step === 1 ? t : 1} width={4} />}
    {step >= 2 && <Line d="M218 202V77Q218 60 246 60H357" color={c.teal} progress={step === 2 ? t : 1} width={4} />}
    {step >= 2 && <Label x={137} y={91} color={c.teal} size={12}>Fine touch</Label>}
    {step >= 1 && <Label x={474} y={150} color={c.rose} size={12}>Pain / temperature</Label>}
    {step === 3 && <><Dot x={297} y={60} color={c.teal} /><Dot x={297} y={173} color={c.rose} /></>}
  </>;
}

const pvPhases = ['M190 204Q290 207 451 188','M451 188V88','M451 88Q410 27 314 66Q208 74 190 114','M190 114V204'];
export function PressureVolume({ step, t }: Frame) {
  const labels = ['Mitral valve opens', 'Mitral valve closes', 'Aortic valve opens', 'Aortic valve closes'];
  const points = [[190,204],[451,188],[451,88],[190,114]];
  return <Chart xLabel="Left ventricular volume" yLabel="Left ventricular pressure">
    {pvPhases.map((d, i) => <Line key={d} d={d} color={i <= step ? [c.teal,c.gold,c.rose,c.blue][i] : c.rail} width={4}
      progress={step === i ? t : 1} />)}
    {points.slice(0, step + 1).map(([x,y],i) => <Dot key={labels[i]} x={x} y={y} color={c.ink} />)}
    <Label x={292} y={147} size={13}>{labels[step]}</Label>
  </Chart>;
}

export function Glycolysis({ step, t }: Frame) {
  const active = step === 0 ? c.gold : c.teal;
  return <>
    <Label x={85} y={79}>Glucose</Label>
    {[0,1,2,3,4,5].map((i) => <Dot key={i} x={48 + i * 15} y={122} color={active} r={5} />)}
    <Line d="M147 122H244" color={c.gold} progress={step === 0 ? t : 1} />
    <Label x={195} y={104} color={c.gold} size={12}>2 ATP used</Label>
    {step >= 1 && <>
      <Line d="M244 122Q264 122 270 95Q277 67 323 67M244 122Q264 122 270 148Q277 177 323 177" color={c.teal} progress={step === 1 ? t : 1} />
      {[67,177].map((y) => <g key={y}><Label x={342} y={y - 18} size={12}>3-carbon branch</Label>
        {[0,1,2].map((i) => <Dot key={i} x={325 + i * 16} y={y} r={5} />)}
        {step >= 2 && <><Line d={`M373 ${y}H502`} color={c.rose} progress={step === 2 ? t : 1} />
          <Label x={438} y={y - 14} size={12} color={c.gold}>2 ATP + 1 NADH</Label>
          <Label x={540} y={y + 5} size={12}>Pyruvate</Label></>}</g>)}
    </>}
    {step === 3 && <Label x={300} y={240} color={c.gold}>4 ATP produced − 2 used = 2 net ATP</Label>}
  </>;
}

export function Oedema({ step, t }: Frame) {
  const amount = step === 3 ? 14 : step === 2 ? 9 : 4;
  return <>
    <rect x="56" y="55" width="488" height="51" rx="23" fill="#553747" />
    <Arrow x={91} y={81} toX={504} toY={81} color={c.rose} />
    <Label x={155} y={44} size={12}>Capillary</Label>
    <Label x={486} y={44} size={12} color={step > 0 ? c.gold : c.muted}>{step > 0 ? 'Venous pressure rises' : 'Venous end'}</Label>
    {[0,1,2,3,4,5].map((i) => <Arrow key={i} x={134 + i * 66} y={111} toX={134 + i * 66} toY={mix(126,step >= 2 ? 157 : 139,t)} color={c.blue} />)}
    {Array.from({length:amount}, (_,i) => <Dot key={i} x={115 + (i % 7) * 61} y={170 + Math.floor(i / 7) * 19} color={c.blue} r={4} />)}
    <rect x="110" y="211" width="362" height="24" rx="12" fill="#26574f" />
    <Arrow x={154} y={223} toX={433} toY={223} color={c.teal} />
    <Label x={300} y={258}>Lymphatic drainage</Label>
  </>;
}

function Antibody({ x, y, angle = 0, scale = 1, color = c.teal, t = 1 }: {
  x:number; y:number; angle?:number; scale?:number; color?:string; t?:number
}) {
  return <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
    <Line d="M0 28V-2L-24 -27M0 -2L24 -27" width={8} color={color} progress={t} />
    <Dot x={-24} y={-27} color={c.gold} r={4} /><Dot x={24} y={-27} color={c.gold} r={4} />
  </g>;
}
export function AntibodyForms({ step, t }: Frame) {
  return <>
    <Label x={300} y={42}>{['Antigen-binding tips','IgG · monomer','Secretory IgA · dimer','Secreted IgM · pentamer'][step]}</Label>
    {step <= 1 && <Antibody x={300} y={139} scale={2.4} color={c.teal} t={step === 0 ? 0.55 + t * 0.45 : 1} />}
    {step === 2 && <>
      <Antibody x={mix(300,254,t)} y={121} angle={-32} scale={1.6} />
      <Antibody x={mix(300,346,t)} y={121} angle={32} scale={1.6} />
      <Line d="M276 157Q300 172 324 157" color={c.violet} progress={t} />
    </>}
    {step === 3 && Array.from({length:5},(_,i) => {
      const a=i*72;const r=a*Math.PI/180;
      return <Antibody key={i} x={300+Math.sin(r)*mix(28,55,t)} y={151-Math.cos(r)*mix(28,55,t)} angle={a}
        scale={1.05} color={c.blue} />;
    })}
    <Label x={300} y={258} color={c.muted}>Schematic, relative size simplified</Label>
  </>;
}

export function PacemakerTiming({ step, t }: Frame) {
  function trace(start: number, count: number, interval: number, low: number) {
    return Array.from({length:count},(_,i) => {
      const x=start + i*interval;
      return `M${x} ${low}Q${x+interval*.30} ${low-10} ${x+interval*.67} 128L${x+interval*.72} 75Q${x+interval*.86} 92 ${x+interval} ${low}`;
    }).join(' ');
  }
  return <Chart xLabel="Time" yLabel="Pacemaker membrane potential">
    <Line d="M76 128H552" color={c.muted} width={1} />
    <Label x={546} y={120} align="end" size={12}>Threshold</Label>
    <Line d={trace(88,3,147,199)} color={step === 0 ? c.ink : c.rail} progress={step === 0 ? t : 1} />
    {step === 1 || step === 3 ? <Line d={trace(88,4,107,192)} color={c.rose} progress={step === 1 ? t : 1} /> : null}
    {step >= 2 && <Line d={trace(88,2,224,215)} color={c.teal} progress={step === 2 ? t : 1} />}
  </Chart>;
}

export function CoolingCurves({ step, t }: Frame) {
  return <Chart xLabel="Elapsed progression · no time scale" yLabel="Relative body temperature">
    <Line d="M98 61C218 83 248 178 548 197" color={c.teal} progress={step ? 1 : t} />
    {step >= 1 && <Line d="M98 61C229 79 344 133 548 143" color={c.gold} progress={step === 1 ? t : 1} />}
    {step >= 2 && <Line d="M98 61C245 64 347 151 548 190" color={c.blue} progress={step === 2 ? t : 1} />}
    {step === 3 && <><Line d="M82 137H550" color={c.rose} progress={t} width={2} /><Label x={525} y={126} align="end" size={12}>Same temperature</Label></>}
  </Chart>;
}

const acidPositions = [[407,80],[289,185],[366,126]];
export function AcidBase({ step, t }: Frame) {
  const [x,y] = acidPositions[Math.min(step,2)];
  const [px,py] = acidPositions[Math.max(0,Math.min(2,step-1))];
  return <Chart xLabel="Bicarbonate-to-dissolved CO₂ ratio" yLabel="pH, qualitative">
    {step >= 1 && <Line d="M407 80L289 185" color={c.rose} progress={step === 1 ? t : 1} />}
    {step >= 2 && <Line d="M289 185L366 126" color={c.teal} progress={step === 2 ? t : 1} />}
    <Dot x={mix(px,x,t)} y={mix(py,y,t)} r={8} color={step === 1 ? c.rose : c.teal} />
    <Label x={455} y={72} size={12}>Baseline</Label>
    {step > 0 && <Label x={220} y={195} size={12} color={c.rose}>Bicarbonate falls</Label>}
    {step > 1 && <Label x={449} y={151} size={12} color={c.teal}>CO₂ falls</Label>}
  </Chart>;
}

export function HerniaPaths({ step, t }: Frame) {
  return <>
    <path d="M110 62Q301 126 499 60L449 210H158Z" {...faint} />
    <Line d="M139 189Q283 132 467 157" width={25} />
    <Line d="M139 189Q283 132 467 157" width={14} color={c.panel} />
    <Line d="M307 49Q283 76 289 165L278 212" width={5} color={c.rose} />
    <Label x={301} y={39} color={c.rose} size={12}>Inferior epigastric vessels</Label>
    <Label x={152} y={81} size={13}>Medial</Label><Label x={442} y={81} size={13}>Lateral</Label>
    <circle cx="429" cy="152" r="18" fill="none" stroke={c.gold} strokeWidth="2" />
    <Label x={456} y={194} size={12}>Deep ring</Label>
    {(step === 1 || step === 3) && <Line d="M478 99L429 152Q283 132 155 184" width={5} color={c.gold} progress={step === 1 ? t : 1} />}
    {step >= 2 && <Line d="M216 94L224 159Q207 175 155 184" width={5} color={c.teal} progress={step === 2 ? t : 1} />}
    <Label x={303} y={249}>{['Inguinal canal','Indirect · lateral entry','Direct · medial entry','Two paths through the groin'][step]}</Label>
  </>;
}

export function PlacentalLocation({ step, t }: Frame) {
  return <>
    <path d="M180 96Q178 44 245 44H355Q422 44 420 96Q414 152 324 178Q310 183 311 209V229H289V209Q290 183 276 178Q186 152 180 96Z" {...faint} />
    <Line d="M300 194H434" color={c.teal} width={1} />
    <Dot x={300} y={194} color={c.teal} />
    <Label x={442} y={198} align="start" size={12}>Internal os</Label>
    {step >= 1 && <Line d={['','M227 59Q198 77 208 110','M378 145Q345 163 324 176','M273 174Q299 195 328 174'][step]}
      color={c.rose} width={14} progress={t} />}
    <Label x={300} y={259}>{['Uterine cavity and cervix','Placenta away from the opening','Low-lying placenta','Placenta previa'][step]}</Label>
  </>;
}

function Tag({ x, y, label, color = c.ink }: { x: number; y: number; label: string; color?: string }) {
  return <><rect x={x - 79} y={y - 19} width={158} height={33} rx={8} {...faint} />
    <Label x={x} y={y + 2} color={color} size={13}>{label}</Label></>;
}

export function StudyDirection({ step, t }: Frame) {
  const cohort = step < 2;
  const compare = step % 2 === 1;
  return <>
    <Label x={300} y={42}>{cohort ? 'Cohort: start with exposure' : 'Case–control: start with outcome'}</Label>
    {[100,173].map((y,i) => <g key={y}>
      <Tag x={137} y={y} label={cohort ? ['Exposed','Unexposed'][i] : ['Prior exposure','No prior exposure'][i]} color={c.teal} />
      <Tag x={459} y={y} label={cohort ? ['Outcome','No outcome'][i] : ['Cases','Controls'][i]} color={c.gold} />
      {compare && [100,173].map((dest) => <g key={dest}>
        <Line d={cohort ? `M217 ${y}L378 ${dest}` : `M378 ${y}L217 ${dest}`} color={c.muted} progress={t} />
        {t > .75 && <Arrow x={cohort ? 361 : 234} y={mix(y,dest,.90)} toX={cohort ? 378 : 217} toY={dest} color={c.ink} />}
      </g>)}
    </g>)}
    <Label x={300} y={238} size={13} color={c.muted}>{compare ? 'Compare the proportions in each starting group' : 'Identify the starting groups'}</Label>
  </>;
}

export function SeptalFlow({ step, t }: Frame) {
  return <>
    <path d="M103 116Q113 82 251 83V213Q181 236 128 193Q107 176 103 116Z" fill="#523d46" stroke={c.rose} strokeWidth="3" />
    <path d="M349 83Q487 82 497 116Q494 176 472 193Q419 236 349 213Z" fill="#244355" stroke={c.blue} strokeWidth="3" />
    <Line d="M300 72V138M300 176V222" width={9} />
    <Label x={180} y={129} color={c.rose}>Left ventricle</Label>
    <Label x={420} y={129} color={c.blue}>Right ventricle</Label>
    {step === 0 ? <Label x={301} y={164} size={12}>Septal opening</Label> : <>
      <Arrow x={step === 3 ? 363 : 240} y={157} toX={step === 3 ? 239 : 363} toY={157} color={c.gold} />
      <Dot x={mix(step === 3 ? 363 : 240,step === 3 ? 239 : 363,t)} y={157} color={c.gold} />
    </>}
    {step > 1 && <><Arrow x={435} y={83} toX={435} toY={52} color={step === 2 ? c.teal : c.rose} /><Label x={435} y={40} size={12}>Pulmonary circulation</Label></>}
    <Label x={300} y={258} color={c.muted} size={13}>{['Ventricular septal defect','Usual left-to-right flow','Increased pulmonary flow','Possible reversal with high pulmonary resistance'][step]}</Label>
  </>;
}

export function AqueousFlow({ step, t }: Frame) {
  const angle = step === 3 ? mix(0,1,t) : 0;
  return <>
    <path d="M387 63H246Q133 59 117 138Q132 220 246 217H387" {...faint} />
    <ellipse cx="294" cy="140" rx="43" ry="63" fill="#365765" stroke={c.muted} strokeWidth="2" />
    <Line d={`M264 92Q${mix(220,181,angle)} ${mix(100,74,angle)} 227 122M264 189Q${mix(220,181,angle)} ${mix(177,202,angle)} 227 158`}
      color={c.violet} width={8} />
    <Dot x={262} y={99} color={c.rose} /><Dot x={262} y={181} color={c.rose} />
    <Dot x={185} y={76} color={c.gold} r={7} />
    <Dot x={185} y={201} color={c.gold} r={7} />
    <Line d="M264 103C244 116 244 136 214 140Q174 139 162 119" color={c.teal} width={3} progress={t} />
    {step >= 1 && <Line d="M162 119Q151 96 185 76" color={step === 2 ? c.gold : c.teal} width={4} progress={step === 1 ? t : step === 2 ? .75 * t : .45} />}
    <Label x={137} y={43} size={12}>Anterior chamber</Label>
    <Label x={270} y={227} size={12}>Iris and lens</Label>
    <Label x={431} y={106} size={12} color={c.rose}>Ciliary body</Label>
    <Label x={301} y={260}>{['Aqueous enters anterior chamber','Outflow through the angle','Resistance with an open angle','Iris obstructs the angle'][step]}</Label>
  </>;
}

export function VocalFolds({ step, t }: Frame) {
  const gap = [24,mix(24,68,t),mix(68,6,t),8+6*oscillate(t,4)][step];
  return <>
    <ellipse cx="300" cy="143" rx="160" ry="96" {...faint} />
    <path d={`M300 69Q${210-gap/2} 47 184 113Q178 176 223 206Q${300-gap} 171 300 69Z`} fill="#94717d" />
    <path d={`M300 69Q${390+gap/2} 47 416 113Q422 176 377 206Q${300+gap} 171 300 69Z`} fill="#94717d" />
    <Line d={`M300 69Q${300-gap} 152 223 206M300 69Q${300+gap} 152 377 206`} color={c.rose} width={4} />
    {step === 1 && <Arrow x={300} y={222} toX={300} toY={109} />}
    {step >= 2 && <Dot x={300} y={179} color={c.gold} r={5} />}
    <Label x={300} y={35} size={13}>Glottis · viewed from above</Label>
    <Label x={300} y={262}>{['Edges of the true vocal folds','Inspiration · folds open','Phonation · folds approach','Vibration shown slowed'][step]}</Label>
  </>;
}

export function DeadSpace({ step, t }: Frame) {
  return <>
    <Line d="M300 49V120Q300 132 261 134L186 158M300 120Q300 132 341 134L416 158" width={24} color="#536c7b" />
    <Line d="M300 51V120Q300 132 261 134L186 158M300 120Q300 132 341 134L416 158" width={4} color={c.teal} progress={t} />
    {[169,433].map((x,i) => <g key={x}>
      <circle cx={x} cy="177" r="43" {...faint} />
      <Dot x={x} y={177} r={7} color={c.teal} />
      <Line d={`M${x - 53} 213Q${x} 250 ${x + 53} 213`} width={6} color={i && step >= 2 ? c.rail : c.rose} />
      {!i && step >= 1 && <Arrow x={x} y={191} toX={x} toY={221} color={c.gold} />}
      <Label x={x} y={261} size={12}>{i && step >= 2 ? 'Ventilated, no perfusion' : 'Ventilated and perfused'}</Label>
    </g>)}
    <Label x={300} y={34}>Conducting airways</Label>
    {step === 3 && <Label x={433} y={103} color={c.gold} size={12}>Alveolar dead space</Label>}
  </>;
}

export function CompartmentPressure({ step, t }: Frame) {
  const swell = step ? mix(step === 1 ? 0 : 20, 24, t) : 0;
  return <>
    <ellipse cx="296" cy="132" rx="146" ry="94" {...faint} />
    {[[230,112],[352,114],[289,164]].map(([x,y],i) =>
      <ellipse key={i} cx={x} cy={y} rx={27+swell} ry={17 + swell*.69} fill="#795764" stroke={c.rose} strokeWidth="2" />)}
    <ellipse cx="289" cy="88" rx={step >= 2 ? mix(13,4,t) : 13} ry="10" fill="#1e3a4a" stroke={c.blue} strokeWidth="3" />
    <Line d="M299 85L451 57" width={1} />
    <Label x={459} y={59} align="start" size={12}>Blood vessel</Label>
    <Line d="M440 143H473" width={1} />
    <Label x={482} y={148} align="start" size={12}>Fascia</Label>
    <Label x={298} y={254}>{['Bounded compartment','Muscle and tissue swelling','Perfusion gradient falls','Persistent low flow can injure tissue'][step]}</Label>
  </>;
}

export function Comedones({ step, t }: Frame) {
  const exposed = step === 3;
  const depth = exposed ? mix(105,70,t) : 122;
  return <>
    <path d="M96 71H287V96Q255 117 262 172Q270 223 311 218Q350 213 351 165Q353 109 314 93V71H501V220H96Z" fill="#654d5d" stroke={c.rose} strokeWidth="3" />
    <Line d="M314 201L301 56" width={5} color={c.muted} />
    <path d="M255 144Q232 127 223 148Q213 173 245 177L263 163" fill="#906460" stroke={c.gold} strokeWidth="2" />
    {step > 0 && <ellipse cx="301" cy={depth} rx={step === 1 ? mix(7,24,t) : 24} ry={exposed ? 14 : 20}
      fill={exposed ? "#352838" : c.gold} stroke={c.gold} strokeWidth="2" />}
    {step === 2 && <Line d="M282 71H317" color={c.rose} width={5} />}
    <Label x={439} y={108} size={12}>Skin surface</Label>
    <Label x={176} y={174} size={12}>Sebaceous gland</Label>
    <Label x={300} y={253}>{['Open follicular channel','Keratin and sebum accumulate','Closed comedone','Open comedone'][step]}</Label>
  </>;
}

export function MoodCourse({ step, t }: Frame) {
  return <Chart xLabel="Qualitative course over time" yLabel="Illustrative mood states">
    <Line d="M76 132H551" color={c.muted} width={1} />
    <Label x={546} y={121} align="end" size={12}>Baseline</Label>
    {step === 0 && <Line d="M82 131L164 129L245 136L341 130L438 133L549 131" color={c.teal} progress={t} />}
    {step === 1 || step === 3 ? <Line d="M83 131H158Q182 134 203 73Q221 55 259 55Q292 55 322 130H550" color={c.rose} progress={step===1?t:1} /> : null}
    {step >= 2 && <Line d="M83 131H153Q176 132 193 103Q216 83 249 91Q285 95 314 131Q340 154 373 189Q407 204 436 184Q474 142 548 131"
      color={c.teal} progress={step===2?t:1} />}
    {(step===1 || step===3) && <Label x={240} y={48} size={12} color={c.rose}>Mania example</Label>}
    {step>=2 && <Label x={409} y={216} size={12} color={c.teal}>Depressive episode</Label>}
  </Chart>;
}

export function ChestProjection({ step, t }: Frame) {
  const object = step < 2 ? mix(439,455,t) : mix(348,259,t);
  const stop = step === 1 ? 455 : 259;
  const half = 26;
  const projected = half * ((524-77)/(object-77));
  return <>
    <Dot x={77} y={142} color={c.gold} r={7} />
    <Line d="M524 48V233" width={6} />
    <ellipse cx={step === 3 ? stop : object} cy="142" ry={half} rx="16" fill="#825365" stroke={c.rose} strokeWidth="2" />
    {step < 3 && <>
      <Line d={`M77 142L524 ${142-projected}M77 142L524 ${142+projected}`} color={c.gold} progress={t} />
      <Line d={`M524 ${142-projected}V${142+projected}`} color={c.teal} width={7} />
    </>}
    {step === 3 && <>
      <Line d="M524 110V174" color={c.teal} width={7} progress={t} />
      <Line d="M499 78V206" color={c.rose} width={5} progress={t} />
      <Label x={473} y={224} size={12} color={c.rose}>AP</Label><Label x={542} y={224} size={12} color={c.teal}>PA</Label>
    </>}
    <Label x={76} y={193} size={12}>X-ray source</Label>
    <Label x={524} y={38} size={12}>Detector</Label>
    <Label x={298} y={258}>{['Diverging rays','PA · heart closer to detector','AP · heart farther from detector','Same heart, different projection sizes'][step]}</Label>
  </>;
}
