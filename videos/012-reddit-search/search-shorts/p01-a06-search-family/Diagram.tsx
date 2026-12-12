import React from 'react';
import {Beat, blue, green, Node, Note, Panel, Route, useSketch} from '../../shared/vertical/Sketch';

export function Diagram() {
  const {stage}=useSketch();
  return <g>
    <Node x={59} y={56} w={333} title="Elasticsearch" sub="2010" tone="app"/>
    <Route beat={1} points={[[400,96],[465,96]]}/>
    <Beat n={1}><Node x={473} y={56} w={310} title="OpenSearch" sub="форк · 2021" tone="app" active={stage===1}/></Beat>
    <Beat n={2}><Panel x={77} y={212} w={686} h={343} group/>
      <Note y={263} size={28}>Копия шарда</Note>
      <Node x={180} y={316} w={478} h={110} title="Apache Lucene" sub="локальный поиск" active={stage>=2&&stage<=4}/>
    </Beat>
    <Beat n={3}><Note y={493} size={28} color={green}>Слова → индекс → релевантность</Note></Beat>
    <Beat n={5}><Route beat={5} points={[[235,145],[235,193],[425,193],[425,210]]}/>
      <Route beat={5} points={[[628,145],[628,193],[425,193]]}/></Beat>
    <Beat n={6}><Note y={625} size={31} color={blue}>Кластер распределяет поиск между узлами</Note></Beat>
  </g>;
}
