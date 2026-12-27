import React from 'react';
import {codeTheme as t, getV2Theme, mix, SourceImage, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {half, shift, Worksheet} from '../../shared/Sql';

// InfoQ, Rafał Gancarz, 10 April 2024. The times measure publication to Apple and Google.
// https://www.infoq.com/news/2024/04/qcon-london-duolingo-super-bowl/
const highlights = [
  {at: 3450, x: 682, y: 80, width: 220},
  {at: 5000, x: 165, y: 545, width: 522},
  {at: 5670, x: 745, y: 545, width: 525},
  {at: 9620, x: 749, y: 132, width: 532},
  {at: 10000, x: 15, y: 185, width: 151},
] as const;

function Article({ms}: {ms: number}) {
  const scroll = shift(ms, 2830, 1300);
  const workers = shift(ms, 8710, 770);
  const focus = shift(ms, 4340, 380) - shift(ms, 12800, 540);
  const scale = 1720 / 1416;
  return <svg x={42} y={120} width={1720} height={780} overflow="hidden">
    <g transform={`translate(0 ${mix(61, -768, scroll)}) scale(${scale})`}>
      <svg width={1416} height={545} overflow="hidden">
        <SourceImage src="assets/014-price-tracker/duolingo-headline.webp" x={0} y={0} width={1416} height={872}/>
      </svg>
    </g>
    <g transform={`translate(0 ${mix(844, 15, scroll)}) scale(${scale})`}>
      <SourceImage src="assets/014-price-tracker/duolingo-results.webp" x={0} y={0} width={1416} height={612}/>
      <rect width={1416} height={405} fill={t.surface} opacity={focus * (1 - workers) * 0.65}/>
      <rect y={411} width={1416} height={201} fill={t.surface} opacity={focus * workers * 0.65}/>
      {highlights.map(({at, x, y, width}) => <rect key={at} x={x} y={y} height={41}
        width={width * shift(ms, at, 475)} fill={getV2Theme('signal').primary}
        style={{mixBlendMode: 'multiply'}} opacity={0.49}/>)}
    </g>
  </svg>;
}

function Summary({ms}: {ms: number}) {
  const stats = [
    ['4 млн', 'push-уведомлений', 2400],
    ['95% за 3,9 с', 'передано Apple и Google', 4960],
    ['5 000', 'обработчиков', 10200],
  ] as const;
  const finish = shift(ms, 13200, 560);
  return <g transform="translate(0 914)">
    <path d="M43 0 H1763" stroke={t.divider} strokeWidth={3}/>
    {stats.map(([value, name, at], i) => <g key={name} textAnchor="middle"
      transform={`translate(${half + (i - 1) * 578} 0)`} opacity={shift(ms, at, 450)}>
      <text y={103} fontSize={73} fontWeight={790} fill={t.primary}>{value}</text>
      <text y={177} fontSize={39} fontWeight={650}>{name}</text>
    </g>)}
    <text x={half} y={268} textAnchor="middle" opacity={finish} fontSize={43} fill={t.keyword} fontWeight={720}>
      99% уведомлений переданы за 5,7 секунды
    </text>
  </g>;
}

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  return <Insert {...props} mediaName="19-duolingo-push" label="Рассылка Duolingo во время Суперкубка">
    <Worksheet top={109} height={1222}>
      <text x={43} y={78} fontWeight={730} fontSize={43}>InfoQ   /   Duolingo   /   QCon London</text>
      <text x={1758} y={78} fontSize={39} textAnchor="end" fill={t.line}>10.04.2024</text>
      <Article ms={ms}/>
      <Summary ms={ms}/>
    </Worksheet>
  </Insert>;
};
export default Composition;
