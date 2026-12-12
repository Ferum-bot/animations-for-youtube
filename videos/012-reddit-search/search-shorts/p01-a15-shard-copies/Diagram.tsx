import React from 'react';
import {Beat, green, Node, Note, Route, useSketch} from '../../shared/vertical/Sketch';

export function Diagram() {
  const {amount,stage}=useSketch();
  return <g>
    <Node x={71} y={35} w={696} title="Индекс posts" tone="app"/>
    <Note x={115} y={239} size={23}>Primary</Note>
    <Beat n={2}><Note x={115} y={340} size={24}>Replica</Note></Beat>
    {Array.from({length:8},(_,i)=>{
      const x=198+i*74;
      const visible=i===5?1:amount(3,550,i*35);
      return <g key={i} opacity={visible}>
        <Node x={x} y={189} w={61} h={76} title={String(i)} size={28} active={i===5&&stage>=5}/>
        <Beat n={2}><Route beat={2} points={[[x+30,270],[x+30,293]]}/>
          <Node x={x} y={299} w={61} h={76} title={String(i)} size={28} active={i===5&&stage>=5}/></Beat>
      </g>;
    })}
    <Beat n={1} until={3}><Note y={482} size={30}>Один шард хранит часть документов</Note></Beat>
    <Beat n={4}><Note y={454}>8 × 2 = 16 копий шардов</Note></Beat>
    <Beat n={5}><Node x={88} y={496} w={666} h={94} title={stage>=6?'hash(ID) % 8 = 5':'Пост попадает в один шард'} active/></Beat>
    <Beat n={6}><Note y={645} color={green}>У этого поста две копии</Note></Beat>
  </g>;
}
