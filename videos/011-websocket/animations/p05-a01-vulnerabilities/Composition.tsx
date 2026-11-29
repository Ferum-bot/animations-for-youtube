import React, {useId} from 'react';
import {arrive, getV2Theme, SourceImage, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {AccessSourceStage} from '../../shared/AccessSourceStage';
import {chapterColors as colors} from '../../shared/chapterColors';
import {publications} from './publications';

const width = 1460;
const accent = getV2Theme('signal').primary;
const list = <g>
  <text x={52} y={92} fontSize={62} fontWeight={700}>Уязвимости WebSocket</text>
  {publications.map((source, index) => (
    <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
      <g transform={`translate(0 ${125 + index * 142})`}>
        <path d="M52 0H1408" stroke={colors.text} strokeWidth={2} opacity={0.26}/>
        <SourceImage src={source.image} x={52} y={15} width={243} height={112} fit="cover"/>
        <text x={324} y={48} fontSize={39} fontWeight={700}>{source.publisher}</text>
        <text x={1408} y={46} textAnchor="end" fontSize={29} opacity={0.82}>{source.date}</text>
        {source.title.map((line, i) => (
          <text key={line} x={324} y={91 + 35 * i} fontSize={32} fontWeight={470}>{line}</text>
        ))}
      </g>
    </a>
  ))}
</g>;

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs} = useSceneTime();
  const blurId = useId();
  const focus = arrive(timeMs, 3970, 360);
  const quietDeath = arrive(timeMs, 4100, 220);
  const deadConnections = arrive(timeMs, 5140, 220);
  return <AccessSourceStage {...props} label="Уязвимости и мёртвые соединения" audio="summary-vulnerabilities">
    <g fill={colors.text}>
      <rect width={width} height={1440} fill={colors.background}/>
      <defs>
        <filter id={blurId} filterUnits="userSpaceOnUse" x={0} y={0} width={width} height={1440}>
          <feGaussianBlur stdDeviation={14 * focus}/>
        </filter>
      </defs>
      <g opacity={1 - 0.78 * focus} filter={focus > 0 ? `url(#${blurId})` : undefined}>
        {list}
      </g>
      <g transform="translate(68 0)" fontWeight={700} letterSpacing={-3} pointerEvents="none">
        <text y={674} fontSize={162} opacity={quietDeath}>Тихая смерть</text>
        <g fill={accent} fontSize={118} opacity={deadConnections}>
          <text y={832}>Мёртвые соединения</text>
        </g>
      </g>
    </g>
  </AccessSourceStage>;
};

export default Composition;
