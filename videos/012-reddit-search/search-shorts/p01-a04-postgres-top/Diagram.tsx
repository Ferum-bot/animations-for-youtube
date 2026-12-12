import React from 'react';
import {Beat, blue, green, Node, Note, Route, useSketch} from '../../shared/vertical/Sketch';

export function Diagram() {
  const {stage,amount}=useSketch();
  return <g>
    <Node x={45} y={43} w={245} title="rust" tone="app"/>
    <Route points={[[300,84],[442,84]]}/>
    <Node x={451} y={43} w={348} title="GIN" sub="список совпадений" active={stage===1||stage===2}/>
    <Beat n={1}>
      {Array.from({length:30},(_,i)=><rect key={i} x={67+(i%15)*48} y={199+Math.floor(i/15)*49}
        width={36} height={31} rx={3} fill={stage>=4 && i<3?green:blue} opacity={0.22+amount(1,370,i*24)*0.63}/>)}
      <Note y={344}>2 000 000 строк</Note>
    </Beat>
    <Beat n={2} until={3}><Note y={447}>У GIN есть номера строк</Note><Note y={501} size={28}>Оценку каждой ещё нужно вычислить</Note></Beat>
    <Beat n={3}><Node x={58} y={395} w={338} h={110} title="ts_rank" sub="для каждой строки" active={stage===3}/>
      <Route beat={4} points={[[405,450],[482,450]]}/>
    </Beat>
    <Beat n={4}><Node x={491} y={395} w={304} h={110} title="Топ-25" sub="попадут в выдачу" active/></Beat>
    <Beat n={5}><Note y={600} color={blue}>1 999 975 останутся за кадром</Note></Beat>
  </g>;
}
