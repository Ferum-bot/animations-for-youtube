import React from 'react';
import {arrive} from '@channel/motion-v2';
import {Ink, Label} from '../../shared/vertical/Sketch';

const speakers = [
  [0,'1821','Давид Рикардо','Глава «О машинах»'],
  [6100,'1863','Сэмюэл Батлер','«Дарвин среди машин»'],
  [11233,'1930','Джон Мейнард Кейнс','«Экономические возможности наших внуков»'],
  [16400,'1949','Норберт Винер','Письмо Уолтеру Рейтеру об автоматизации'],
  [21200,'около 1951','Алан Тьюринг','«Разумные машины. Еретическая теория»'],
  [25867,'1962','Джон Кеннеди','Пресс-конференция 14 февраля'],
  [33400,'1993','Вернор Виндж','«Грядущая технологическая сингулярность»'],
] as const;

export function Diagram({time}: {time:number}) {
  const [at,year,name,work] = speakers.filter(([start]) => time >= start).at(-1) ?? speakers[0];
  return <>
    <path d="M67 98H778" stroke={Ink.line} strokeWidth={5}/>
    {speakers.map(([start],i)=>
      <circle key={start} cx={67+i*118.5} cy={98} r={start===at ? 21 : 12}
        fill={start<=at ? Ink.blue : Ink.line}/>)}
    <g opacity={at===0 ? 1 : arrive(time,at,300)}>
      <Label center y={288} size={102} color={Ink.blue}>{year}</Label>
      <Label center y={406} size={60}>{name}</Label>
      <Label center y={499} size={32} color={Ink.quiet}>{work}</Label>
      {year==='1993' && <Label center y={603} size={28}>Фото · David Orban / CC BY 2.0</Label>}
    </g>
  </>;
}
