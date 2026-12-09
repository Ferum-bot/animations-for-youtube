import React from 'react';
import {AbsoluteFill} from 'remotion';
import {codeTheme, mix, presence, PresenterPreview, progress, SceneStage, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {ink, page, quiet} from '../../shared/engine/Drawing';
import {Query} from './Query';
import {BM25, Votes} from './Ranking';

const media={photoSrc:'generated/012-reddit-search/query-ranking.jpg',audioSrc:'generated/012-reddit-search/query-ranking.wav'};

const Composition: React.FC<PreviewProps>=(props)=>{
  const {timeMs:t,endMs}=useSceneTime();
  const visible=presence(t,0,endMs,380);
  const title=t<31500?'GET posts-all/_search':t<76260?'Текстовая релевантность':'Текст и популярность';
  const queryOut=progress(t,31000,31500), bmIn=progress(t,31500,32000);
  const bmOut=progress(t,75800,76260), votesIn=progress(t,76260,76760);
  return <AbsoluteFill>
    <PresenterPreview {...props} media={media}/>
    <SceneStage label="Разбор запроса OpenSearch и его оценки" opacity={visible}>
      <g transform={`translate(368 ${415+mix(10,0,visible)})`}>
        <rect width={1824} height={730} rx={10} fill={page} stroke={codeTheme.line} strokeWidth={2.5}/>
        <text x={55} y={77} fill={ink} fontWeight={710} fontSize={49}>{title}</text>
        <text x={1760} y={73} textAnchor="end" fontFamily={codeTheme.fontMono} fontSize={32} fill={quiet}>rust borrow checker</text>
        <path d="M54 102 H1770" stroke={codeTheme.divider} strokeWidth={2}/>
        {queryOut<1 && <g opacity={1-queryOut}><Query t={t}/></g>}
        {bmIn>0 && bmOut<1 && <g opacity={bmIn*(1-bmOut)}><BM25 t={t}/></g>}
        {votesIn>0 && <g opacity={votesIn}><Votes t={t}/></g>}
      </g>
    </SceneStage>
  </AbsoluteFill>;
};
export default Composition;
