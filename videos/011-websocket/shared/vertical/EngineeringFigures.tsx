import React from 'react';
import {arrive,getV2Theme,mix,v2Theme} from '@channel/motion-v2';
import {OffthreadVideo,staticFile,Sequence} from 'remotion';
import {Network} from '../../animations/p04-a01-slow-client/Network';
import {Diagram} from '../../animations/p01-a02-reconnect-treatment/Diagrams';
import type {Illustration} from './storyboard';
import {StationIcon} from '../../animations/p02-a01-network-route/StationIcon';

const ink=v2Theme.text, dim=v2Theme.muted, accent=getV2Theme('signal').primary;
type Figure<T extends Illustration['kind']>=Extract<Illustration,{kind:T}>;

export function Queue({data,ms,focused}:{data:Figure<'queue'>;ms:number;focused:boolean}){
  const rows=8;const gap=focused?42:71;
  return <svg width="100%" viewBox="0 0 840 450">
    <text x="45" y="57" fill={ink} fontSize="42" fontWeight="700">{data.label}</text>
    <g transform={focused?'translate(80 143)':'translate(64 144)'}>
      {Array.from({length:rows},(_,i)=>{
        const visible=data.fill>i;const t=visible?arrive(ms,i*75,320):0;
        return <g key={i} transform={`translate(${i*gap} ${-12*(1-t)})`}>
          <rect width={focused?32:55} height={focused?103:78} y={focused?0:22} fill={visible?accent:v2Theme.surface}
            fillOpacity={visible?mix(.2,1,t):1} stroke={dim} strokeWidth="2"/>
          {visible && <path d={focused?'M6 21h20m-20 12h13':'M9 43h36m-36 13h22'} stroke={v2Theme.background} strokeWidth="3"/>}
        </g>})}
      {focused && <g transform="translate(558 60) scale(1.25)"><StationIcon id="browser"/></g>}
    </g>
    <text x="44" y="312" fill={dim} fontSize="33">{data.receiver}</text>
    <text x="44" y="390" fill={ink} fontSize="38" fontWeight="650">{data.status}</text>
  </svg>;
}
export function Bars({data,ms,focused}:{data:Figure<'bars'>;ms:number;focused:boolean}){
  return <div style={{padding:'22px 5px'}}>
    {data.rows.map(([label,value,amount],i)=><div key={label} style={{marginBottom:focused?43:40}}>
      <div style={{display:'flex',alignItems:'baseline',justifyContent:'space-between',gap:12}}>
        <span style={{fontSize:focused?40:42}}>{label}</span><strong style={{fontSize:focused?70:66,color:accent}}>{amount}</strong>
      </div>
      <div style={{height:focused?22:28,background:v2Theme.line,marginTop:7}}>
        <div style={{width:`${100*value/data.max*arrive(ms,i*130,600)}%`,height:'100%',background:accent}}/>
      </div></div>)}
    <p style={{fontSize:40,lineHeight:1.2,margin:'43px 0'}}>{data.note}</p>
  </div>;
}
export function Code({data,ms,focused}:{data:Figure<'code'>;ms:number;focused:boolean}){
  return <div>
    <div style={{fontSize:34,color:accent,marginBottom:23}}>{data.title}</div>
    <div style={{padding:focused?'32px 18px':'34px 24px',background:v2Theme.surface}}>
      {data.lines.map((line,i)=><div key={line} style={{fontFamily:v2Theme.fontMono,whiteSpace:'pre-wrap',overflowWrap:'anywhere',
        fontSize:line.length>36?32:40,lineHeight:1.48,color:ink,opacity:i===data.active?1:.76,
        fontWeight:i===data.active?700:450,borderLeft:`4px solid ${i===data.active?accent:'transparent'}`,
        paddingLeft:14,background:i===data.active?`color-mix(in srgb, ${accent} ${12*arrive(ms,100,300)}%, transparent)`:undefined}}>{line}</div>)}
    </div>
    <div style={{fontSize:42,lineHeight:1.22,fontWeight:650,marginTop:34}}>{data.note}</div>
  </div>;
}
export function Access({data,ms,focused}:{data:Figure<'access'>;ms:number;focused:boolean}){
  const order=['identity','subscription','action'] as const;
  return <div>
    {data.step==='revoked'?<svg width="100%" viewBox="0 0 840 255">
      <g transform="translate(92 86)"><StationIcon id="server"/></g><g transform="translate(738 86)"><StationIcon id="browser"/></g>
      <path d="M167 86H660" fill="none" stroke={dim} strokeWidth="4"/>
      <rect x={mix(160,630,arrive(ms,100,1200))} y="69" width="42" height="33" fill={accent}/>
      <text x="420" y="197" textAnchor="middle" fill={ink} fontSize="40">Подписка всё ещё открыта</text>
    </svg>:order.map((step,i)=><div key={step} style={{display:'flex',gap:24,alignItems:'baseline',borderBottom:`2px solid ${v2Theme.line}`,
      fontSize:focused?43:45,fontWeight:step===data.step?750:500,color:step===data.step?accent:dim,padding:'18px 4px'}}>
      <span style={{fontFamily:v2Theme.fontMono,fontSize:29}}>0{i+1}</span>{['Соединение','Подписка','Действие'][i]}</div>)}
    <p style={{fontSize:36,lineHeight:1.2,marginTop:31}}>{data.note}</p>
  </div>;
}
export function SlowNetwork({data,ms}:{data:Figure<'network'>;ms:number}){
  return <><svg width="100%" viewBox="65 320 1330 615" fill={ink}><Network time={data.clock+ms}/></svg>
    <div style={{fontSize:38,fontWeight:650,lineHeight:1.18,marginTop:16}}>{data.note}</div></>;
}
export function Treatment({data,ms}:{data:Figure<'levels'>;ms:number}){
  return <svg width="100%" viewBox="-20 -10 932 565" fill={ink} role="img" aria-label={data.note}><Diagram kind={data.level} ms={ms}/></svg>;
}
const questions=['Что случится после деплоя?','Кто отключит подписку после отзыва прав?','Где предел очереди для медленного клиента?'];
export function Interview({active,focused}:{active:number;focused:boolean}){
  return <div>{questions.map((q,i)=><div key={q} style={{display:'flex',gap:22,padding:'22px 0',borderBottom:`2px solid ${v2Theme.line}`,
    fontSize:focused?42:43,lineHeight:1.16,fontWeight:i===active?750:550,color:i<=active?ink:dim}}>
    <span style={{fontFamily:v2Theme.fontMono,fontSize:33,color:i===active?accent:dim}}>0{i+1}</span>{q}</div>)}</div>;
}
// This insert is the approved transparent CapCut mascot composited on the scene's graphite.
export function Mascot({at,note,ms,focused}:{at:number;note:string;ms:number;focused:boolean}){
  const active = ms<4150 ? 0 : ms<7800 ? 1 : 2;
  return <><Sequence from={Math.round(at*.03)} layout="none">
    <OffthreadVideo muted src={staticFile('generated/011-websocket/interview-clawd/clawd.mp4')}
      style={{width:'100%',height:476,objectFit:'contain',display:'block'}}/></Sequence>
    <div style={{fontSize:28,marginTop:8,color:accent}}>{note}</div>
    {focused ? <div style={{fontSize:47,lineHeight:1.15,fontWeight:750,marginTop:14}}>{questions[active]}</div> :
      <div style={{fontSize:29,lineHeight:1.28,marginTop:8}}>{questions.slice(0,active+1).map(q=><div key={q}>{q}</div>)}</div>}
    </>;
}
