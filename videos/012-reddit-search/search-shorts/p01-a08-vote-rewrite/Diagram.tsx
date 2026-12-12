import React from 'react';
import {Beat, blue, green, Node, Note, Route, Sheet, rust, useSketch} from '../../shared/vertical/Sketch';

export function Diagram() {
  const {stage,amount}=useSketch();
  return <g>
    <Note y={49} color={blue}>Один голос за пост t3_abc</Note>
    <Sheet x={116} y={115} w={197} h={147} lines={false}/>
    <Note x={213} y={184}>score</Note><Note x={213} y={232}>150</Note>
    <path d="M127 252 L296 133" pathLength={1} stroke={rust} strokeWidth={5}
      strokeDasharray={1} strokeDashoffset={1-amount(1)} opacity={amount(1)}/>
    <Beat n={2}><Route beat={2} points={[[324,190],[484,190]]}/>
      <Sheet x={510} y={115} w={198} h={147} lines={false} color={green}/>
      <Note x={606} y={184}>score</Note><Note x={606} y={232} color={green}>151</Note></Beat>
    <Beat n={3} until={4}><Note y={380}>Новая версия целиком</Note><Note y={432} size={27}>Сегмент на диске неизменяем</Note></Beat>
    <Beat n={4}><Node x={61} y={348} w={319} h={104} title="Агрегатор" sub="окно 30 секунд" active={stage===4}/>
      <Route beat={5} points={[[389,399],[484,399]]} color={green}/>
      <Node x={493} y={348} w={288} h={104} title={stage<5?'Индекс':'+500'} sub="одно обновление" active={stage>=5}/>
      <Note y={562} size={31}>500 голосов за один и тот же пост</Note></Beat>
  </g>;
}
