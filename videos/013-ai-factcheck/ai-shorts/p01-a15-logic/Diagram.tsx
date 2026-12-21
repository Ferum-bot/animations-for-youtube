import React from 'react';
import {arrive, mix} from '@channel/motion-v2';
import {Ink, Label, Reveal} from '../../shared/vertical/Sketch';

export function Diagram({time}: {time:number}) {
  const change = arrive(time,10400,850);
  return <>
    <Label y={88} size={49}><tspan fill={Ink.red}>А</tspan>   Число делится на 4</Label>
    <Reveal time={time} at={4640}>
      <Label y={186} size={49}><tspan fill={Ink.blue}>Б</tspan>   Число делится на 2</Label>
    </Reveal>
    <path d="M25 242H808" stroke={Ink.line} strokeWidth={3}/>
    {time < 14800 ? <>
      <Label y={325} size={39}>Пример с числом 6</Label>
      {[0,1,2,3,4,5].map(i=>{
        const pairX=74+i*99+Math.floor(i/2)*93;
        const fourX=74+i*99+(i>=4 ? 186 : 0);
        return <circle key={i} cx={mix(pairX,fourX,change)} cy={427} r={34}
          fill={i>=4 && change>0.5 ? Ink.red : Ink.blue}/>;
      })}
      <Reveal time={time} at={7500}>
        <Label y={562} size={52} color={change > 0.5 ? Ink.red : Ink.green}>
          {change>0.5 ? '6 = 4 × 1 + 2' : '6 = 2 × 3'}
        </Label>
        <Label y={632} size={42}>{change > 0.5 ? 'Из Б не следует А' : 'Утверждение Б верно'}</Label>
      </Reveal>
    </> : <>
      <Label y={319} size={42}>Две разные проверки</Label>
      <Reveal time={time} at={18500}><Label y={454} size={41} color={Ink.green}>1. Доказательство Б верно?</Label></Reveal>
      <Reveal time={time} at={21600}><Label y={574} size={41} color={Ink.red}>2. Совпадает ли Б с задачей А?</Label></Reveal>
    </>}
  </>;
}
