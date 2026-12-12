import React from 'react';
import {Beat, blue, green, Node, Note, Route, Sheet, useSketch} from '../../shared/vertical/Sketch';

export function Diagram() {
  const {stage,amount}=useSketch();
  const enter=amount(2,760);
  return <g>
    <Node x={49} y={62} w={280} title="Автор" sub="новый пост" tone="app"/>
    <Node x={466} y={62} w={315} title="Post Service" tone="app"/>
    <Route points={[[334,104],[457,104]]}/>
    <Node x={48} y={294} w={293} title="Поиск" sub={stage===3?'пост найден':'поста ещё нет'} active={stage===3}/>
    <Node x={469} y={294} w={312} title={stage>=2&&stage<4?'Новый сегмент':'Буфер'} sub={stage>=2&&stage<4?'виден поиску':'ещё не виден'} active={stage===2}/>
    <Beat n={1}><Route beat={1} points={[[625,150],[625,283]]}/></Beat>
    <Beat n={1} until={3}><Sheet x={563+51*enter} y={173+54*enter} w={47} h={56}/></Beat>
    <Beat n={2} until={4}><Route beat={2} points={[[457,336],[353,336]]} color={green}/></Beat>
    <Beat n={1} until={2}><Note y={493}>Запись подтверждена</Note></Beat>
    <Beat n={2} until={4}><Note y={493} color={green}>Refresh делает пост видимым</Note></Beat>
    <Beat n={4}><Note y={436} size={27} color={blue}>До refresh · только для автора</Note><Route beat={4} points={[[780,106],[809,106],[809,477],[421,477],[421,509]]} color={blue}/>
      <Node x={102} y={520} w={636} h={94} title="В выдачу автора" sub="его посты за последнюю минуту" active/></Beat>
  </g>;
}
