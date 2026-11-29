import React from 'react';
import {arrive,easing,getV2Theme,mix,progress,SourceImage,v2Theme} from '@channel/motion-v2';
import {sources} from './sources';
import type {Reading} from './storyboard';

export function Article({reading,ms,focused}:{reading:Reading;ms:number;focused:boolean}) {
  const page=sources[reading.page];
  const marks=(reading.marks??[]).flatMap(i=>page.marks[i]??[]);
  const isScore=reading.page==='score';
  const maxX=Math.max(...marks.map(r=>r[0]+r[2]));
  const minX=Math.min(...marks.map(r=>r[0]));
  const center=marks.length?(maxX+minX)/2:page.width/2;
  const target=focused && marks.length ? Math.min(page.width,Math.max(page.width*.75,maxX-minX+46)):page.width;
  const width=isScore ? page.width : mix(page.width,target,progress(ms,160,900,easing.transform));
  const x=Math.max(0,Math.min(page.width-width,center-width/2));
  const tint=getV2Theme('signal').primary;
  const image='assets/011-websocket/'+page.asset;
  const highlight=arrive(ms,210,430);
  const viewBox=isScore ? '1038 36 352 300' : `${x} 0 ${width} ${page.height}`;
  const shot=<svg width="100%" style={{display:'block',height:isScore ? 468 : undefined,maxHeight:515,background:isScore?'white':undefined}} viewBox={viewBox}>
    <SourceImage src={image} x={0} y={0} width={page.width} height={page.height}/>
    {marks.map(([l,t,w,h],i)=><rect key={i} x={l} y={focused?t+h-2:t} width={w*highlight} height={focused?3:h}
      fill={tint} opacity={focused?1:.48} style={{mixBlendMode:focused?'normal':'multiply'}}/>)}
  </svg>;
  return <a href={page.url} target="_blank" rel="noreferrer" style={{display:'block',color:v2Theme.text,textDecoration:'none'}}>
    <div style={{fontSize:27,fontWeight:650,marginBottom:15}}>{page.publisher}{page.date?' · '+page.date:''}</div>
    {focused && <div lang="en" style={{fontSize:41,fontWeight:660,lineHeight:1.15,marginBottom:18}}>{reading.original}</div>}
    {shot}
    <div style={{background:v2Theme.surface,padding:'17px 21px 21px'}}>
      {!focused && <div lang="en" style={{fontSize:36,lineHeight:1.18,marginBottom:7}}>{reading.original}</div>}
      <div style={{fontSize:41,lineHeight:1.16,fontWeight:720}}>{reading.ru}</div>
    </div>
  </a>;
}
