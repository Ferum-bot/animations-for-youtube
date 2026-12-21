import React from 'react';
import {arrive} from '@channel/motion-v2';
import {Ink, Label, Reveal, Steps} from '../../shared/vertical/Sketch';

export function Diagram({time}: {time:number}) {
  if (time >= 11000) return <>
    <Steps time={time} gap={148} y={52} rows={[
      [11000,'Ошибка в предположении','Основа вычисления'],
      [15600,'Недостоверные данные','Входные значения'],
      [17500,'Неверная модель','Расчёт на компьютере'],
    ]}/>
    <Reveal time={time} at={20500}>
      <Label y={540} size={49} color={Ink.red}>Откуда уверенность?</Label>
      <Reveal time={time} at={28100}><Label y={618} size={40}>«Это же компьютер посчитал!»</Label></Reveal>
    </Reveal>
  </>;
  const draw = arrive(time,2800,920);
  return <>
    <Label y={89} size={35} color={Ink.quiet}>Ваш запрос</Label>
    <Label y={162} size={45}>«Объясни, почему я прав»</Label>
    <path d="M56 202V325M31 298L56 325L81 298" fill="none" stroke={Ink.blue}
      strokeWidth={7} pathLength={1} strokeDasharray={1} strokeDashoffset={1-draw}/>
    <Reveal time={time} at={3370}>
      <Label x={112} y={284} size={36} color={Ink.blue}>Ответ модели</Label>
      <Label y={414} size={46}>«Вы правы. Вот доводы…»</Label>
      {[0,1,2].map(i=><path key={i} d={`M30 ${465+i*29}h${(580-i*88)*arrive(time,4070+i*440,470)}`}
        stroke={Ink.line} strokeWidth={10}/>)}
    </Reveal>
    <Reveal time={time} at={7650}>
      <Label y={631} color={Ink.red}>Кто проверил исходную мысль?</Label>
    </Reveal>
  </>;
}
