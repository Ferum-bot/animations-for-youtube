import React from 'react';
import {Img, staticFile} from 'remotion';
import {Boundary, Box, draw, green, Label, Panel, phase, quiet, Reveal, Stack, Wire} from './Drawing';
import type {ShotProps} from './Server';

export function Dictionary({t}: ShotProps) {
  const k=phase(t,10200,17300,29000,33300);
  const book=t<14500;
  return <g>
    <Box x={17} y={142} w={198} h={97} title={book?'рекурсия':'borrow'} lines={[book?'слово в книге':'терм запроса']} tone="app"/>
    <Wire points={[[216,189],[283,189]]} amount={draw(t,850)}/>
    <Boundary x={285} y={29} w={320} h={369} title={book?'Предметный указатель':'Словарь сегмента'}/>
    <Stack x={309} y={82} w={271} step={65} items={book?['алгоритм','рекурсия','стек','функция']:['algorithm','borrow','checker','rust']} active={t>=1800?1:-1}/>
    <Wire points={[[580,178],[670,178]]} color={green} amount={book?draw(t,3600):draw(t,15000)}/>
    <Boundary x={673} y={91} w={421} h={228} title={book?'Страницы книги':'Список документов'}/>
    {(book?[45,112,310]:[3,17,42,108]).map((n,i)=><g key={n} opacity={draw(t,(book?4200:16800)+i*340)}>
      <Box x={694+i*92} y={147} w={78} h={61} title={String(n)} active={n===17} mono/>
    </g>)}
    <Label x={694} y={265} size={19}>{book?'Сразу к нужным страницам':'docID по возрастанию'}</Label>
    {k>=3 && <Label x={676} y={363} size={18} color={green}>Читается список одного терма</Label>}
    {k>=4 && <Label x={301} y={431} size={17} color={green}>Префикс bo → блок словаря</Label>}
  </g>;
}

const structures=[
  ['Словарь и списки','терм → docID','поиск слов'],
  ['Позиции','docID → позиции','поиск фраз'],
  ['Doc values','docID → значение','сортировка'],
  ['Точки · BKD','диапазон → docID','числа и даты'],
  ['_source','docID → JSON','выдача поста'],
  ['Маска удалений','docID → жив / удалён','пропуск старой версии'],
];
export function Files({t}: ShotProps) {
  const starts=[0,9100,12900,15800,22100,25400];
  const k=phase(t,...starts.slice(1));
  return <g>
    <Boundary x={18} y={10} w={1082} h={426} title="Файлы одного сегмента Lucene"/>
    {structures.map(([title,key,why],i)=>{
      const x=42+(i%3)*352,y=65+Math.floor(i/3)*169;
      return <Reveal key={title} t={t} at={starts[i] ?? 0}><Panel x={x} y={y} w={328} h={137} active={k===i}/>
        <Label x={x+16} y={y+34} bold size={22}>{title}</Label>
        <Label x={x+16} y={y+73} mono size={17}>{key}</Label>
        <Label x={x+16} y={y+113} size={16} color={quiet}>{why}</Label>
      </Reveal>;
    })}
  </g>;
}

const mapping=[
  ['title','text','слова → списки, позиции, нормы'],
  ['subreddit_id','keyword','терм для фильтра + колонка'],
  ['score','integer','BKD + колонка для сортировки'],
  ['created_at','date','BKD по времени + колонка'],
  ['весь JSON','_source','исходный пост в сжатом блоке'],
] as const;
export function Mapping({t}: ShotProps) {
  const k=phase(t,20300,31100,37300,43100,53500,66900);
  const pick=Math.min(k,4);
  const fieldStarts=[5500,20300,31100,37300,43100];
  // “в кабанчике” to the end of the recommendation, on this shot’s audio clock.
  const cover=draw(t,79100,260)*(1-draw(t,85030,400));
  return <>
    <g opacity={1-0.8*cover}>
      <Boundary x={13} y={23} w={304} h={369} title="Пост · t3_abc" tone="app"/>
      <Stack x={30} y={76} w={270} step={54} items={mapping.map(r=>r[0])} active={pick} tone="app"/>
      {mapping.map(([field,type,destination],i)=>{
        const y=76+i*54;
        const at=fieldStarts[i] ?? 0;
        return <g key={field}>
          <Wire points={[[301,y+24],[394,y+24]]} amount={draw(t,at,460)} color={pick===i?green:quiet}/>
          <Reveal t={t} at={at+230}><Box x={398} y={y} w={183} h={48} title={type} size={18} mono active={pick===i}/></Reveal>
          <Wire points={[[584,y+24],[654,y+24]]} amount={draw(t,at+540,480)} color={pick===i?green:quiet}/>
          <Reveal t={t} at={at+800}><Box x={657} y={y} w={430} h={48} title={destination} size={17} active={pick===i}/></Reveal>
        </g>;
      })}
      <Label x={397} y={51} size={18} color={quiet}>Маппинг</Label>
      <Label x={656} y={51} size={18} color={quiet}>Сегмент _a · docID 17</Label>
      <Label x={25} y={429} size={19} color={green}>{[
        't3_abc.title → rust · borrow · checker · explain',
        'subreddit_id → t5_2s7lj целиком, одним термом',
        'score → 1520 в колонке документа 17',
        'created_at → 2026-11-05T10:00:00Z',
        '_source[17] → исходный JSON поста t3_abc',
        'docID 17 → score 1520     ·     docID 17 → JSON поста t3_abc',
        'Горячие страницы файлов остаются в кеше ОС.',
      ][k]}</Label>
    </g>
    {cover>0 && <foreignObject x={412} y={14+12*(1-cover)} width={296} height={420} opacity={cover}>
      <Img src={staticFile('assets/012-reddit-search/reports/kleppmann-ddia-ru.jpg')}
        alt="Мартин Клеппман. Высоконагруженные приложения"
        style={{display:'block',width:'100%',height:'100%',objectFit:'contain'}}/>
    </foreignObject>}
  </>;
}

