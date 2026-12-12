import React from 'react';
import {Beat, blue, green, Node, Note, quiet, Route, rust, useSketch} from '../../shared/vertical/Sketch';

export function Diagram() {
  const {stage,amount}=useSketch();
  const partition=amount(4,820);
  return <g>
    <Node x={45} y={51} w={283} title="Один запрос" tone="app"/>
    <Route points={[[331,94],[414,94],[414,153]]}/>
    <Note y={204} size={29}>100 шардов</Note>
    {Array.from({length:100},(_,i)=>{
      const col=i%10,row=Math.floor(i/10),late=i===78;
      const split=(Math.floor(col/5)*43-22)*partition;
      const waiting=stage>=1 && late;
      return <rect key={i} x={149+col*55+split} y={229+row*21} width={44} height={14} rx={4}
        fill={waiting ? rust : stage>=4 && col<5 ? '#D8DEDF' : stage>=1 ? green : blue}
        opacity={0.45+0.55*amount(0,480,i*7)}/>;
    })}
    <Beat n={1} until={3}><Note y={495} size={31} color={rust}>1% на шард · достаточно одного опоздавшего</Note></Beat>
    <Beat n={2} until={3}><Node x={113} y={530} w={619} h={97} title="1 − 0,99¹⁰⁰ ≈ 63%" sub="при независимых задержках" active/></Beat>
    <Beat n={3}><Note y={495} color={quiet}>Меньше шардов на запрос</Note></Beat>
    <Beat n={4}><Node x={114} y={532} w={280} title="Архив" tone="base"/>
      <Node x={447} y={532} w={286} title="Свежие посты" active/></Beat>
  </g>;
}
