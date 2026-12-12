import React from 'react';
import {mix} from '@channel/motion-v2';
import {blue, draw, green, ink, Label, Panel, quiet, Wire, type Tone} from '../engine/Drawing';

export {blue, green, ink, Label, Panel, quiet};
export const rust = '#A63E29';
export const DiagramClock = React.createContext<{time: number; beats: readonly number[]}>({time:0,beats:[]});

// Beat zero is the first frame. Subsequent beats follow the recorded sentences.
export function useSketch() {
  const {time,beats} = React.useContext(DiagramClock);
  const start = (beat: number) => beat === 0 ? 0 : beats[beat-1] ?? Infinity;
  const amount = (beat: number, duration=540, delay=0) => {
    const at = start(beat)+delay;
    return time < at ? 0 : draw(time,at,duration);
  };
  return {time, stage:beats.filter(at=>time>=at).length, start, amount};
}

export function Beat({n=0,until,children}: React.PropsWithChildren<{n?: number;until?: number}>) {
  const {amount} = useSketch();
  const shown = n===0 ? 1 : amount(n,410);
  const u = shown*(until===undefined ? 1 : 1-amount(until,240));
  if (!u) return null;
  return <g opacity={u} transform={`translate(0 ${8*(1-shown)})`}>{children}</g>;
}

export function Node({x,y,w,h=84,title,sub,active=false,tone='engine',size=32}: {
  x:number;y:number;w:number;h?:number;title:string;sub?:string;active?:boolean;tone?:Tone;size?:number;
}) {
  const {time} = useSketch();
  const breath=active ? 1+(1-Math.cos(2*Math.PI*time/1650))*0.009 : 1;
  const cx=x+w/2,cy=y+h/2;
  return <g transform={`translate(${cx} ${cy}) scale(${breath}) translate(${-cx} ${-cy})`}
    style={{filter:active?'drop-shadow(0 3px 2px rgb(34 85 51 / 15%))':undefined}}>
    <Panel {...{x,y,w,h,active,tone}}/>
    <Label x={cx} y={cy+(sub?-3:size*.34)} size={size} center bold>{title}</Label>
    {sub && <Label x={cx} y={cy+32} size={25} center color={quiet}>{sub}</Label>}
  </g>;
}

export function Note({x=422,y,children,size=32,color=ink}: React.PropsWithChildren<{x?:number;y:number;size?:number;color?:string}>) {
  return <Label x={x} y={y} size={size} center bold color={color}>{children}</Label>;
}

type Point = readonly [number,number];
export function Route({points,beat=0,color=blue,delay=0}: {points:readonly Point[];beat?:number;color?:string;delay?:number}) {
  const {amount}=useSketch();
  const u=amount(beat,650,delay);
  if (!u || points.length<2) return null;
  // Travel the whole path at a constant spatial speed even on an elbow.
  const segments = points.flatMap((end,i) => {
    const start = points[i-1];
    return start ? [{start,end,length:Math.hypot(end[0]-start[0],end[1]-start[1])}] : [];
  });
  let distance = segments.reduce((sum,s)=>sum+s.length,0)*u;
  let dot: Point | undefined;
  for (const {start,end,length} of segments) {
    if (distance <= length && length > 0) {
      dot = [mix(start[0],end[0],distance/length), mix(start[1],end[1],distance/length)];
      break;
    }
    distance -= length;
  }
  return <g><Wire points={points} amount={u} color={color}/>
    {u<0.995 && dot && <circle cx={dot[0]} cy={dot[1]} r={8} fill={color}/>}
  </g>;
}

export function Sheet({x,y,w=90,h=105,color=blue,lines=true}: {
  x:number;y:number;w?:number;h?:number;color?:string;lines?:boolean;
}) {
  return <g transform={`translate(${x} ${y})`} fill="#fffefa" stroke={color} strokeWidth={3}>
    <path d={`M0 0 H${w-19} L${w} 19 V${h} H0 Z M${w-19} 0 V19 H${w}`}/>
    {lines && [0.39,0.61,0.8].map((k,i)=><path key={k} d={`M12 ${h*k} h${w*(i===2?.35:.6)}`}/>)}
  </g>;
}

export function Disk({x,y,active=false}: {x:number;y:number;active?:boolean}) {
  return <g transform={`translate(${x} ${y})`} stroke={active?green:blue} strokeWidth={3} fill={active?'#E1F4DC':'#DFEDFF'}>
    <path d="M0 16 V89 C0 110 128 110 128 89 V16"/>
    <ellipse cx={64} cy={16} rx={64} ry={15}/>
    <path d="M0 48 C0 68 128 68 128 48 M0 72 C0 92 128 92 128 72" fill="none"/>
  </g>;
}
