import React from 'react';
import {AbsoluteFill, Sequence, useVideoConfig} from 'remotion';
import {arrive, mix, useSceneTime, useV2Font, v2Theme} from '@channel/motion-v2';
import {EpisodeLink, type Platform} from '../../shared/vertical/EpisodeLink';
import {ConnectionMap, RequestStack} from './Reconnect';
import {Report} from './Report';
import {cameraHeight, PresenterBand} from '../../shared/vertical/PresenterBand';

const captions: readonly (readonly [number,string])[] = [
  [140,'Представили? А вот Слаку'],[1840,'31 октября 2017 года'],[3460,'и представлять не нужно.'],
  [4880,'Это их P0 продакшн-инцидент,'],[6740,'который повлиял практически'],[8110,'на всех пользователей.'],
  [9650,'Это классический self-DDoS.'],[12130,'Каждый перезапуск WebSocket-сервера'],
  [14100,'рвёт все его соединения в одну секунду.'],[16190,'Клиенты возвращаются толпой,'],
  [18100,'и каждый приходит с самым дорогим запросом.'],[20650,'Установка соединения,'],
  [21970,'проверка прав,'],[23100,'загрузка изначального состояния.'],
  [25470,'Сервис получает DDoS'],[26730,'от собственных пользователей.'],
];
const recoveryAt=28200;
const endingAt=31600;

export function SlackDeploy({platform}: {platform:Platform}) {
  useV2Font();
  const {timeMs:time} = useSceneTime();
  const {width} = useVideoConfig();
  const shorts = platform==='shorts';
  const left = shorts ? 62 : 46;
  const panel = shorts ? 942 : 829;
  const diagram = time>=12200 && time<recoveryAt;
  const recovery = time>=recoveryAt;
  const caption = captions.filter(([at])=>at<=time).at(-1)?.[1];
  const title = diagram ?
    (shorts ? 'Что происходит при рестарте' : 'Цена переподключения') :
    (shorts ? 'Как деплой положил Slack' : 'Выкатили релиз. Чат пропал.');
  return <AbsoluteFill style={{background:v2Theme.background}}>
    <div style={{position:'absolute',width:1080,height:1920,overflow:'hidden',transformOrigin:'top left',
      transform:`scale(${width/1080})`,fontFamily:v2Theme.fontSans,color:v2Theme.text}}>
      <Sequence durationInFrames={846} layout="none">
        <PresenterBand slug="slack-deploy"/>
      </Sequence>
      {time<endingAt ? <div style={{opacity:1-arrive(time,endingAt-130,130)}}>
        {recovery ? <Report tiktok={!shorts} width={1080} time={time-recoveryAt} recovery/> :
          <div style={{position:'absolute',top:cameraHeight,left,width:panel,paddingTop:21}}>
            <div style={{fontSize:shorts ? 58 : 54,fontWeight:800,letterSpacing:-2,lineHeight:1.12,marginBottom:20}}>{title}</div>
            <div style={{transform:`translateY(${diagram ? mix(14,0,arrive(time,12200,300)) : 0}px)`}}>
              {diagram ? shorts ? <ConnectionMap time={time}/> : <RequestStack time={time}/> :
                <Report tiktok={!shorts} width={panel} time={time}/>}
            </div>
          </div>}
        {!recovery && caption && <div style={{position:'absolute',bottom:1920-cameraHeight+18,left,
          maxWidth:panel-24,fontSize:42,fontWeight:650,lineHeight:1.28,padding:'10px 20px 13px',
          background:v2Theme.surface,color:v2Theme.text,borderRadius:8}}>{caption}</div>}
      </div> : <EpisodeLink platform={platform} elapsed={time-endingAt}/>}
    </div>
  </AbsoluteFill>;
}

export default function Composition() { return <SlackDeploy platform="shorts"/>; }
