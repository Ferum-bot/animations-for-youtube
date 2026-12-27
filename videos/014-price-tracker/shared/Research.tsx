import React, {useId} from 'react';
import {SourceImage, codeTheme as t, getV2Theme, mix, useSceneTime, type SourceRect} from '@channel/motion-v2';
import {shift} from './Sql';

type Study = {
  source: string;
  image: string;
  width: number;
  height: number;
  passage: readonly SourceRect[];
  conclusion: string;
  detail: string;
  summaryAt: number;
  passageY?: number;
};

export function Research({source, image, width, height, passage, conclusion, detail, summaryAt, passageY = 453}: Study) {
  const {timeMs: ms} = useSceneTime();
  const id = useId();
  const scroll = shift(ms, 950, 1860);
  const focus = shift(ms, 2330, 660);
  const summary = shift(ms, summaryAt, 540);
  const page = <SourceImage src={`assets/014-price-tracker/${image}.webp`} x={0} y={0} width={width} height={height}/>;
  const centerY = passage.reduce((sum, line) => sum + line.y + line.height / 2, 0) / passage.length;
  const scale = 1840 / width;
  const offset = scroll * (centerY * scale - mix(passageY + 310, passageY, summary));
  return <svg x={80} y={40} width={1840} height={1360} overflow="hidden">
    <defs>
      <filter id={id + 'blur'}><feGaussianBlur stdDeviation={2.6 * focus / scale}/></filter>
      <clipPath id={id + 'cut'}>{passage.map(r => <rect key={r.y} {...r}/>)}</clipPath>
    </defs>
    <rect width={1840} height={1360} fill={t.surface}/>
    <text x={36} y={39} fontSize={27} fontWeight={550} fill={t.text}>{source}</text>
    <svg y={58} width={1840} height={1302} overflow="hidden">
      <g transform={`translate(0 ${-offset}) scale(${scale})`}>
        <g filter={`url(#${id}blur)`}>{page}</g>
        <g clipPath={`url(#${id}cut)`}>{page}</g>
        {passage.map((r, i) => <rect key={r.y} {...r} width={r.width * shift(ms, 2640 + 410 * i, 560)}
          fill={getV2Theme('signal').primary} opacity={0.48} style={{mixBlendMode: 'multiply'}}/>)}
      </g>
    </svg>
    <g transform={`translate(0 ${1010 + 42 * (1 - summary)})`} opacity={summary} textAnchor="middle">
      <rect width={1840} height={350} fill={t.surface}/>
      <path d="M0 0 H1840" stroke={t.divider} strokeWidth={4}/>
      <text x={920} y={150} fontSize={82} fontWeight={780} fill={t.primary}>{conclusion}</text>
      <text x={920} y={246} fontSize={46} fontWeight={610} fill={t.text}>{detail}</text>
    </g>
  </svg>;
}
