import React from 'react';
import {amber, blue, Boundary, Box, draw, green, ink, Label, Panel, phase, quiet, Reveal, Wire} from './Drawing';
import {ClusterFocus, FocusTarget, hierarchyFocus, placementFocus, rolesFocus} from './ClusterFocus';
import type {ShotProps} from './Server';

export function Hierarchy({t}: ShotProps) {
  const k=phase(t,20700,28800,38900,50000,59500,72400,85500);
  const title=['Кластер','Узел','Индекс posts','Шард 5','Primary и replica','Сегмент _a','Псевдоним posts-all','Индекс → шарды → копии'][k];
  return <ClusterFocus t={t} cues={hierarchyFocus}>
    <FocusTarget name="cluster"><Boundary x={15} y={15} w={1088} h={418} title="Кластер OpenSearch"/></FocusTarget>
    <FocusTarget name="index"><Reveal t={t} at={28800}><Box x={47} y={80} w={240} h={90} title="posts" lines={[k===6?'posts-all → posts':'логическое имя индекса']} active={k===2||k===6} tone="app"/></Reveal></FocusTarget>
    <Wire points={[[288,125],[350,125]]} amount={draw(t,38600)}/>
    <FocusTarget name="shards"><Reveal t={t} at={38900}><Box x={353} y={80} w={262} h={90} title="Шарды 0 … 7" lines={['у каждого свои посты']} active={k===3||k===7}/></Reveal></FocusTarget>
    <FocusTarget name="map"><Box x={760} y={85} w={285} h={79} title="Карта кластера" lines={['шард → узлы']} tone="base" active={k===0}/></FocusTarget>
    <Wire points={[[484,171],[484,209],[287,209],[287,251]]} amount={draw(t,49300)}/>
    <Wire points={[[484,209],[819,209],[819,251]]} amount={draw(t,49700)}/>
    {['Узел 6','Узел 1'].map((node,i)=>{
      const x=53+i*533;
      return <Reveal key={node} t={t} at={20700+i*280}><FocusTarget name={i?"node-1":"node-6"}><Boundary x={x} y={253} w={464} h={155} title={node} tone={k===1?'live':'engine'}/></FocusTarget>
        <FocusTarget name={i?"R5":"P5"}><Reveal t={t} at={50000+i*350}><Box x={x+20} y={307} w={177} h={66} title={i?'R5 · replica':'P5 · primary'} size={18} active={k===4||k===7}/></Reveal></FocusTarget>
        <Wire points={[[x+198,340],[x+234,340]]} amount={draw(t,58950)}/>
        <FocusTarget name={i?"replica-segments":"segments"}><Reveal t={t} at={59500}><Box x={x+236} y={307} w={206} h={66} title="Сегменты _a, _b" size={17} active={k===5}/></Reveal></FocusTarget>
      </Reveal>;
    })}
    <Label x={52} y={211} size={16} color={quiet}>{title}</Label>
  </ClusterFocus>;
}

