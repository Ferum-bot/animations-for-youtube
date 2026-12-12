import React from 'react';
import {Beat, blue, green, Label, Node, Note, Panel, Route, Sheet, useSketch} from '../../shared/vertical/Sketch';

export function Diagram() {
  const {stage,amount}=useSketch();
  return <g>
    <Panel x={42} y={36} w={758} h={158+402*amount(2,700)} group/>
    <Beat until={2}><Sheet x={78} y={112} w={41} h={55}/>
      <Label x={143} y={153} size={28}>Часть постов индекса</Label></Beat>
    <Label x={72} y={90} bold size={32}>{stage>=1?'Шард 5 · узел 6':'Копия шарда'}</Label>
    {['A','B'].map((s,i)=>{
      const x=77+i*352;
      return <g key={s} opacity={amount(2,450,150*i)}>
        <Node x={x} y={140} w={326} h={100} title={'Сегмент '+s} sub={stage>=3?'свой словарь':'индекс Lucene'} active={stage===2||stage===3}/>
        <Beat n={4}><Note x={x+163} y={297} size={26} color={blue}>{i===0?'ID 0 · ID 1':'ID 0 · ID 1 · ID 2'}</Note></Beat>
        <Beat n={5}><Note x={x+163} y={350} size={26} color={green}>{i===0?'rust → 1':'rust → 0, 2'}</Note></Beat>
        <Route beat={6} points={[[x+163,365],[x+163,405],[422,405],[422,441]]} color={green}/>
      </g>;
    })}
    <Beat n={6}><Node x={139} y={448} w={569} h={104} title="Объединённый сегмент" size={29}
      sub={stage>=7?'A:1 → 0     B:0 → 1     B:2 → 2':'берём живые документы A и B'} active/></Beat>
    <Beat n={7}><Note y={587} size={23}>В примере A:0 и B:1 были удалены</Note><Note y={651} size={29} color={green}>Внутренний номер документа меняется</Note></Beat>
  </g>;
}
