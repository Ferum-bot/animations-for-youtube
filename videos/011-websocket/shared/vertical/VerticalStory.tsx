import React from 'react';
import {AbsoluteFill, Freeze,Sequence,useVideoConfig} from 'remotion';
import {arrive,useSceneTime,useV2Font,v2Theme} from '@channel/motion-v2';
import {EpisodeLink,type Platform} from './EpisodeLink';
import {Article} from './Article';
import {cameraHeight, PresenterBand} from './PresenterBand';
import {Access,Bars,Code,Interview,Mascot,Queue,SlowNetwork,Treatment} from './EngineeringFigures';
import {Exchange,Route,Tcp,Timer} from './ProtocolFigures';
import type {Beat,Edit,Illustration} from './storyboard';

function Visual({data,ms,focused,at}:{data:Illustration;ms:number;focused:boolean;at:number}) {
  switch(data.kind){
    case 'source':return <Article reading={data} ms={ms} focused={focused}/>;
    case 'timer':return <Timer data={data} ms={ms} focused={focused}/>;
    case 'route':return <Route data={data} ms={ms} focused={focused}/>;
    case 'tcp':return <Tcp data={data} ms={ms} focused={focused}/>;
    case 'exchange':return <Exchange data={data} ms={ms} focused={focused}/>;
    case 'queue':return <Queue data={data} ms={ms} focused={focused}/>;
    case 'bars':return <Bars data={data} ms={ms} focused={focused}/>;
    case 'code':return <Code data={data} ms={ms} focused={focused}/>;
    case 'access':return <Access data={data} ms={ms} focused={focused}/>;
    case 'network':return <SlowNetwork data={data} ms={ms}/>;
    case 'levels':return <Treatment data={data} ms={ms}/>;
    case 'questions':return <Interview active={data.active} focused={focused}/>;
    case 'mascot':return <Mascot at={at} note={data.note} ms={ms} focused={focused}/>;
  }
}

export function VerticalStory({edit,beats,platform}:{edit:Edit;beats:readonly [Beat,...Beat[]];platform:Platform}) {
  useV2Font();
  const {timeMs}=useSceneTime();
  const {width,fps}=useVideoConfig();
  const focused=platform==='tiktok';
  const panel=focused?840:944;
  const left=focused?46:60;
  const ending=edit.speechMs+edit.holdMs;
  const beat=beats.filter(b=>b.at<=timeMs).at(-1)??beats[0];
  const visual=focused?(beat.tiktok??beat.show):beat.show;
  const caption=edit.captions.filter(c=>c.at<=timeMs).at(-1);
  const closingMascot = visual.kind==='mascot' ? arrive(timeMs,edit.speechMs,350) : 0;
  const title=timeMs<2250?(focused?edit.hook:edit.title):beat.title;
  return <AbsoluteFill style={{background:v2Theme.background}}>
    <div style={{position:'absolute',width:1080,height:1920,overflow:'hidden',transformOrigin:'top left',
      transform:`scale(${width/1080})`,fontFamily:v2Theme.fontSans,color:v2Theme.text}}>
      {timeMs<ending ? <>
        <Sequence durationInFrames={Math.round(ending*fps/1000)} layout="none">
          <Freeze frame={Math.max(0,Math.round(edit.speechMs*fps/1000)-1)} active={timeMs>=edit.speechMs}>
            <PresenterBand slug={edit.slug} opacity={1-closingMascot}/>
          </Freeze>
        </Sequence>
        {caption && timeMs<edit.speechMs && <div style={{position:'absolute',bottom:1920-cameraHeight+18,left,
          maxWidth:panel-26,fontSize:42,fontWeight:650,lineHeight:1.25,padding:'10px 20px 13px',background:v2Theme.surface,borderRadius:8}}>{caption.text}</div>}
        <div style={{position:'absolute',top:cameraHeight-500*closingMascot,left,width:panel,paddingTop:24,opacity:1-arrive(timeMs,ending-150,150)}}>
          <div style={{fontSize:focused?53:57,lineHeight:1.1,fontWeight:800,letterSpacing:-2,marginBottom:23}}>{title}</div>
          <Visual data={visual} ms={Math.max(0,timeMs-beat.at)} focused={focused} at={beat.at}/>
        </div>
      </>:<EpisodeLink platform={platform} elapsed={timeMs-ending}/>}
    </div>
  </AbsoluteFill>;
}
