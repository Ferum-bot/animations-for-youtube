import React from 'react';
import {Beat, blue, Disk, green, Node, Note, Sheet, useSketch} from '../../shared/vertical/Sketch';

export function Diagram() {
  const {amount}=useSketch();
  return <g>
    {[0,1,2].map(i=><Sheet key={i} x={78+i*17} y={78-i*14} w={110} h={130}/>)}
    <Note x={441} y={119}>2,5 млрд постов</Note>
    <Beat n={1}><Node x={239} y={170} w={436} title="≈ 1,5 ТБ текста" active/></Beat>
    <Beat n={2}><Note y={326} color={blue}>2 500 000 000 × 600 байт</Note></Beat>
    <Beat n={3} until={4}><Note y={422} size={28}>600 байт — допущение для среднего поста</Note></Beat>
    <Beat n={4}>{[0,1,2].map((i)=><g key={i} opacity={amount(4,420,130*i)}><Disk x={131+i*208} y={363} active/></g>)}</Beat>
    <Beat n={5}><Note y={539} color={green}>≈ 10 ТБ дисков по оценке выпуска</Note>
      <Note y={584} size={26}>Индекс, три копии и свободное место</Note></Beat>
    <Beat n={6}><Note y={645} size={26} color={blue}>По объёму достаточно нескольких машин</Note></Beat>
  </g>;
}
