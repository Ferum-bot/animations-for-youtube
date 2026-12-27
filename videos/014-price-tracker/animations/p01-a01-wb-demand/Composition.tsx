import React, {useId} from 'react';
import {
  SourceImage, codeTheme, easing, getV2Theme, mix, progress, useSceneTime,
  type PreviewProps, type SourceRect,
} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';

// SelSup, 22 May 2026. Capture at 826 CSS pixels, DPR 2.5.
// https://selsup.ru/blog/konkurentsiya-na-wildberries-chislo-kartochek-vyroslo-do-198-mln-a-prodavtsov-s-zakazami-stalo-menshe/
const screenshot = <SourceImage src="assets/014-price-tracker/selsup-wb.webp"
  x={0} y={0} width={826} height={1800} />;
const passage = [
  {x: 17, y: 1352, width: 491, height: 23},
  {x: 17, y: 1383, width: 521, height: 23},
] as const satisfies readonly SourceRect[];
const marker = getV2Theme('signal').primary;
const width = 1840;
const height = 1302;
const label = 'SelSup   /   Конкуренция на Wildberries   /   22.05.2026';

const Composition: React.FC<PreviewProps> = (props) => {
  const {timeMs} = useSceneTime();
  const id = useId();
  const scroll = progress(timeMs, 940, 2610, easing.transform);
  const focus = progress(timeMs, 2240, 3080, easing.transform);
  const scale = mix(width / 826, 3.14, focus);
  const scrollY = scroll * (1379 - height / (2 * scale));

  return <Insert {...props} mediaName="wb-demand" label={label}>
    <defs>
      <filter id={id + '-soft'}><feGaussianBlur stdDeviation={2.8 * focus / scale} /></filter>
      <clipPath id={id + '-focus'}>
        {passage.map(line => <rect key={line.y} {...line} />)}
      </clipPath>
    </defs>
    <svg x={80} y={40} width={width} height={height + 58} overflow="hidden">
      <rect width={width} height={height + 58} fill="white" />
      <rect width={width} height={58} fill={codeTheme.surface} />
      <text x={36} y={39} fill={codeTheme.text} fontSize={27} fontWeight={550}>{label}</text>
      <svg y={58} width={width} height={height} overflow="hidden">
        <g transform={`translate(${48 * focus} 0) scale(${scale}) translate(0 ${-scrollY})`}>
          <g filter={`url(#${id}-soft)`}>{screenshot}</g>
          <g clipPath={`url(#${id}-focus)`}>{screenshot}</g>
          {passage.map((line, index) => {
            const start = 2600 + index * 480;
            const reveal = progress(timeMs, start, start + 530, easing.transform);
            return <rect key={line.y} {...line} width={line.width * reveal} fill={marker}
              opacity={0.45} style={{mixBlendMode: 'multiply'}} />;
          })}
        </g>
      </svg>
    </svg>
  </Insert>;
};

export default Composition;
