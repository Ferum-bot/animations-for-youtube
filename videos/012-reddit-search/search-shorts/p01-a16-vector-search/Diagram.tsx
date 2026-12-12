import React from 'react';
import {Beat, blue, green, Label, Node, Note, Panel, Route, useSketch} from '../../shared/vertical/Sketch';

export function Diagram() {
  const {stage,amount}=useSketch();
  const close=amount(4,780);
  return <g>
    <Node x={60} y={36} w={723} h={92} title="Ошибка владения Rust" sub="поисковый запрос" tone="app"/>
    <Beat n={1}><Route beat={1} points={[[422,136],[422,181]]}/>
      <Panel x={63} y={191} w={717} h={271} group/>
      <Label x={88} y={232} size={25} color={blue}>Пространство векторов · условно</Label>
      <path d="M142 409 V267 M142 409 H709" fill="none" stroke="#93A5B6" strokeWidth={2}/>
      {[[199,355],[253,388],[554,365],[620,285],[663,328]].map(([x,y])=><circle key={x} cx={x} cy={y} r={8} fill="#B3C0C9"/>)}
      <Label x={296} y={347} size={24} color={blue}>запрос</Label>
      <circle cx={360} cy={311} r={12} fill={blue}/>
      <g opacity={amount(2)}><Label x={424} y={286} size={25} color={green}>пост</Label><circle cx={399} cy={290} r={13} fill={green}/>
        <path d="M361 311 L399 290" stroke={green} strokeWidth={3} strokeDasharray="5 6"/></g>
      <ellipse cx={380} cy={300} rx={68} ry={41} fill="none" stroke={green} strokeWidth={3} opacity={close}/>
    </Beat>
    <Beat n={3}><Node x={66} y={499} w={714} h={103} title="Как перестать воевать с borrow checker"
      size={29} sub="найденный пост" active={stage>=4}/></Beat>
    <Beat n={5}><Note y={649} color={green} size={27}>Близкий смысл при разных словах</Note></Beat>
  </g>;
}
