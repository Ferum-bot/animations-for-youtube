import React from 'react';
import {arrive} from '@channel/motion-v2';
import {Source} from '../Source';

export const Ink = {
  text:'#202321', blue:'#1464ad', green:'#20734b', red:'#a63e29', quiet:'#54605a', line:'#b4beb9',
} as const;

export function Label({x=23, y, size=42, color=Ink.text, center, children}: React.PropsWithChildren<{
  x?: number; y: number; size?: number; color?: string; center?: boolean;
}>) {
  return <text x={center ? 422 : x} y={y} fontSize={size} fontWeight={710} fill={color}
    textAnchor={center ? 'middle' : 'start'}>{children}</text>;
}

export function Reveal({time, at, children}: React.PropsWithChildren<{time:number; at:number}>) {
  if (time < at) return null;
  const u = at === 0 ? 1 : arrive(time, at, 400);
  return <g opacity={u} transform={`translate(0 ${10*(1-u)})`}>{children}</g>;
}

export function Underline({time, at, x=24, y, width, color=Ink.blue}: {
  time:number; at:number; x?:number; y:number; width:number; color?:string;
}) {
  return <path d={`M${x} ${y} q${width*0.52} -8 ${width} -3`} stroke={color} fill="none"
    strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1-arrive(time, at, 590)}/>;
}

type Page = React.ComponentProps<typeof Source>;
export function Paper({time, page, view, marks, credit, y=18, height=355}: {
  time:number; page:Page['name']; view:Page['view']; marks:Page['highlights']; credit:string;
  y?: number; height?: number;
}) {
  return <g transform={`translate(23 ${y})`}>
    <svg width={798} height={height} overflow="hidden">
      <Source name={page} view={view} timeMs={time} viewportWidth={798} highlights={marks}/>
    </svg>
    <path d={`M0 ${height}H798`} stroke={Ink.line} strokeWidth={2}/>
    <Label x={0} y={height+41} size={30} color={Ink.quiet}>{credit}</Label>
  </g>;
}

type Row = readonly [at:number, label:string, value:string];
export function Steps({time, rows, y=90, gap=180}: {
  time:number; rows:readonly Row[]; y?:number; gap?:number;
}) {
  return <>{rows.map(([at, label, value], i) =>
    <Reveal key={at} time={time} at={at}>
      <g transform={`translate(24 ${y+i*gap})`}>
        <circle cx={38} cy={10} r={34} stroke={Ink.blue} fill="none" strokeWidth={4}/>
        <Label x={27} y={23} size={36} color={Ink.blue}>{i+1}</Label>
        <Label x={108} y={0} size={42}>{label}</Label>
        <Label x={108} y={54} size={34} color={Ink.quiet}>{value}</Label>
        {i < rows.length-1 && <path d={`M38 61v${(gap-107)*arrive(time, at+320, 550)}`}
          stroke={Ink.line} strokeWidth={4} fill="none"/>}
      </g>
    </Reveal>)}</>;
}
