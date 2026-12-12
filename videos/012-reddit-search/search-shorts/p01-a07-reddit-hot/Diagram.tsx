import React from 'react';
import {Beat, blue, green, Node, Note, Panel, Label, Route, useSketch} from '../../shared/vertical/Sketch';

export function Diagram() {
  const {stage,amount}=useSketch();
  const swap=amount(6,940);
  const oldOpacity=1-Math.sin(swap*Math.PI)**4;
  return <g>
    <Note y={39} size={26} color={blue}>Историческая формула Reddit Hot</Note>
    <g opacity={oldOpacity}><Node x={78} y={72+swap*112} w={684} h={86} title="Старый пост · 50 000 голосов" tone="base" size={29}/></g>
    <Beat n={1}><Node x={78} y={184-swap*112} w={684} h={86} title="Новый пост · 5 000 голосов"
      sub={stage>=5?'вышел на 13 часов позже':undefined} tone="app" size={29} active={stage>=6}/></Beat>
    <Beat n={2}><Note y={347} size={31}>Вклад голосов · log₁₀(score)</Note>
      {['10','100','1 000'].map((s,i)=><g key={s} opacity={i===0?1:amount(i+2)}>
        <Panel x={70+i*243} y={400} w={207} h={82} active={stage===i+2}/>
        <Label x={174+i*243} y={451} size={32} center mono bold>{s}</Label>
        {i<2 && <Route beat={i+3} points={[[282+i*243,441],[307+i*243,441]]}/>}
      </g>)}
    </Beat>
    <Beat n={3} until={5}><Note y={565} color={green}>×10 голосов даёт +1 к Hot</Note></Beat>
    <Beat n={5}><Note y={565} color={green}>12,5 часа позднее дают тот же +1</Note>
      <Note y={618} size={25}>Для постов с положительным счётом</Note></Beat>
  </g>;
}
