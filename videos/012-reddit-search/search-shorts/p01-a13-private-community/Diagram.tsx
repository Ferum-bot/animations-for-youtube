import React from 'react';
import {Beat, blue, green, Node, Note, Route, rust, useSketch} from '../../shared/vertical/Sketch';

export function Diagram() {
  const {stage}=useSketch();
  return <g>
    <Node x={135} y={38} w={575} h={97} title="r/club → приватный" sub="у постов тот же subreddit_id" tone="app"/>
    <Beat n={1}><Route beat={1} points={[[423,143],[423,195]]}/>
      <Node x={170} y={202} w={503} title="Search Service" sub={stage>=2?'список скрытых сообществ':'проверяет subreddit_id'} active={stage===2}/></Beat>
    <Beat n={3}><Route beat={3} points={[[423,294],[423,331],[217,331],[217,377]]}/>
      <Node x={51} y={385} w={329} h={114} title="Гость" sub="r/club исключён" tone="base"/>
      <Note x={213} y={549} size={26} color={rust}>Пост скрыт</Note></Beat>
    <Beat n={4}><Route beat={4} color={green} points={[[424,331],[624,331],[624,377]]}/>
      <Node x={467} y={385} w={326} h={114} title="Участник" sub="проверяем доступ" active/>
      <Beat n={5}><Note x={628} y={549} size={26} color={green}>Пост доступен</Note>
        <Note y={634} size={27} color={blue}>Актуальные права проверяются перед ответом</Note></Beat></Beat>
  </g>;
}
