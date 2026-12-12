import React from 'react';
import {Beat, blue, green, Node, Note, Route, useSketch} from '../../shared/vertical/Sketch';

export function Diagram() {
  const {stage}=useSketch();
  return <g>
    <Node x={70} y={40} w={707} title="rust · sort=new · размер страницы 25" size={30} tone="app"/>
    {['2026 Q4','2026 Q3','2026 Q2'].map((q,i)=><g key={q}>
      <Node x={49+i*255} y={221} w={232} h={103} title={q}
        sub={i===0 ? (stage>=4?'10 постов':stage>=2?'25 постов':'самый свежий') :
          i===1&&stage>=5?'ещё 15':'архив'} active={i===0?stage>=1&&stage<5:i===1&&stage>=5} tone={i===0?'engine':'base'}/>
    </g>)}
    <Route beat={1} points={[[420,131],[420,164],[167,164],[167,211]]}/>
    <Beat n={2} until={4}><Node x={154} y={414} w={536} title="25 из 25" active/></Beat>
    <Beat n={3} until={4}><Note y={573} color={green}>Остальные кварталы можно пропустить</Note></Beat>
    <Beat n={4}><Route beat={5} points={[[168,335],[168,384],[426,384],[426,336]]} color={green}/>
      <Node x={154} y={424} w={536} title={stage>=5?'10 + 15 = 25':'10 из 25'} active={stage>=5}/>
      <Note y={584} color={blue}>Добираем из предыдущего квартала</Note></Beat>
  </g>;
}
