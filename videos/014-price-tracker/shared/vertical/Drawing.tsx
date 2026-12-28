import React from 'react';
import {arrive, codeTheme, progress, easing} from '@channel/motion-v2';

export type Moment = {readonly time: number};
type Point = {x: number; y: number};
type Cue = Moment & {at: number};
export const ink = {
  text: '#202321',
  blue: '#1464ad',
  green: '#20734b',
  red: '#a63e29',
  quiet: '#54605a',
  line: codeTheme.divider,
  tint: codeTheme.selection,
  white: 'white',
};

export function Text({
  x = 422,
  y,
  size = 39,
  color = ink.text,
  align = 'middle',
  children,
}: React.PropsWithChildren<{
  x?: number;
  y: number;
  size?: number;
  color?: string;
  align?: 'start' | 'middle' | 'end';
}>) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={710} fill={color} textAnchor={align}>
      {children}
    </text>
  );
}

export function Show({time, at, children}: React.PropsWithChildren<Cue>) {
  if (time < at) return null;
  const u = at === 0 ? 1 : arrive(time, at, 340);
  return (
    <g opacity={u} transform={`translate(0 ${12 * (1 - u)})`}>
      {children}
    </g>
  );
}

export function Trace({
  time,
  at,
  d,
  color = ink.blue,
  width = 6,
  ms = 670,
}: Cue & {
  d: string;
  color?: string;
  width?: number;
  ms?: number;
}) {
  if (time <= at) return null;
  return (
    <path
      d={d}
      stroke={color}
      strokeWidth={width}
      fill="none"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1 - progress(time, at, at + ms, easing.transform)}
    />
  );
}

export function Arrow({
  time,
  at,
  x,
  y,
  toX,
  toY,
  color = ink.blue,
}: Cue & Point & {toX: number; toY: number; color?: string}) {
  const length = Math.hypot(toY - y, toX - x);
  const angle = (Math.atan2(toY - y, toX - x) * 180) / Math.PI;
  const end = length * arrive(time, at, 580);
  if (time <= at) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} stroke={color} strokeWidth={5} fill="none">
      <path d={`M0 0H${end}m-17 -12 17 12 -17 12`} />
    </g>
  );
}

const symbols = {
  server: (
    <>
      <path d="M-65 -50H65V-5H-65ZM-65 6H65V51H-65Z" />
      <path d="M-17 -28H44M-17 28H44M-44 -28h2M-44 28h2" />
    </>
  ),
  db: (
    <>
      <path d="M-55 -40V40C-55 68 55 68 55 40V-40" />
      <ellipse cy={-40} rx={55} ry={19} />
      <path d="M-55 -4C-55 22 55 22 55 -4" fill="none" />
    </>
  ),
  shirt: <path d="M-27 -57Q0 -24 27 -57L69 -35 53 0 35 -11V56H-35V-11L-53 0 -69 -35Z" />,
  mail: (
    <>
      <path d="M-68 -45H68V45H-68Z" />
      <path d="M-68 -45 0 7 68 -45M-68 45l47 -52M68 45 21 -7" fill="none" />
    </>
  ),
  browser: (
    <>
      <path d="M-70 -53H70V53H-70Z" />
      <path d="M-70 -25H70M-52 -39h1m14 0h1m14 0h1M-47 28l26 -27 29 18 39 -34" fill="none" />
    </>
  ),
  user: (
    <>
      <circle cy={-30} r={27} />
      <path d="M-52 53C-52 -14 52 -14 52 53Z" />
    </>
  ),
  clock: (
    <>
      <circle r={58} />
      <path d="M0 -39V0L29 16" fill="none" />
    </>
  ),
  lock: (
    <>
      <path d="M-31 -6V-26a31 31 0 1 1 62 0v20M-46 -7H46V54H-46ZM0 16V33" />
    </>
  ),
  drive: (
    <>
      <path d="M-63 -58H63V58H-63ZM-63 37H63M16 48H43" />
      <circle cy={-12} r={31} />
      <circle cy={-12} r={7} />
    </>
  ),
  check: <path d="M-53 0 -16 36 52 -40" fill="none" strokeWidth={14} />,
  cross: <path d="M-42 -42L42 42M-42 42L42 -42" strokeWidth={12} />,
};
type SymbolName = keyof typeof symbols;

export function Icon({
  x,
  y,
  name,
  color = ink.blue,
  scale = 1,
  fill = ink.white,
}: Point & {
  name: SymbolName;
  color?: string;
  scale?: number;
  fill?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} strokeWidth={5} stroke={color} fill={fill}>
      {symbols[name]}
    </g>
  );
}

export function Node({
  x,
  y,
  name,
  label,
  color = ink.blue,
  scale = 1,
}: Point & {
  name: SymbolName;
  label: string;
  color?: string;
  scale?: number;
}) {
  return (
    <>
      <Icon {...{x, y, name, color, scale}} />
      <Text x={x} y={y + 66 * scale + 41} size={34}>
        {label}
      </Text>
    </>
  );
}

export function Grid({
  time,
  at,
  x,
  y,
  cols,
  rows,
  step,
  active,
  color = ink.blue,
}: Cue &
  Point & {
    cols: number;
    rows: number;
    step: number;
    active: number;
    color?: string;
  }) {
  const n = cols * rows;
  const shown = Math.round(active * progress(time, at, at + 760, easing.transform));
  return (
    <g>
      {Array.from({length: n}, (_, i) => (
        <rect
          key={i}
          x={x + (i % cols) * step}
          y={y + Math.floor(i / cols) * step}
          width={step - 6}
          height={step - 6}
          rx={2}
          fill={i < shown ? color : ink.line}
        />
      ))}
    </g>
  );
}
