import React from 'react';
import {getV2Theme, progress, easing} from '@channel/motion-v2';

// Local colours follow the ownership key of the PDF diagrams (pp. 44 and 54).
const paper = getV2Theme('paper');
export const ink = '#18243A';
export const page = '#FFFEFC';
export const quiet = '#586778';
const palettes = {
  app: {fill: '#DFEDFF', line: '#2568C8'},
  engine: {fill: '#FFF2C6', line: '#D68A14'},
  live: {fill: '#E1F4DC', line: '#288044'},
  base: {fill: '#F1F4F6', line: '#8997A5'},
} as const;
export type Tone = keyof typeof palettes;
export const green = palettes.live.line;
export const blue = palettes.app.line;
export const amber = palettes.engine.line;
export const W = 1120;
export const H = 448;
const handwritten = '"Comic Sans MS", "Chalkboard SE", "Channel Manrope", sans-serif';
export const phase = (t: number, ...marks: number[]) => marks.filter(mark => t >= mark).length;
export const draw = (t: number, at: number, duration = 650) => progress(t, at, at + duration, easing.transform);

export function Label({x, y, children, size = 19, color = ink, bold = false, mono = false, center = false}: {
  x: number; y: number; children: React.ReactNode; size?: number; color?: string; bold?: boolean; mono?: boolean; center?: boolean;
}) {
  return <text x={x} y={y} textAnchor={center ? 'middle' : 'start'} fill={color}
    fontFamily={mono ? paper.fontMono : handwritten} fontWeight={bold ? 700 : 400} fontSize={size}>{children}</text>;
}

type Bounds = {x: number; y: number; w: number; h: number};
export function Panel({x,y,w,h,tone = 'engine',active = false,group = false}: Bounds & {tone?: Tone; active?: boolean; group?: boolean}) {
  const {fill,line} = palettes[active ? 'live' : tone];
  return <path transform={`translate(${x} ${y})`}
    d={`M8 1 Q${w/2} -1 ${w-7} 1 Q${w+1} 1 ${w-1} 9 L${w} ${h-8} Q${w} ${h} ${w-9} ${h} L8 ${h-0.6} Q0 ${h+1} 1 ${h-9} L0 9 Q0 1 8 1Z`}
    fill={group ? 'none' : fill} stroke={line} strokeWidth={active ? 2.8 : 1.65} strokeDasharray={group ? '6 5' : undefined}/>;
}

export function Box({x,y,w,h,title,lines = [],tone = 'engine',active = false,mono = false,size = 22}: Bounds & {
  title: string; lines?: readonly string[]; tone?: Tone; active?: boolean; mono?: boolean; size?: number;
}) {
  const cy = y+h/2;
  const first = cy + size*0.34 - lines.length*13;
  return <g><Panel {...{x,y,w,h,tone,active}}/>
    <Label x={x+w/2} y={first} size={size} center bold mono={mono}>{title}</Label>
    {lines.map((s,i)=><Label key={i} x={x+w/2} y={first+25*(i+1)} center size={16} color={quiet}>{s}</Label>)}
  </g>;
}

// Arrowheads follow the last segment, including elbows. The dash reveal is frame-driven.
export function Wire({points,amount=1,color=ink,dashed=false}: {
  points: readonly (readonly [number,number])[]; amount?: number; color?: string; dashed?: boolean;
}) {
  const end=points.at(-1), prev=points.at(-2);
  if (!end || !prev || amount<=0) return null;
  const angle=Math.atan2(end[1]-prev[1],end[0]-prev[0])*180/Math.PI;
  return <g fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
    <polyline points={points.map(p=>p.join(',')).join(' ')} pathLength={1}
      strokeDasharray={dashed ? '0.028 0.02' : 1} strokeDashoffset={dashed ? 0 : 1-amount} opacity={dashed ? amount : 1}/>
    <path d="M-9 -4.5 L0 0 L-9 4.5" transform={`translate(${end[0]} ${end[1]}) rotate(${angle})`} opacity={Math.max(0,amount*5-4)}/>
  </g>;
}

export function Boundary({x,y,w,h,title,tone='engine'}: Bounds & {title: string; tone?: Tone}) {
  return <g><Panel {...{x,y,w,h,tone}} group/><Label x={x+16} y={y+26} color={palettes[tone].line} size={17}>{title}</Label></g>;
}

export function Stack({x,y,w,items,active=-1,tone='engine',step=49}: {
  x:number; y:number; w:number; items: readonly string[]; active?:number; tone?:Tone; step?:number;
}) {
  return <g>{items.map((s,i)=><Box key={i} x={x} y={y+i*step} w={w} h={step-6}
    title={s} size={17} tone={tone} active={active===i}/>)}</g>;
}

export function Reveal({t, at, children, duration = 540}: React.PropsWithChildren<{t:number; at:number; duration?:number}>) {
  const u = draw(t, at, duration);
  if (!u) return null;
  return <g opacity={u} transform={`translate(0 ${8*(1-u)})`}>{children}</g>;
}
