import React from 'react';
import {Beat, blue, green, Label, Node, Note, Panel, Route, Sheet, useSketch} from '../../shared/vertical/Sketch';

const dictionary = [['cache','8, 41'],['rust','7, 42, 91'],['swift','14, 33']] as const;

export function Diagram() {
  const {stage,amount}=useSketch();
  return <g>
    {[0,1,2,3].map(i=><Sheet key={i} x={69+i*91} y={61} w={67} h={87}/>)}
    <Node x={491} y={56} w={290} title="Найти rust" tone="app"/>
    <Beat n={1}><Panel x={58} y={201} w={726} h={326} group/>
      <Note y={246} size={27} color={blue}>Словарь</Note>
      {dictionary.map(([word,ids],i)=><g key={word} transform={`translate(0 ${i*78})`}>
        <Node x={83} y={274} w={209} h={61} title={word} size={27} active={i===1&&stage>=3}/>
        <g opacity={amount(2,440,i*100)}><Route beat={2} points={[[301,304],[435,304]]}/>
          {i===1 && <g opacity={amount(4)}><path d="M455 326 H675" stroke={green} strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1-amount(4,720)}/></g>}
          <Label x={460} y={315} mono size={31} bold color={i===1?green:blue}>{ids}</Label></g>
      </g>)}</Beat>
    <Beat n={3} until={5}><Note y={611} color={green}>rust → документы 7, 42 и 91</Note></Beat>
    <Beat n={5}><Note y={611} color={green}>Читаем список совпадений</Note>
      <Note y={657} size={27}>Работа зависит от его длины</Note></Beat>
  </g>;
}
