import React from 'react';
import {arrive, easing, getV2Theme, mix, progress, v2Theme as ink} from '@channel/motion-v2';

const accent = getV2Theme('signal').primary;
const work = [
  {at:20900,label:'Соединение и TLS'},
  {at:22200,label:'Проверка прав'},
  {at:23320,label:'Загрузка состояния'},
] as const;

function Window({x,y}: {x:number;y:number}) {
  return <g transform={`translate(${x} ${y})`} stroke={ink.text} strokeWidth="4" fill={ink.surface}>
    <rect x="-59" y="-39" width="118" height="78" rx="7"/>
    <path d="M-58-17h116"/><circle cx="-43" cy="-28" r="2" fill={ink.text}/><circle cx="-33" cy="-28" r="2" fill={ink.text}/>
  </g>;
}

function OperationIcon({index,x,y,color}: {index:number;x:number;y:number;color:string}) {
  return <g transform={`translate(${x} ${y})`} fill="none" stroke={color}
    strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
    {index===0 ? <><rect x="1" y="-15" width="26" height="21" rx="3"/>
      <path d="M6-15v-6a8 8 0 0 1 16 0v6m-8 8v5"/></> :
      index===1 ? <><rect x="-1" y="-23" width="32" height="27" rx="3"/>
        <circle cx="9" cy="-15" r="3"/><path d="M3-4q5-10 12 0m4-11h6m-6 6h6"/></> :
      <><path d="M6-27h17l7 7v26H6zM22-27v8h8M0-20V11h23M12-11h11m-11 7h11"/></>}
  </g>;
}

function Steps({time,x,y}: {time:number;x:number;y:number}) {
  return <g transform={`translate(${x} ${y})`}>{work.map(({at,label},i)=><g key={label}
    opacity={arrive(time,at,230)} transform={`translate(0 ${i*61})`}>
    <OperationIcon index={i} x={0} y={-3} color={accent}/>
    <text x="52" fontSize="38" fill={ink.text} fontWeight="660">{label}</text>
  </g>)}</g>;
}

export function ConnectionMap({time}: {time:number}) {
  const broken = progress(time,13500,13900);
  const returning = progress(time,16300,17040,easing.transform);
  const closing = progress(time,25300,25800);
  return <svg viewBox="0 0 920 680" width="100%" role="img" aria-label="Три клиента одновременно переподключаются к одному серверу">
    {[150,460,770].map((x,i)=>{
      const mark = mix(x,460,returning);
      return <g key={x}><Window x={x} y={80}/>
        <path d={`M${x} 127 V173 L460 273`} fill="none" stroke={ink.muted} strokeWidth="4"
          strokeDasharray={broken>0.5 && returning<0.95 ? '9 13' : undefined} opacity={1-broken*.55}/>
        <circle cx={mark} cy={mix(142,265,returning)} r={10} fill={accent} opacity={arrive(time,16240,110)*(1-arrive(time,17180,250))}/>
        <g transform={`translate(${x} 153)`} stroke={ink.signal} strokeWidth="6" opacity={broken*(1-returning)}>
          <path d="m-8 -8 16 16m0 -16 -16 16"/></g>
        <text x={x} y="19" fill={ink.text} fontSize="26" textAnchor="middle">Клиент {i+1}</text>
      </g>;
    })}
    <rect x="327" y="274" width="266" height="82" rx="8" fill={ink.surface} stroke={closing>.5 ? ink.signal : ink.text} strokeWidth="4"/>
    <text x="460" y="328" textAnchor="middle" fontSize="38" fontWeight="750" fill={ink.text}>Сервер</text>
    {time < 20500 ? <text x="460" y="459" textAnchor="middle" fill={accent} fontSize="41" fontWeight="720">
      {time < 13800 ? 'Перезапуск' : time < 16300 ? 'Соединения оборваны' : 'Все вернулись разом'}
    </text> : <Steps time={time} x={217} y={443}/>}
    <text x="460" y="660" textAnchor="middle" fontWeight="800" fontSize="59" fill={ink.signal} opacity={closing}>Self-DDoS</text>
  </svg>;
}

// TikTok follows one reconnect request. The copies arriving behind it are the other clients.
export function RequestStack({time}: {time:number}) {
  const spread=arrive(time,16350,840);
  const filled=work.filter(step=>time>=step.at).length;
  return <svg viewBox="0 0 820 680" width="100%" role="img" aria-label="Запросы клиентов встают в очередь, у каждого три операции">
    <Window x={99} y={77}/>
    <path d="M175 77 H675" fill="none" stroke={ink.muted} strokeWidth="4" strokeDasharray="10 11"/>
    <g transform="translate(674 40)" fill={ink.surface} stroke={ink.text} strokeWidth="4">
      <rect width="118" height="76" rx="8"/><path d="M14 24h90m-90 22h90"/></g>
    <g opacity={1-spread}><rect x="354" y="55" width="86" height="44" fill={ink.background}/>
      <path d="m375 63 23 27m0-27-23 27" stroke={ink.signal} strokeWidth="6"/></g>
    {[3,2,1,0].map(i=>{
      const opening=progress(time,12200+i*100,12850+i*100);
      return <g key={i} transform={`translate(${44+i*22*spread},${178-i*16*spread+mix(16,0,opening)})`} opacity={i ? spread : opening}>
        <path d="M0 0H618L660 42V338H0Z" fill={i ? ink.surface : ink.text}
          stroke={i ? ink.muted : ink.text} strokeWidth="3"/>
        {i===0 && <g fill={ink.background}>
          <text x="31" y="65" fontSize="38" fontWeight="800">Переподключение</text>
          <path d="M32 94H620" stroke={ink.muted} strokeWidth="2" strokeDasharray="8 7"/>
          {work.map(({at,label},n)=><g key={label} opacity={arrive(time,at,230)}>
            <OperationIcon index={n} x={36} y={152+n*60} color={ink.primary}/>
            <text x="85" y={156+n*60} fontSize="34" fontWeight="650">{label}</text></g>)}
          {filled===0 && <text x="33" y="194" fontSize="36">{time<16400?'Связь оборвалась':'Запросы идут одновременно'}</text>}
        </g>}
      </g>;
    })}
    <text x="45" y="620" fontSize="64" fontWeight="800" fill={ink.signal} opacity={arrive(time,25300,350)}>Self-DDoS</text>
  </svg>;
}