const zones=[
  [['P0','P6','R5'],['P3','R7','R2']],
  [['P1','P7','R3'],['P4','R0']],
  [['P2','R6'],['P5','R1','R4']],
] as const;
type ZoneMode='manager'|'quorum'|'data'|'coordinate'|'tiers'|'separate'|'tier-filter'|'disk'|'layout'|'route';
function Zones({mode, roleTime, diskPercent}: {mode:ZoneMode; roleTime?:number; diskPercent?:number}) {
  return <g>{zones.map((nodes,z)=>{
    const x=15+z*370;
    const elected=mode==='quorum' && roleTime!==undefined && roleTime>=21660;
    return <FocusTarget key={z} name={`zone-${z}`}>
      <Boundary x={x} y={29} w={349} h={333} title={'Зона '+['A','B','C'][z]}/>
      <FocusTarget name={`manager-${z+1}`}><Box x={x+15} y={77} w={318} h={49} title={'Менеджер '+(z+1)+(elected && z===0?' · выбран':'')} size={16}
        tone="base" active={mode==='manager'||mode==='quorum' && (!elected || z===0)}/></FocusTarget>
      {nodes.map((chips,n)=>{
        const y=148+n*96,number=z*2+n+1;
        let role='';
        if (number===6 && mode==='coordinate') role=' · координатор';
        if (number===6 && (mode==='tiers' || mode==='tier-filter')) role=' · hot';
        if (number===1 && mode==='tiers') role=' · warm';
        return <FocusTarget key={n} name={`node-${number}`}><Panel x={x+15} y={y} w={318} h={83} group={roleTime!==undefined && roleTime<27300} active={mode==='data'}/>
          <g opacity={roleTime===undefined?1:draw(roleTime,27300+number*75)}><Label x={x+29} y={y+23} size={16}>Узел {number}{role}</Label>
          {number===6 && diskPercent!==undefined && <FocusTarget name="disk">
            <Panel x={x+123} y={y+4} w={197} h={25} tone="base"/>
            <Label x={x+130} y={y+22} size={14} bold>Диск {diskPercent}%</Label>
            <rect x={x+220} y={y+12} width={90} height={8} rx={3} fill={quiet} opacity={0.22}/>
            <rect x={x+220} y={y+12} width={0.9*diskPercent} height={8} rx={3} fill={amber}/>
          </FocusTarget>}
          {chips.map((id,i)=><FocusTarget key={id} name={id}><Panel x={x+29+i*93} y={y+35} w={78} h={34} tone="base"
            active={id.endsWith('5') && ['layout','route','separate'].includes(mode)}/>
            <Label x={x+68+i*93} y={y+59} size={16} mono center>{id}</Label></FocusTarget>)}</g>
        </FocusTarget>;
      })}
    </FocusTarget>;
  })}</g>;
}

export function Roles({t}: ShotProps) {
  const k=phase(t,18840,27240,36120,51060);
  const modes=['manager','quorum','data','coordinate','tiers'] as const;
  const lines=[
    'Менеджер ведёт карту индексов и размещает копии.',
    'Три управляющих узла · большинство для выбора лидера.',
    'Узлы данных хранят файлы и выполняют поиск и запись.',
    'Координатор принимает запрос, рассылает его и объединяет ответ.',
    'Hot и warm — группы узлов данных с разными метками.',
  ];
  return <ClusterFocus t={t} cues={rolesFocus}><Zones mode={modes[k] ?? 'manager'} roleTime={t}/>
    <Box x={100} y={387} w={920} h={51} title={lines[k] ?? ''} size={18} tone={k===3?'app':'base'}/>
  </ClusterFocus>;
}

export function Placement({t}: ShotProps) {
  const k=phase(t,14560,23880,28340,30680);
  const notes=['Копии одного шарда — на разных узлах.','При настроенной зональности P5 и R5 разнесены по зонам.',
    '85% · ограничить размещение новых реплик','90% · начать перенос копий','95% · блокировать запись в затронутые индексы'];
  const diskPercent=[undefined,undefined,85,90,95][k];
  const mode=k>=2?'disk':t>=19400 && t<22200?'tier-filter':'separate';
  return <ClusterFocus t={t} cues={placementFocus}><Zones mode={mode} diskPercent={diskPercent}/>
    <Box x={98} y={384} w={925} h={54} title={notes[k] ?? ''} size={20} tone={k<2?'engine':'base'} active={k>=2}/>
  </ClusterFocus>;
}

export function Allocation({t}: ShotProps) {
  const routing=t>=14900;
  return <g><Zones mode={routing?'route':'layout'}/>
    <Label x={27} y={414} size={21} bold color={routing?green:ink}>
      {routing?'t3_abc  →  hash(_routing) % 8  →  шард 5':'posts   ·   8 шардов × 2 копии = 16 копий на 6 узлах'}
    </Label>
    {routing && <Label x={753} y={414} size={16} color={quiet}>пример маршрута документа</Label>}
  </g>;
}

