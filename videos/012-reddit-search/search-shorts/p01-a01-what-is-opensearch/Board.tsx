import React from 'react';
import {staticFile} from 'remotion';
import {mix, presence, type BoardProps} from '@channel/motion-v2';
import {blue, draw, green, ink, Label, Panel, quiet, Reveal, Wire} from '../../shared/engine/Drawing';

const postId = 't3_abc';
const title = 'Rust borrow checker explained';
const query = 'borrow checkers';

function Focus({time, start, end, x, y, children}: React.PropsWithChildren<{
  time: number; start: number; end: number; x: number; y: number;
}>) {
  const weight = presence(time, start, end, 250);
  const breath = (1 - Math.cos(2 * Math.PI * Math.max(0, time - start) / 1700)) / 2;
  const scale = 1 + weight * (0.008 + 0.016 * breath);
  return <g transform={`translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})`}
    style={{filter: weight > 0 ? `drop-shadow(0 ${weight * (2 + 3 * breath)}px 2px rgb(34 85 51 / 15%))` : undefined}}>
    {children}
  </g>;
}

function Disk({active}: {active: boolean}) {
  const stroke = active ? green : quiet;
  return <g stroke={stroke} strokeWidth={3} fill={active ? '#E1F4DC' : '#F1F4F6'}>
    <path d="M0 13 V67 C0 84 100 84 100 67 V13"/>
    <ellipse cx={50} cy={13} rx={50} ry={13}/>
    <path d="M0 41 C0 58 100 58 100 41" fill="none"/>
  </g>;
}

function Overview({t}: {t: number}) {
  const open = draw(t, 3170, 900);
  const cluster = {x: mix(498, 44, open), y: mix(201, 328, open),
    w: mix(308, 757, open), h: mix(122, 340, open)};
  const appY = mix(201, 112, open);
  const packet = draw(t, 3000, 1250);
  const response = draw(t, 5950, 1000);
  return <g>
    <Panel x={31} y={appY-20} w={306} h={145} tone="app" group/>
    <Panel x={48} y={appY} w={272} h={103} tone="app"/>
    <image href={staticFile('assets/012-reddit-search/vertical/reddit-mark.png')} x={64} y={appY+30} width={44} height={44}/>
    <Label x={121} y={appY+61} size={27} bold>Search Service</Label>
    <g opacity={1-open}><Wire points={[[343,253],[488,253]]} color={blue} amount={draw(t,480,500)}/></g>
    <g opacity={draw(t,370,480)}>
      <g opacity={1-open}><Panel {...cluster}/></g>
      <g opacity={open}><Panel {...cluster} group/></g>
      <image href={staticFile('assets/012-reddit-search/vertical/opensearch-mark.png')}
        x={mix(519,76,open)} y={mix(236,351,open)} width={49} height={49}/>
      <Label x={mix(580,144,open)} y={mix(272,385,open)} size={34} bold
        color={ink}>OpenSearch</Label>
    </g>
    <g opacity={open}>
      <Wire points={[[180,243],[180,318]]} color={blue} amount={draw(t,3520,400)}/>
      <Label x={209} y={286} size={26} color={blue} mono>JSON</Label>
      <Reveal t={t} at={4120} duration={350}><Focus time={t} start={4150} end={6100} x={339} y={518}>
        <Panel x={78} y={421} w={468} h={194} active={t < 6100}/>
        <Label x={106} y={473} size={32} bold>Индекс posts</Label>
        <Reveal t={t} at={4370} duration={450}>
          <Label x={108} y={534} mono size={28}>borrow</Label>
          <Wire points={[[240,525],[306,525]]} color={green}/>
          <Label x={327} y={534} mono size={28}>{postId}</Label>
          <Label x={108} y={582} mono size={28}>checker</Label>
          <Wire points={[[240,572],[306,572]]} color={green}/>
          <Label x={327} y={582} mono size={28}>{postId}</Label>
        </Reveal>
      </Focus></Reveal>
      <Reveal t={t} at={8250}>
        <Wire points={[[553,517],[621,517]]} color={green} amount={draw(t,8250,350)}/>
        <Focus time={t} start={8500} end={11700} x={688} y={518}>
          <g transform="translate(633 474)"><Disk active/></g>
          <Label x={683} y={592} size={26} color={green} center>Диск</Label>
        </Focus>
      </Reveal>
      <g opacity={draw(t,5770,340)}>
        <Wire points={[[600,319],[600,171],[345,171]]} color={green} amount={draw(t,5770,750)}/>
        <Label x={411} y={143} size={27} mono color={green}>HTTP</Label>
        <circle cx={mix(600,348,response)} cy={171} r={8} fill={green} opacity={presence(t,6100,7040)}/>
      </g>
    </g>
    <g opacity={presence(t,1930,4250,270)}
      transform={`translate(${mix(364,135,packet)} ${mix(362,450,packet)}) scale(${mix(1,0.83,packet)})`}>
      <Panel x={0} y={0} w={412} h={119} tone="app"/>
      <Label x={20} y={43} mono color={blue} size={25} bold>{'{ }'} · {postId}</Label>
      <Label x={20} y={87} size={26}>{title}</Label>
    </g>
  </g>;
}