export function Segments({t}: ShotProps) {
  const search=draw(t,27700), merge=draw(t,43400), update=draw(t,52100);
  return <g>
    <Boundary x={20} y={13} w={1080} h={422} title="Узел 6  /  копия шарда 5  /  Lucene"/>
    {[['_a','2 000 000 документов'],['_b','500 000 документов']].map(([name,n],i)=>
      <Reveal key={name} t={t} at={700+i*630}><Panel x={47+i*275} y={84} w={250} h={253} active={search>0 && merge<1}/>
        <Label x={69+i*275} y={124} mono bold>Сегмент {name}</Label>
        <Label x={69+i*275} y={161} size={16}>{n}</Label>
        <Label x={69+i*275} y={202} size={17}>свой словарь</Label>
        <Label x={69+i*275} y={232} size={17}>свои списки и колонки</Label>
        <Label x={69+i*275} y={292} size={18} mono color={green}>{search>0?'rust → docID 17':'docID: 0, 1, …'}</Label>
      </Reveal>)}
    <g opacity={search}>
      <Wire points={[[575,207],[646,207]]}/>
      <Panel x={651} y={84} w={415} h={253} active={merge>0}/>
      <Label x={675} y={123} bold>{update>0?'Обновление t3_abc':merge>0?'Слияние → новый _c':'Поиск rust'}</Label>
      <Label x={675} y={163} size={16}>{update>0?'Старая версия скрыта маской':merge>0?'Живые записи получают новые docID':'В каждом сегменте свой список'}</Label>
      {update>0 ? <g>
        <Box x={674} y={196} w={147} h={57} title="_c : 4" size={18} tone="base"/>
        <path d="M689 241l118 -31" stroke={quiet} strokeWidth={2}/>
        <Wire points={[[824,225],[878,225]]} color={green}/>
        <Box x={882} y={196} w={157} h={57} title="_d : 0" size={18} active/>
        <Label x={675} y={301} size={16}>Новый сегмент, тот же _id поста</Label>
      </g> : merge>0 ? <g>
        {['0','1','2','3','4'].map((num,i)=><Box key={num} x={676+i*70} y={196} w={57} h={57} title={num} size={17} active={i===4}/>)}
        <Label x={675} y={301} size={16}>Мёртвые записи пропущены</Label>
      </g> : <g>
        <Box x={674} y={196} w={160} h={57} title="_a : 17" size={18}/>
        <Box x={857} y={196} w={182} h={57} title="_b : 17" size={18}/>
        <Label x={675} y={301} size={16}>Кандидаты → локальный top 25</Label>
      </g>}
    </g>
    <Label x={49} y={393} size={18} color={quiet}>Одинаковый docID в _a и _b указывает на разные документы.</Label>
  </g>;
}

export function Runtime({t}: ShotProps) {
  const k=phase(t,10300,15400,20500);
  return <g><Boundary x={51} y={29} w={1018} h={376} title="Машина узла данных"/>
    <Box x={90} y={109} w={417} h={193} title="JVM heap" lines={['объекты OpenSearch и Lucene',k===3?'пауза GC приостанавливает работу JVM':'память процесса Java']} active={k===1||k===3}/>
    <Box x={604} y={109} w={421} h={193} title="Файловый кеш ОС" lines={['горячие страницы сегментов','чтение файлов Lucene']} active={k===2}/>
    <Wire points={[[509,207],[600,207]]}/>
    <Label x={90} y={363} size={19} color={quiet}>Одна машина обслуживает и вычисления, и чтение индекса.</Label>
  </g>;
}

export function Truth({t}: ShotProps) {
  const k=phase(t,6500,13200,17600);
  return <g>
    <Box x={43} y={126} w={339} h={168} title="PostgreSQL" lines={['пост и его счётчик','источник истины']} tone="app"/>
    <Wire points={[[385,210],[609,210]]} amount={draw(t,600)}/>
    <Label x={497} y={184} size={18} center>проекция</Label>
    <Box x={613} y={126} w={435} h={168} title="OpenSearch" lines={['копия для поиска', ['поиск по словам','атомарная запись одного документа','обновление переписывает документ','связи готовятся до выдачи'][k] ?? '']} active/>
  </g>;
}
