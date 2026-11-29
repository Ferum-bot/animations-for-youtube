import React from 'react';
import {arrive,getV2Theme,mix,v2Theme} from '@channel/motion-v2';
import {StationIcon} from '../../animations/p02-a01-network-route/StationIcon';
import type {Illustration} from './storyboard';

const ink=v2Theme.text, dim=v2Theme.muted, accent=getV2Theme('signal').primary, orange=v2Theme.signal;
type Figure<T extends Illustration['kind']> = Extract<Illustration,{kind:T}>;
export function Timer({data,ms,focused}: {data:Figure<'timer'>;ms:number;focused:boolean}) {
  const idle=data.clock==='idle';
  const fraction=Math.min(1,ms/2600);
  const reset=idle && data.reset;
  const value=reset ? (fraction<.48 ? 49+fraction*22 : (fraction-.48)*12) : Math.min(60,51+fraction*9);
  const label=idle ? 'С последней передачи' : 'С открытия соединения';
  const cy=focused ? 194 : 176;
  return <svg viewBox="0 0 840 475" width="100%" role="img" aria-label={label}>
    <circle cx="420" cy={cy} r="127" fill="none" stroke={v2Theme.line} strokeWidth="12"/>
    <circle cx="420" cy={cy} r="127" fill="none" stroke={value>=60 ? orange : accent} strokeWidth="12"
      pathLength="60" strokeDasharray={`${value} 60`} transform={`rotate(-90 420 ${cy})`}/>
    <text x="420" y={cy+20} textAnchor="middle" fill={ink} fontSize="86" fontWeight="750">{Math.floor(value)} с</text>
    <text x="420" y={cy+190} textAnchor="middle" fill={ink} fontSize="39">{label}</text>
    <text x="420" y={cy+244} textAnchor="middle" fill={accent} fontSize="31">
      {idle ? reset ? 'Сервер прислал данные → отсчёт сначала' : 'Пример NGINX · proxy_read_timeout' : 'Пример: предел жизни 60 с, даже при трафике'}
    </text>
  </svg>;
}

export function Route({data,ms,focused}:{data:Figure<'route'>;ms:number;focused:boolean}) {
  const total=data.stops.length;
  const positions=data.stops.map((_,i)=>[100+(i%3===0?0:i%3===1?300:600),100+Math.floor(i/3)*163] as const);
  if(focused) {
    const last = data.active === total-1;
    const current=data.stops[last ? data.active-1 : data.active];const next=data.stops[last ? data.active : data.active+1];
    if(!current)return null;
    return <svg viewBox="0 0 840 400" width="100%">
      <path d="M203 142H642" stroke={dim} fill="none" strokeWidth="4" strokeDasharray="7 8"/>
      {next && <circle cy="142" cx={mix(212,620,arrive(ms,100,850))} r="12" fill={accent}/>}
      {[current,next].map((station,i)=>station && <g key={station[0]} transform={`translate(${i?667:168} 142)`}>
        <g transform={`scale(${i===Number(last)?1.75:1.1})`}><StationIcon id={station[0]}/></g>
        <text y="126" textAnchor="middle" fill={i?dim:ink} fontSize="33">{station[1]}</text>
      </g>)}
      <text x="40" y="365" fill={accent} fontSize="33">{data.note}</text>
    </svg>;
  }
  const coord=(i:number)=>{const p=positions[i]??[0,0];return [Math.floor(i/3)%2 ? 800-p[0] : p[0],p[1]] as const};
  return <svg viewBox="0 0 840 595" width="100%">
    {data.stops.slice(1).map((_,j)=>{const [x,y]=coord(j),[nx,ny]=coord(j+1);
      return <line key={j} x1={x} x2={nx} y1={y} y2={ny} stroke={j<data.active?accent:dim} strokeWidth="4"/>})}
    {data.stops.map(([id,label],i)=>{const [x,y]=coord(i);return <g key={id} transform={`translate(${x} ${y})`}>
      <rect x="-52" y="-43" width="104" height="85" fill={v2Theme.background}/><g opacity={i<=data.active ? 1 : .42}><StationIcon id={id}/></g>
      <text y="78" textAnchor="middle" fill={i===data.active?accent:ink} fontSize="30">{label}</text></g>})}
    <text x="44" y={total>6?573:470} fill={accent} fontSize="35">{data.note}</text>
  </svg>;
}

export function Tcp({data,ms,focused}:{data:Figure<'tcp'>;ms:number;focused:boolean}) {
  const broken=data.restart && data.split;const xs=[100,420,740];
  return <svg width="100%" viewBox="0 0 840 475">
    {xs.map((x,i)=><g key={x} transform={`translate(${x} 102)`}>
      <StationIcon id={i===0?'browser':i===1?'balancer':'server'}/>
      <text y="80" textAnchor="middle" fill={ink} fontSize="31">{['Клиент',data.split?'TCP-прокси':'Пересылка','Сервер'][i]}</text></g>)}
    {(data.split ? [[100,406],[434,740]] : [[100,740]]).map(([a,b],i)=><g key={a}>
      <path d={`M${a} 214v38h${(b??0)-(a??0)}v-38`} fill="none" stroke={broken?orange:accent} strokeWidth="6" strokeDasharray={broken?'14 10':undefined}/>
      <circle cx={mix(a??0,b??0,arrive(ms,100+i*240,1050))} cy="252" r="10" fill={ink}/>
      <text x={((a??0)+(b??0))/2} y="310" textAnchor="middle" fill={ink} fontSize="35">{data.split?`TCP ${i+1}`:'Одна TCP-сессия'}</text></g>)}
    <text x="420" y="425" textAnchor="middle" fill={broken?orange:ink} fontWeight="700" fontSize={focused?48:38}>
      {data.restart ? data.split?'Оба участка оборваны':'Важна сохранность состояния' : data.split?'Два независимых соединения':'Пакет проходит насквозь'}
    </text>
  </svg>;
}
const exchange={
  request:['Браузер','HTTP-прокси','GET /chat','Upgrade: websocket'],
  strip:['HTTP-прокси','Сервер','GET /chat','Upgrade убран'],
  fail:['Сервер','Браузер','200 OK / 400','Рукопожатие не удалось'],
  forward:['HTTP-прокси','Сервер','GET /chat','Upgrade: websocket'],
  switch:['Сервер','HTTP-прокси','101 Switching Protocols','Переход разрешён'],
  tunnel:['Браузер','Сервер','WebSocket','Поток байтов через прокси'],
} as const;
export function Exchange({data,ms,focused}:{data:Figure<'exchange'>;ms:number;focused:boolean}) {
  const [from,to,line,detail]=exchange[data.step];const color=data.step==='fail'?orange:accent;
  const travel=arrive(ms,80,850);
  return <svg width="100%" viewBox="0 0 840 430">
    <text x="40" y="62" fill={dim} fontSize="32">HTTP/1.1</text>
    <text x="50" y="158" fill={ink} fontSize="35">{from}</text>
    <text x="790" y="158" textAnchor="end" fill={ink} fontSize="35">{to}</text>
    <path d="M67 192H775m-20-14 20 14-20 14" fill="none" stroke={color} strokeWidth="5"/>
    <rect x={mix(66,740,travel)} y="178" width="35" height="27" fill={color}/>
    <text x={focused?36:420} y="308" textAnchor={focused?'start':'middle'} fill={ink} fontSize="52" fontWeight="730">{line}</text>
    <text x={focused?36:420} y="381" textAnchor={focused?'start':'middle'} fill={color} fontSize="37">{detail}</text>
  </svg>;
}
