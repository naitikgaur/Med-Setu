import type { ReactNode } from 'react';

export const palette = {
  ink: '#e9f6f5', muted: '#a9c3c7', rail: '#46636d', teal: '#65e1cd',
  gold: '#ffcc7d', rose: '#ff9f9e', violet: '#c5aeff', blue: '#8cc7ff', panel: '#183441',
};

export type Frame = { step: number; t: number };
export const mix = (from: number, to: number, t: number) => from + (to - from) * t;
export const clamp = (n: number) => Math.min(1, Math.max(0, n));
export const oscillate = (t: number, cycles = 2) => Math.sin(t * Math.PI * 2 * cycles);

export function Label({ x, y, children, align = 'middle', color = palette.ink, size = 15 }: {
  x: number; y: number; children: ReactNode; align?: 'start' | 'middle' | 'end'; color?: string; size?: number;
}) {
  return <text x={x} y={y} textAnchor={align} fill={color} fontSize={size} fontWeight={600}>{children}</text>;
}

export function Line({ d, color = palette.rail, width = 3, progress = 1 }: {
  d: string; color?: string; width?: number; progress?: number;
}) {
  return <path d={d} pathLength="1" strokeDasharray="1" strokeDashoffset={1 - clamp(progress)}
    fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />;
}

export function Dot({ x, y, color = palette.teal, r = 5 }: { x: number; y: number; color?: string; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={color} />;
}

export function Arrow({ x, y, toX, toY, color = palette.teal }: {
  x: number; y: number; toX: number; toY: number; color?: string;
}) {
  const angle = Math.atan2(toY - y, toX - x);
  const ax = toX - 10 * Math.cos(angle);
  const ay = toY - 10 * Math.sin(angle);
  return <Line color={color} d={`M${x} ${y}L${toX} ${toY} M${ax - 4 * Math.sin(angle)} ${ay + 4 * Math.cos(angle)}L${toX} ${toY}L${ax + 4 * Math.sin(angle)} ${ay - 4 * Math.cos(angle)}`} />;
}

export function Chart({ xLabel, yLabel, children }: { xLabel: string; yLabel: string; children: ReactNode }) {
  return <>
    {[58, 100, 142, 184, 226].map((y) => <Line key={y} d={`M75 ${y}H553`} width={1} color="#324e5a" />)}
    <Line d="M75 42V226H553" />
    <Label x={75} y={29} align="start" color={palette.muted}>{yLabel}</Label>
    <Label x={553} y={253} align="end" color={palette.muted}>{xLabel}</Label>
    {children}
  </>;
}