export function WritePath({t}: ShotProps) {
  const k=phase(t,7300,13600,21500,29600,37300,46900);
  const states=['Принять документ','Маршрут к P5','Запись в память и журнал','Повторить на R5','Подтверждение записи','Refresh: новый сегмент','Translog: восстановление'];
  return <g>
    <Box x={14} y={140} w={199} h={91} title="Индексатор" lines={['t3_abc']} tone="app"/>
    <Wire points={[[215,185],[274,185]]} color={blue} amount={draw(t,1500)}/>
    <Reveal t={t} at={1700}><Box x={277} y={140} w={210} h={91} title="Координатор" lines={[k>=1?'hash → шард 5':'получает пост']} active={k===1}/></Reveal>
    <Wire points={[[489,184],[527,184],[527,125],[564,125]]} color={green} amount={draw(t,6900)}/>
    {['P5 · узел 6','R5 · узел 1'].map((s,i)=>{
      const y=30+i*213;
      return <Reveal key={s} t={t} at={i===0?7300:21500}>
        <Boundary x={567} y={y} w={525} h={177} title={s}/>
        <Reveal t={t} at={i===0?13600:22000}><Box x={583} y={y+49} w={229} h={94} title={k>=5?'Сегмент _c':'Буфер'} lines={[k>=5?'виден поиску':'индекс в памяти']} active={k===5 || k===2+i}/>
        <Box x={834} y={y+49} w={237} h={94} title="Translog" lines={[k>=4?'fsync · на диске':'операция записи']} active={k===4||k===6}/></Reveal>
      </Reveal>;
    })}
    <Wire points={[[818,208],[818,240]]} amount={draw(t,21000)} color={green}/>
    <Wire points={[[869,241],[869,209]]} amount={draw(t,29600)} color={green}/>
    <Wire points={[[565,167],[545,167],[545,214],[489,214]]} amount={draw(t,30100)} color={green}/>
    <Wire points={[[379,233],[379,297],[115,297],[115,235]]} amount={draw(t,30700)} color={green}/>
    <Label x={19} y={403} size={19} color={green}>{states[k]}</Label>
  </g>;
}

export function SearchPath({t}: ShotProps) {
  const k=phase(t,9200,16500,24100,30300,42700,52300);
  const ret=k>=1,fetch=k>=3;
  return <g>
    <Box x={15} y={153} w={219} h={103} title="Координатор" lines={[fetch?'фаза выборки':'фаза запроса']} tone="app"/>
    <Label x={17} y={110} size={18} mono>rust borrow</Label>
    <Boundary x={332} y={12} w={422} h={423} title="По одной копии каждого шарда"/>
    {Array.from({length:8},(_,i)=>{
      const y=62+i*43;
      const winner=[0,2,5].includes(i);
      return <Reveal key={i} t={t} at={430+i*115}><Panel x={357} y={y} w={372} h={35} active={ret && (!fetch || winner)}/>
        <Label x={370} y={y+24} size={16} mono>{'шард '+i}</Label>
        <Label x={487} y={y+24} size={15}>{fetch?(winner?'_source победителей':'') : ret?'до 25 × (_id, _score)':'rust → список'}</Label>
        {(!fetch || winner) && <Wire points={ret && !fetch
          ? [[353,y+17],[275,y+17],[275,203],[236,203]]
          : [[234,203],[275,203],[275,y+17],[353,y+17]]}
          color={ret && !fetch?green:blue} amount={draw(t,(fetch?24100:ret?9200:650)+100*i,650)}/>}
      </Reveal>;
    })}
    <Wire points={[[755,208],[815,208]]} amount={draw(t,11500)} color={green}/>
    <Reveal t={t} at={11700}><Box x={819} y={127} w={281} h={158} title={fetch?'25 документов':k===2?'200 → 25':'Кандидаты'}
      lines={[fetch?'тексты только для top 25':'8 × 25 = до 200',k===6?'статистика своя на шарде':k>=5?'primary или replica':k>=4?'поиск охватывает все шарды':'по убыванию _score']} active={k>=2}/></Reveal>
  </g>;
}
