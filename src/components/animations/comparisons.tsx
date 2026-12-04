import { Arrow, Chart, Dot, Label, Line, clamp, mix, palette as c, type Frame } from './diagrams';

export function LungVolumes({ step, t }: Frame) {
  const quiet = 'M86 154q18 -40 34 0t34 0t34 0t34 0';
  const inPath = 'M222 154Q232 175 246 147Q260 137 284 68';
  const outPath = 'M284 68Q299 76 312 121T362 195';
  const finish = 'M362 195H467';
  const paths = [quiet, inPath, outPath, finish];
  return <Chart yLabel="Lung volume" xLabel="Time">
    {paths.map((d, index) => <g key={d}><Line d={d} /><Line d={d} color={index === 3 ? c.rose : c.teal}
      width={4} progress={index < step ? 1 : index === step ? t : 0} /></g>)}
    {step === 0 && <>
      <Arrow x={90} y={166} toX={90} toY={134} color={c.gold} />
      <Label x={130} y={119} size={13}>Tidal volume</Label>
    </>}
    {step === 1 && <Label x={353} y={87} color={c.gold} size={13}>Maximum inspiration</Label>}
    {step === 2 && <Label x={441} y={169} color={c.gold} size={13}>Maximum expiration</Label>}
    {step === 3 && <>
      <Arrow x={484} y={197} toX={484} toY={223} color={c.rose} />
      <Label x={477} y={183} color={c.rose} size={13}>Residual volume</Label>
    </>}
  </Chart>;
}

export function Haemostasis({ step, t }: Frame) {
  const radius = step === 0 ? mix(1, .76, t) : .76;
  const platelets = [[282, 177], [305, 169], [325, 173], [291, 152], [315, 148], [308, 131], [330, 151]];
  return <>
    <path d={`M42 80C132 69 223 ${80 + 72 * (1 - radius)} 300 ${80 + 80 * (1 - radius)}S466 70 554 80V176C477 189 410 181 343 182L330 190L319 174L305 192L292 171L273 189L259 178C189 182 107 184 42 175Z`}
      fill="#4f3042" stroke="#b87587" strokeWidth={7} strokeLinejoin="round" />
    <Label x={44} y={52} color={c.muted} align="start">Small vessel · local injury</Label>
    {step < 2 && [0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={56 + (i * 81 + t * 74) % 467} cy={114 + (i % 3) * 18}
      rx={9} ry={5} fill="#cc7985" transform={`rotate(${i % 2 ? -22 : 22}, ${56 + (i * 81 + t * 74) % 467}, ${114 + (i % 3) * 18})`} />)}
    {platelets.map(([x, y], i) => (step >= 2 || (step === 1 && i < 3)) && <ellipse key={i}
      cx={step <= 2 ? mix(x - 90 - i * 8, x, clamp(t * 1.8 - (i % 3) * .17)) : x}
      cy={step <= 2 ? mix(115 - i * 2, y, clamp(t * 1.8 - (i % 3) * .17)) : y}
      rx={10} ry={5} fill={c.gold} stroke="#d09c54" strokeWidth={1.5} />)}
    {step === 3 && <Line d="M269 180L303 124L334 177L281 158L327 131L312 184L281 139L345 159L284 184"
      color={c.blue} width={2.5} progress={t} />}
    <Label x={307} y={235} color={step === 3 ? c.blue : c.gold}>{['Exposed injury', 'Platelet adhesion', 'Platelet plug', 'Fibrin mesh'][step]}</Label>
  </>;
}

export function Haematomas({ step, t }: Frame) {
  return <>
    {[0, 1].map((panel) => {
      const x = 164 + panel * 272;
      const size = step === 3 ? 1 : step === panel + 1 ? t : 0;
      const space = panel === 0
        ? `M48 -48Q${73 + size * 2} -18 73 13Q${58 - size * 37} -2 48 -48Z`
        : `M-22 -67Q41 -76 71 -31Q88 4 62 49Q${74 - size * 30} 3 50 -24Q11 -68 -22 -67Z`;
      return <g key={panel} transform={`translate(${x} 133)`}>
        <ellipse rx={86} ry={85} fill="#263844" stroke="#e0e4de" strokeWidth={8} />
        <ellipse rx={75} ry={73} fill="#667c85" stroke={c.blue} strokeWidth={1.5} />
        <path d="M0 -66V-24m0 52v41M-16 -30q-9 22 1 27l15 -7l15 7q10 -5 1 -27m-17 20v26" fill="none" stroke="#304753" strokeWidth={3} />
        <Line d="M62 -70L55 -62M84 23L76 24" color={c.gold} width={2} />
        {size > 0 && <path d={space} fill="#e4dfdb" opacity={clamp(size * 2)} />}
        <Label x={0} y={-106} color={c.ink}>{panel ? 'Subdural' : 'Epidural'}</Label>
        <Label x={0} y={116} color={c.muted} size={13}>{panel ? 'Crescent along surface' : 'Lens between sutures'}</Label>
      </g>;
    })}
  </>;
}
