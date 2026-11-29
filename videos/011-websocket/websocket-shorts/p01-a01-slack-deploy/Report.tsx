import React from 'react';
import {easing, getV2Theme, mix, progress, SourceImage, v2Theme} from '@channel/motion-v2';

const page = 'assets/011-websocket/vertical/slack-status.webp';
const report = 'https://slack-status.com/2017-10-31';
const paper = getV2Theme('paper');
type Rect = readonly [x:number, y:number, width:number, height:number];
// DOM Range client rectangles, measured on the original Slack Status page at 410 CSS px.
const phrases = {
  deploy: {y:270, rects:[[42,382,209,21]], en:'routine internal deployment', ru:'обычная внутренняя выкладка'},
  outage: {y:245, rects:[[286,334,79,21],[42,358,131,21]], en:'Slack went down for all users', ru:'Slack перестал работать у всех'},
  reconnect: {y:350, rects:[[349,430,24,21],[42,454,194,21]], en:'left them unable to reconnect', ru:'они не смогли подключиться снова'},
  restore: {y:450, rects:[[247,550,143,21],[42,574,246,21]], en:'standard rate limits to allow for gradual reconnection', ru:'ограничили частоту переподключений'},
} as const satisfies Record<string,{y:number;rects:readonly Rect[];en:string;ru:string}>;
type Phrase = keyof typeof phrases;

export function Report({time, width, tiktok, recovery=false}: {time:number;width:number;tiktok:boolean;recovery?:boolean}) {
  const beats: readonly {at:number;phrase:Phrase}[] = recovery ? [{at:0,phrase:'restore'}] :
    [{at:2280,phrase:'deploy'},{at:5050,phrase:'outage'},{at:9000,phrase:'reconnect'}];
  const index = beats.filter(beat=>beat.at<=time).length-1;
  const beat = beats[index];
  const quote = beat && phrases[beat.phrase];
  const previous = beats[index-1];
  const initialScroll = previous ? phrases[previous.phrase].y : 0;
  const scroll = beat ? mix(initialScroll,
    recovery ? 110 : phrases[beat.phrase].y, progress(time,beat.at,beat.at+660,easing.transform)) : 0;
  const height = recovery ? 1780 : tiktok ? 515 : 588;
  const marker = beat ? progress(time,beat.at+400,beat.at+940) : 0;
  return <a href={report} target="_blank" rel="noreferrer" style={{display:'block',width,position:'relative',color:'inherit',textDecoration:'none'}}>
    <div style={{fontSize:32,fontWeight:650,padding:recovery ? '36px 46px 20px' : '0 0 14px',color:v2Theme.text}}>
      {recovery && <div style={{fontSize:60,lineHeight:1.15,marginBottom:8}}>Как Slack вернул клиентов</div>}
      Slack Status · 31 октября 2017</div>
    <svg width={width} height={height} viewBox={`0 0 410 ${height*410/width}`} style={{display:'block',background:'white'}}>
      <g transform={`translate(0 ${-scroll})`}>
        <SourceImage src={page} x={0} y={0} width={410} height={2012/2.6}/>
        {quote?.rects.map(([x,y,w,h],i)=><rect key={i} x={x} y={tiktok ? y+h-3 : y}
          width={w*marker} height={tiktok ? 3 : h} fill={tiktok ? paper.primary : '#ffdb64'}
          style={{mixBlendMode:'multiply'}}/>)}
      </g>
    </svg>
    {quote && <div style={{...(recovery && {position:'absolute',top:1490,left:0,right:0,
      paddingRight:tiktok ? 180 : 46}),paddingTop:16,paddingBottom:20,paddingLeft:recovery ? 46 : 22,
      background:v2Theme.surface,lineHeight:1.22}}>
      <div style={{fontSize:30,fontWeight:520,color:v2Theme.text}} lang="en">{quote.en}</div>
      <div style={{fontSize:37,marginTop:7,fontWeight:750,color:v2Theme.text}}>{quote.ru}</div>
    </div>}
  </a>;
}
