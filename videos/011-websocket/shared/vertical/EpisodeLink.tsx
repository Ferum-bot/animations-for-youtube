import React from 'react';
import {Img, staticFile} from 'remotion';
import {arrive, mix, v2Theme} from '@channel/motion-v2';

export type Platform = 'shorts' | 'tiktok';
const assets = 'assets/011-websocket/vertical';
const address = 'youtu.be/_1GidV1gwtQ';
const video = 'https://'+address;

export function EpisodeLink({platform, elapsed}: {platform: Platform; elapsed: number}) {
  const shorts = platform === 'shorts';
  const accent = v2Theme.text;
  const lift = arrive(elapsed, 0, 310);
  const pulse = (1 - Math.cos(Math.max(0, elapsed - 380) * Math.PI / 1050)) / 2;
  return <a href={video} target="_blank" rel="noreferrer" style={{position:'absolute', left:shorts ? 64 : 48,
    top:shorts ? 322 : 340,width:shorts ? 910 : 820,color:accent,textDecoration:'none',
    opacity:lift,transform:`translateY(${mix(18,0,lift)}px)`}}>
    <div style={{fontSize:39,fontWeight:650,marginBottom:28}}>Полный выпуск на YouTube</div>
    <Img src={staticFile(assets+'/episode.jpg')} style={{display:'block',width:'100%',aspectRatio:'16/9'}}/>
    <div style={{fontSize:shorts ? 60 : 55,lineHeight:1.12,fontWeight:800,letterSpacing:-2,marginTop:30}}>
      Расскажи это про WebSocket<br/>и получи оффер на 600К
    </div>
    {shorts ? <><div style={{display:'flex',alignItems:'center',gap:20,marginTop:44,fontSize:43,fontWeight:700}}>
      <svg width="63" height="77" viewBox="0 0 63 77" style={{transform:`translateY(${8*pulse}px)`}}>
        <path d="M31 6v55m-20-18 20 21 20-21" stroke={accent} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>Связанное видео под шортсом
    </div>
      <div style={{fontSize:32,marginLeft:83,marginTop:9}}>{address}</div>
    </> : <div style={{marginTop:42,fontSize:42,fontWeight:750}}>
      YouTube · @ma_popov<br/>
      <span style={{fontSize:34,fontWeight:550}}>{address}</span>
    </div>}
  </a>;
}
