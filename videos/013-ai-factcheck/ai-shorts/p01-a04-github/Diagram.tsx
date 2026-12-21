import React from 'react';
import {arrive} from '@channel/motion-v2';
import {Ink, Label, Reveal} from '../../shared/vertical/Sketch';

const files = [
  [0, 'Открытый репозиторий', 'todo-app/','student-project/','course-homework/'],
  [19400, 'Внутри компании', 'Исходный код','Архитектурные решения','Результаты экспериментов','История инцидентов'],
] as const;

export function Diagram({time}: {time:number}) {
  const internal = time >= 19400;
  const [start, title, ...items] = internal ? files[1] : files[0];
  const beats = internal ? [24900,27400,28600,30000] : [2100,3600,5200];
  return <>
    <path d="M33 123V38H113L138 65H204V157H33Z" stroke={Ink.blue} fill="none" strokeWidth={6}/>
    <Label x={233} y={126} size={38}>{title}</Label>
    {internal && <g stroke={Ink.red} strokeWidth={6} fill="white">
      <path d="M147 121V97a22 22 0 0 1 44 0V121"/><path d="M132 118h74v56h-74Z"/>
    </g>}
    <path d={`M110 176v${arrive(time,start+900,1800)*(internal?310:238)}`} stroke={Ink.line} strokeWidth={4}/>
    {items.map((item,i)=><Reveal key={item} at={beats[i] ?? start} time={time}>
      <path d={`M110 ${249+i*79}h56`} stroke={Ink.line} strokeWidth={4}/>
      <Label x={190} y={262+i*79} size={40}>{item}</Label>
    </Reveal>)}
    <Reveal at={internal?32900:10700} time={time}>
      <Label y={580} size={40} color={Ink.blue}>{internal ? 'Как учиться на опыте,' : 'А где системы, которые годами'}</Label>
      <Label y={637} size={40} color={Ink.blue}>{internal ? 'который никто не публиковал?' : 'строили команды инженеров?'}</Label>
    </Reveal>
  </>;
}
