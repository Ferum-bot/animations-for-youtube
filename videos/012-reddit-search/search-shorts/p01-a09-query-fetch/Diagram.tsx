import React from 'react';
import {Beat, blue, green, Node, Note, Route, Sheet, useSketch} from '../../shared/vertical/Sketch';

export function Diagram() {
  const {stage,amount}=useSketch();
  return <g>
    <Node x={244} y={29} w={355} title="Координатор" tone="app" active={stage===4}/>
    {Array.from({length:8},(_,i)=>{
      const x=42+i*96;
      const xShard=x+40;
      const back=amount(3,1100,i*90);
      const fetch=amount(5,1000,i*45);
      return <g key={i} opacity={amount(1,370,i*45)}>
        <Route beat={1} delay={i*45} points={[[422,121],[422,152],[x+40,152],[x+40,214]]}/>
        {back>0 && back<1 && <circle cx={xShard+(422-xShard)*back} cy={212-92*back} r={8} fill={green}/>}
        {i%3===0 && fetch>0 && fetch<1 && <Sheet x={xShard+(422-xShard)*fetch-14} y={207-86*fetch} w={28} h={37} color={green}/>}
        <Node x={x} y={222} w={80} h={71} title={'S'+i} size={25} active={stage===2}/>
        <g opacity={amount(2,450,i*50)}><Note x={x+40} y={346} size={25}>25</Note></g>
      </g>;
    })}
    <Beat n={3}><Note y={419} size={30} color={blue}>От каждого — только ID и оценка</Note></Beat>
    <Beat n={4}><Node x={110} y={466} w={624} title="8 × 25 = 200 → лучшие 25" active/></Beat>
    <Beat n={5}><Note y={631} color={green}>Fetch · тексты только этих 25 постов</Note></Beat>
  </g>;
}