function Method({x,y,method,path}: {x: number; y: number; method: 'PUT' | 'GET'; path: string}) {
  return <g>
    <Label x={x} y={y} mono bold size={37} color={method === 'PUT' ? blue : green}>{method}</Label>
    <Label x={x+106} y={y} mono size={32}>{path}</Label>
  </g>;
}

function Requests({t}: {t: number}) {
  const write = draw(t,15800,850);
  const read = draw(t,17500,730);
  const clearWrite = draw(t,20000,320);
  const result = draw(t,20330,670);
  const y = mix(406,117,result);
  const returned = draw(t,20450,870);
  return <g>
    <g opacity={1-clearWrite} transform={`translate(0 ${-30*clearWrite})`}>
      <Focus time={t} start={15850} end={17850} x={422} y={214}>
        <Panel x={42} y={112} w={757} h={mix(116,242,write)} tone="app" active={t >= 15950 && t < 18000}/>
        <Method x={69} y={184} method="PUT" path={`/posts/_doc/${postId}`}/>
        <g opacity={write}>
          <Label x={74} y={250} mono size={30}>{'{ "title":'}</Label>
          <Label x={106} y={307} mono size={30}>{`"${title}" }`}</Label>
        </g>
      </Focus>
    </g>
    <g transform={`translate(0 ${y})`}>
      <Focus time={t} start={17900} end={21100} x={422} y={125}>
        <Panel x={42} y={0} w={757} h={mix(mix(116,243,read),108,result)} tone="app" active={t>=17900 && t<21100}/>
        <Method x={69} y={72} method="GET" path="/posts/_search"/>
        <g opacity={read*(1-clearWrite)}>
          <Label x={74} y={132} mono size={29}>{'{ "query": { "match": {'}</Label>
          <Label x={106} y={185} mono size={29}>{`"title": "${query}"`}</Label>
          <Label x={74} y={223} mono size={25}>{'} } }'}</Label>
        </g>
      </Focus>
    </g>
    <g opacity={returned}>
      <Wire points={[[117,229],[117,292]]} color={green} amount={returned}/>
      <Label x={151} y={278} size={27} color={green} mono>hits.hits[0]</Label>
      <Panel x={42} y={307} w={757} h={127+95*draw(t,24200,350)+183*draw(t,27600,400)} group/>
      <AnswerField t={t} y={334} field="_id" value={postId} start={21200} end={24450}/>
      <AnswerField t={t} y={429} field="_score" value="2.71" start={24450} end={27900}/>
      <AnswerField t={t} y={524} field="_source" start={27900} end={31200}/>
    </g>
  </g>;
}

function AnswerField({t,y,field,value,start,end}: {
  t: number; y: number; field: string; value?: string; start: number; end: number;
}) {
  const h = value ? 75 : 161;
  return <Reveal t={t} at={start} duration={320}>
    <Focus time={t} start={start} end={end} x={420} y={y+h/2}>
      <Panel x={68} y={y} w={705} h={h} active={t<end} tone="base"/>
      <Label x={92} y={y+49} mono bold size={33}>{field}</Label>
      {value ? <Label x={374} y={y+49} mono size={34}>{value}</Label> : <>
        <Label x={101} y={y+98} mono size={29}>{'{ "title":'}</Label>
        <Label x={123} y={y+140} mono size={29}>{`"${title}" }`}</Label>
      </>}
    </Focus>
  </Reveal>;
}

export function Board({time, left, width}: BoardProps) {
  const closeOverview = draw(time,11380,300);
  const commands = draw(time,11680,350);
  const closeCommands = draw(time,20000,300);
  const answer = draw(time,20300,330);
  return <svg style={{position:'absolute',top:569,left}} width={width} height={width*770/845}
    viewBox="0 0 845 770" strokeLinecap="round" strokeLinejoin="round" role="img"
    aria-label="Поиск одного поста через OpenSearch">
    <g opacity={1-closeOverview}><Label x={29} y={65} bold size={53}>Что такое OpenSearch?</Label></g>
    <g opacity={commands*(1-closeCommands)}><Label x={29} y={65} bold size={50}>Один пост, два запроса</Label></g>
    <g opacity={answer}><Label x={29} y={65} bold size={50}>Что вернул поиск?</Label></g>
    {closeOverview<1 && <g opacity={1-closeOverview} transform={`translate(0 ${-28*closeOverview})`}><Overview t={time}/></g>}
    {commands>0 && <g opacity={commands} transform={`translate(0 ${28*(1-commands)})`}><Requests t={time}/></g>}
  </svg>;
}
