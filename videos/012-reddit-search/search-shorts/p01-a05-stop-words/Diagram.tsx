import React from 'react';
import {Beat, blue, green, ink, Label, Node, Note, rust, useSketch} from '../../shared/vertical/Sketch';

function Phrase({words, x, y, disappear}: {words:readonly string[];x:number;y:number;disappear:(i:number)=>number}) {
  let left=x;
  return <g>{words.map((word,i)=>{
    const w=word.length*21+32,position=left;left+=w+9;
    const gone=disappear(i);
    return <g key={i} transform={`translate(${position} ${y})`}>
      <rect width={w} height={66} rx={7} fill={gone>0?'#FCE6DF':'#DFEDFF'} stroke={gone>0?rust:blue} strokeWidth={2}/>
      <Label x={w/2} y={44} size={30} bold center color={gone>0?rust:ink}>{word}</Label>
      <path d={`M5 38 L${5+(w-10)*gone} 28`} opacity={gone} stroke={rust} strokeWidth={4}/>
    </g>;
  })}</g>;
}

export function Diagram() {
  const {amount}=useSketch();
  return <g>
    <Beat until={2}><Node x={57} y={88} w={307} title="Обычный поиск" sub="основы слов" tone="app"/>
      <Beat n={1}><Node x={441} y={88} w={342} title="Фраза в кавычках" sub="слова как написаны" active/></Beat></Beat>
    <Beat n={2}><Note y={123} color={rust}>Что исчезает при удалении стоп-слов?</Note></Beat>
    <Phrase x={74} y={230} words={['The','Who']} disappear={i=>i===0?amount(3):0}/>
    <Beat n={3}><Node x={543} y={222} w={207} title="Who" tone="base"/></Beat>
    <Beat n={4}><Phrase x={68} y={373} words={['to','be','or','not','to','be']} disappear={i=>amount(4,470,140+i*115)}/>
      <Note y={517} color={rust}>В запросе осталось 0 слов</Note>
      <Note y={601} color={green} size={28}>В поле для точных фраз сохраняем слова</Note></Beat>
  </g>;
}
