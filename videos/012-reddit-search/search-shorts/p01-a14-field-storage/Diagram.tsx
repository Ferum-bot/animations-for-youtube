import React from 'react';
import {Beat, blue, Label, Node, Note, Panel, Route, useSketch} from '../../shared/vertical/Sketch';

const fields = [
  {name:'title',value:'Rust borrow checker',target:'Слова → ID поста',detail:'позиции для поиска фраз',beat:2},
  {name:'subreddit_id',value:'t5_rust',target:'Целый ключ',detail:'точный фильтр',beat:3},
  {name:'score',value:'1520',target:'Число',detail:'диапазоны и сортировка',beat:5},
];

export function Diagram() {
  const {stage}=useSketch();
  return <g>
    <Note y={47} size={30} color={blue}>Один JSON · t3_abc</Note>
    <Panel x={42} y={81} w={355} h={400} tone="app" group/>
    {fields.map((f,i)=>{
      const y=114+i*122;
      return <g key={f.name}>
        {stage>=(i===0?1:f.beat) && (i===0?stage<3:i===1?stage<5:stage<6) && <Panel x={54} y={y-10} w={328} h={97} active/>}
        <Label x={68} y={y+29} mono bold size={31}>{f.name}</Label>
        <Label x={68} y={y+72} size={26} color={blue}>{f.value}</Label>
        <Route beat={f.beat} points={[[406,y+44],[463,y+44]]}/>
        <Beat n={f.beat}><Node x={471} y={y-4} w={333} h={98} title={f.target} sub={i===1 && stage>=4 ? 'фильтр + колонка' : f.detail}
          active={stage>=f.beat && stage<(fields[i+1]?.beat ?? 6)} size={27}/></Beat>
      </g>;
    })}
    <Beat n={6}><Node x={90} y={525} w={665} h={103} title="_source" sub="исходный JSON для ответа" active/></Beat>
  </g>;
}
