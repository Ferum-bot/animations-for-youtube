import React from 'react';
import {Ink, Label, Reveal, Steps, Paper} from '../../shared/vertical/Sketch';

export function Diagram({time}: {time:number}) {
  if (time < 22900) return <>
    <Paper page="paragraph" time={time} view={[116,168,380]} height={369} credit="Левент Альпёге  ·  20 ноября 2026" marks={[
      [760,1330,232,204,74,12],[2250,3230,328,204,151,12],[3300,3600,133,216.5,39,12],
      [6000,6740,277,216.5,202,12],[6880,8080,133,228.5,259,12],[17100,18200,133,240.5,283,12],
    ]}/>
    <Label y={532} size={43} color={Ink.blue}>{time < 17000 ? 'Ещё в студенческие годы' : 'Последние месяцы'}</Label>
    <Label y={613} size={38}>{time < 17000 ? 'План работы на десятилетия' : 'Совместная работа с Claude'}</Label>
  </>;
  if (time < 33300) return <Steps time={time} rows={[
    [22900,'Упростил задачу','Нашёл удобную постановку'],
    [26500,'Соединил две идеи','Наметил путь к решению'],
    [29400,'Вернулся к оригиналу','Подсказал, где искать аналог'],
  ]}/>;
  return <>
    <Paper page="paragraph" time={time} view={[116,242,380]} credit="Альпёге о работе с Claude  ·  remark.pdf"
      marks={[[33500,34300,288,300,191,12],[34400,35400,133,312,80,12],[35600,36800,216,312,190,12]]}/>
    <Label y={525} size={48}>Левент Альпёге + Claude</Label>
    <Reveal time={time} at={39100}>
      <Label y={607} size={39} color={Ink.blue}>Инструмент в руках специалиста</Label>
    </Reveal>
  </>;
}
