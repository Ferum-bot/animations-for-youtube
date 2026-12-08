import React from 'react';
import {mix} from '@channel/motion-v2';
import {blue, Boundary, Box, draw, green, Label, Panel, phase, quiet, Reveal, Wire} from './Drawing';

export type ShotProps = {t: number};

export function ReturnToService({t}: ShotProps) {
  const close=draw(t,1550,1280);
  const x=mix(310,665,close), y=mix(38,161,close);
  const w=mix(786,316,close), h=mix(335,122,close);
  const serviceX=mix(34,98,close), serviceY=mix(150,169,close);
  const serviceW=mix(188,280,close), serviceH=mix(86,106,close);
  const wireY=serviceY+serviceH/2;
  return <g>
    <g opacity={1-close}>
      <Boundary x={12} y={38} w={232} h={335} title="Наш код" tone="app"/>
      <Boundary x={310} y={38} w={786} h={335} title="OpenSearch"/>
      <Box x={345} y={150} w={175} h={86} title="HTTP API" lines={['JSON']}/>
      <Box x={568} y={150} w={184} h={86} title="Координатор" lines={['маршрут запроса']}/>
      <Boundary x={802} y={92} w={264} h={238} title="Копия шарда"/>
      <Box x={826} y={149} w={216} h={80} title="Lucene" lines={['локальный поиск']}/>
      <Box x={846} y={263} w={176} h={42} title="Сегменты" size={17} tone="base"/>
      <Wire points={[[565,193],[521,193]]} amount={draw(t,700)}/>
      <Wire points={[[823,193],[753,193]]} amount={draw(t,300)}/>
      <Wire points={[[934,260],[934,231]]} amount={draw(t,0)}/>
    </g>
    <g opacity={close}>
      <Panel {...{x,y,w,h}}/>
      <Label x={x+w/2} y={y+h/2+10} size={31} bold center>OpenSearch</Label>
    </g>
    <Wire points={[[mix(342,x-3,close),wireY],[serviceX+serviceW+2,wireY]]} amount={draw(t,1100)} color={green}/>
    <Box x={serviceX} y={serviceY} w={serviceW} h={serviceH} title="Search Service" lines={['страница результатов']} tone="app"/>
  </g>;
}

export function Requests({t}: ShotProps) {
  const k=phase(t,7900,15400,17700,21800);
  return <g>
    <Boundary x={8} y={12} w={541} h={420} title="Клиент → HTTP API" tone="app"/>
    <Panel x={26} y={59} w={505} h={66+114*draw(t,5000,850)} tone="app" active={k===0}/>
    <Label x={43} y={91} size={20} mono bold>PUT posts/_doc/t3_abc</Label>
    <Reveal t={t} at={5350}>{['{','  "title": "Rust borrow checker explained",','  "subreddit_id": "t5_2s7lj", "score": 1520,','  "created_at": "2026-11-05T10:00:00Z"','}'].map((s,i)=><Label key={i} x={47} y={117+i*23} size={15.5} mono>{s}</Label>)}</Reveal>
    <Reveal t={t} at={8000}><Panel x={26} y={259} w={505} h={150} tone="app" active={k===1}/>
    <Label x={43} y={292} size={20} mono bold>GET posts/_search</Label>
    {['{ "query": { "match": {','    "title": "borrow checkers" } },','  "size": 25 }'].map((s,i)=><Label key={i} x={47} y={324+i*25} size={16} mono>{s}</Label>)}</Reveal>
    <Wire points={[[549,333],[581,333],[581,217],[613,217]]} amount={draw(t,9700)}/>
    <Reveal t={t} at={10200}><Boundary x={617} y={56} w={492} h={330} title="OpenSearch · hits.hits[0]"/></Reveal>
    {[
      ['_id','t3_abc'],['_score','2.71'],['_source','Исходный JSON поста'],
    ].map(([field,value],i)=><Reveal key={field} t={t} at={[11100,17700,21800][i] ?? 0}>
      <Panel x={639} y={106+i*83} w={447} h={68} active={k===i+2}/>
      <Label x={658} y={148+i*83} size={21} mono bold>{field}</Label>
      <Label x={817} y={148+i*83} size={18}>{value}</Label>
    </Reveal>)}
  </g>;
}

export function Analyzer({t}: ShotProps) {
  return <g>
    <Box x={21} y={78} w={327} h={98} title="Текст поста" lines={['Rust borrow checker explained']} tone="app"/>
    <Box x={21} y={261} w={327} h={98} title="Текст запроса" lines={['borrow checkers']} tone="app"/>
    <Wire points={[[350,127],[395,127],[395,189],[447,189]]}/>
    <Wire points={[[350,310],[395,310],[395,244],[447,244]]}/>
    <Box x={450} y={146} w={237} h={142} title="Анализатор" lines={['одни правила','для обеих строк']}/>
    <Wire points={[[689,217],[755,217]]} color={green} amount={draw(t,1600)}/>
    <g opacity={draw(t,1600)}><Box x={758} y={144} w={335} h={149} title="borrow · checker" lines={['совпавшие термы']} active/></g>
  </g>;
}
