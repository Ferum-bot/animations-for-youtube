import React from 'react';
import {mix} from '@channel/motion-v2';
import {amber, blue, Box, draw, green, Label, Panel, quiet, Reveal, Wire} from './Drawing';
import type {ShotProps} from './Server';

// All four opening shots share the same clock, shell and service node.
function Family({t}: ShotProps) {
  return <g>
    <Box x={354} y={179} w={226} h={86} title="Elasticsearch"/>
    <Reveal t={t} at={28400}><Label x={380} y={158} color={quiet}>2010</Label></Reveal>
    <Wire points={[[582,222],[625,222],[664,144],[746,144]]} amount={draw(t,25000)}/>
    <Reveal t={t} at={25100}><Box x={750} y={104} w={289} h={78} title="Elasticsearch"/></Reveal>
    <Wire points={[[625,222],[664,299],[746,299]]} amount={draw(t,30200,800)} color={green}/>
    <Reveal t={t} at={30350}><Box x={750} y={260} w={289} h={78} title="OpenSearch" active/>
      <Label x={659} y={346} color={green} size={17}>2021</Label></Reveal>
  </g>;
}

function Internals({t}: ShotProps) {
  const cluster=draw(t,79700,1050);
  const local=draw(t,113400,1200);
  const inspect=draw(t,116700,1500)*(1-draw(t,135300,1450));
  const split=draw(t,91300,800);
  const cardX=mix(350,333,inspect), cardY=mix(260,62,inspect);
  const cardW=mix(337,737,inspect), cardH=mix(135,350,inspect);
  const nestedX=cardX+16,nestedY=cardY+39;
  const delivery=draw(t,48200,1600);
  const apiText=t<61000?'Документы JSON':t<66000?'HTTP + JSON':t<70500?'Маппинг и язык запросов':'Маппинг · запросы · bulk · снимки';
  return <g>
    <g opacity={1-inspect}>
      <Reveal t={t} at={47500}>
        <Box x={350} y={68} w={702} h={77} title="HTTP API" lines={[apiText]} active={t>=60500 && t<79700}/>
        <Wire points={[[314,222],[331,222],[331,106],[347,106]]} color={blue} amount={draw(t,48000)}/>
      </Reveal>
      {delivery>0 && delivery<1 && <g transform={`translate(${mix(330,648,delivery)} 156)`}>
        <Label x={0} y={19} center color={blue} mono size={17}>{'{ JSON }'}</Label></g>}
      <g opacity={draw(t,50000)*(1-cluster)}>
        <Box x={493} y={212} w={410} h={98} title="Поисковый индекс" lines={[t>=54700?'файлы на дисках узлов':'документы для поиска']}/>
        <Wire points={[[700,147],[700,208]]} amount={draw(t,50200)}/>
      </g>
      <g opacity={cluster}>
        <Wire points={[[700,146],[700,171]]} amount={cluster}/>
        <Box x={350} y={174} w={702} h={57} title="Распределение" size={22} active={t<113400}/>
        <Wire points={[[700,233],[700,245],[518,245],[518,257]]} amount={draw(t,87800)}/>
        <Wire points={[[700,245],[875,245],[875,257]]} amount={split}/>
        <g opacity={split}><Panel x={717} y={260} w={335} h={135}/>
          <Label x={735} y={287} bold size={18}>Реплика · R5</Label>
          <Label x={738} y={330} size={18} color={quiet} >{local>0.5?'Lucene':'другой узел'}</Label>
        </g>
      </g>
    </g>
    <g opacity={draw(t,88200,750)}>
      <Panel x={cardX} y={cardY} w={cardW} h={cardH}/>
      <Label x={cardX+18} y={cardY+27} size={18} bold>Основная копия · P5</Label>
      <g opacity={1-local}><Label x={cardX+18} y={cardY+73} size={18} color={quiet}>часть документов индекса</Label></g>
      <g opacity={local}>
        <Panel x={nestedX} y={nestedY} w={cardW-32} h={cardH-54} active/>
        <Label x={nestedX+15} y={nestedY+32} bold size={22}>Lucene</Label>
        <Label x={nestedX+15} y={nestedY+60} size={16}>Локальный поиск в копии шарда</Label>
        <g opacity={draw(inspect,0.65,0.35)}>
          {['Анализатор','Словарь и списки','Колонки','Релевантность'].map((name,i)=>
            <Reveal key={name} t={t} at={[118050,121250,123100,124430][i] ?? 0}>
              <Box x={371+(i%2)*339} y={203+Math.floor(i/2)*83} w={309} h={61} title={name} size={20} tone="base"/>
            </Reveal>)}
        </g>
      </g>
    </g>
    <g opacity={draw(t,146900)}>
      <Label x={350} y={420} color={quiet} size={16}>Solr тоже использует Lucene для локального поиска.</Label>
    </g>
  </g>;
}

export function Opening({t}: ShotProps) {
  const open=draw(t,22900,1550);
  const family=draw(t,24200,640)*(1-draw(t,45300,800));
  const serviceX=mix(98,20,open),serviceW=mix(280,222,open);
  const x=mix(665,310,open),y=mix(161,12,open);
  const w=mix(316,785,open),h=mix(122,421,open);
  return <g>
    <Reveal t={t} at={0}><Box x={serviceX} y={169} w={serviceW} h={106}
      title="Search Service" lines={['наш сервис']} tone="app"/></Reveal>
    <Wire points={[[serviceX+serviceW+2,222],[x-3,222]]} color={blue} amount={draw(t,700,780)}/>
    <g opacity={draw(t,1180,560)}>
      <Panel {...{x,y,w,h}}/>
      <g opacity={1-family}><Label x={mix(x+w/2,x+119,open)} y={mix(y+h/2+10,y+32,open)}
        size={mix(31,23,open)} bold center color={open>0.98?amber:undefined}>OpenSearch</Label></g>
      <g opacity={family}><Label x={x+25} y={y+32} size={23} bold color={amber}>Семейство движков</Label><Family t={t}/></g>
      <Internals t={t}/>
    </g>
  </g>;
}
