import React from 'react';
import {arrive} from '@channel/motion-v2';
import {pages} from '../../shared/scaling/pages';
import {Ink, Label, Reveal, Underline, Paper} from '../../shared/vertical/Sketch';

const entropy = [
  ['26 равновероятных букв',4.7,'4,70'],
  ['Контекст до 8 букв',2.3,'≈ 2,3'],
  ['Контекст до 100 букв',1,'≈ 1'],
] as const;

export function Diagram({time}: {time:number}) {
  if (time < 6100) return <>
    <Paper page={pages.sh} time={time} view={[45,49,288]} credit="Bell System Technical Journal  ·  1951"
      marks={[[1630,2500,147,92,87,12]]}/>
    <Label y={545} size={49}>Эксперимент Шеннона</Label>
  </>;
  if (time < 13200) return <>
    <Label y={113} size={39} color={Ink.quiet}>Попробуй сам</Label>
    <Label y={294} size={76}>GOOD MORNIN<tspan fill={Ink.blue}>{time < 10800 ? '_' : 'G'}</tspan></Label>
    <Underline time={time} at={10500} y={334} x={565} width={61}/>
    <Reveal time={time} at={10800}><Label y={494} size={43}>Знакомая задача?</Label></Reveal>
  </>;
  if (time < 19900) return <>
    <Paper page={pages.guess} time={time} view={[15,79,350]} credit="Шеннон  ·  пример (9), стр. 56"
      marks={[[15000,15800,49,119,22,10],[16000,16500,80,119,15,10],[17600,18400,43,180,303,11]]}/>
    <Reveal time={time} at={15700}>
      <Label y={529} size={66} color={Ink.blue}>79 из 102</Label>
      <Label y={611} size={41}>Угадано с первой попытки</Label>
    </Reveal>
  </>;
  return <>
    <Label y={61} size={38}>Неопределённость · бит на букву</Label>
    {entropy.map(([row,value,amount],i)=><g key={row} transform={`translate(23 ${170+139*i})`}>
      <Label x={0} y={0} size={36}>{row}</Label>
      <Label x={672} y={0} size={37}>{amount}</Label>
      <rect y={27} width={780} height={22} fill={Ink.line} opacity={0.45}/>
      <rect y={27} width={780*value/4.7*arrive(time,20100+i*1430,850)} height={22}
        fill={i === 2 && time > 35600 ? Ink.red : Ink.blue}/>
    </g>)}
    <Label y={612} size={32} color={Ink.quiet}>Оценки Шеннона  ·  с. 50, 54</Label>
  </>;
}
