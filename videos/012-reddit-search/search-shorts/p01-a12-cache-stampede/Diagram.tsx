import React from 'react';
import {Beat, blue, green, Node, Note, Route, rust, useSketch} from '../../shared/vertical/Sketch';

export function Diagram() {
  const {stage,amount}=useSketch();
  return <g>
    <Node x={43} y={54} w={354} title="Taylor Swift" tone="app"/>
    <Node x={451} y={54} w={350} title="taylor   swift" tone="app"/>
    <Beat n={1}><Route beat={1} points={[[218,147],[218,176],[422,176],[422,207]]}/>
      <Route beat={1} points={[[624,147],[624,176],[422,176]]}/>
      <Node x={172} y={215} w={501} title="Кеш · taylor swift" sub={stage>=3?'ключ истёк':'один общий ключ'} active={stage===2}/></Beat>
    <Beat n={2} until={3}><Note y={433} color={green}>Второй читатель получает готовую страницу</Note></Beat>
    <Beat n={3}>
      {Array.from({length:9},(_,i)=>{
        const x=93+i*82;
        return <g key={i}><circle cx={x} cy={387} r={12} fill={stage>=5?blue:rust}/>
          <g opacity={1-amount(5)}><Route beat={4} delay={35*i} color={rust} points={[[x,407],[x,485],[422,485],[422,537]]}/></g>
          <g opacity={amount(5)}><Route beat={5} color={green} points={[[x,404],[x,432],[422,432]]}/></g>
        </g>;
      })}
      <Beat n={5}><Node x={249} y={444} w={347} h={67} title="singleflight" active size={29}/>
        <Route beat={6} points={[[421,515],[421,540]]} color={green}/></Beat>
      <Node x={182} y={549} w={480} title={stage>=6?'1 запрос в OpenSearch':'OpenSearch'} active={stage>=6}/>
    </Beat>
  </g>;
}
