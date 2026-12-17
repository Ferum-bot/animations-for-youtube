import React from 'react';
import {easing, mix, progress, SourceImage, v2Theme} from '@channel/motion-v2';
import {height, sources, width} from './source';

export const Archive: React.FC<{readonly timeMs: number}> = ({timeMs}) => {
  const approach = progress(timeMs, 260, 3370, easing.transform);
  const scanWidth = mix(width, 1470, approach);
  const title = progress(timeMs, 2570, 3420, easing.transform);
  const date = progress(timeMs, 3510, 4160, easing.transform);
  const subject = progress(timeMs, 6040, 6780, easing.transform);

  return <>
    <SourceImage src={sources.manuscript} x={(width - scanWidth) / 2}
      y={mix(0, -196, approach)} width={scanWidth} height={scanWidth * 2840 / 1800} />
    <rect width={width} height={height} fill={v2Theme.background} opacity={title * 0.34} />
    <g transform={`translate(0 ${mix(height, 298, title)})`}>
      <SourceImage src={sources.title} x={0} y={0} width={width} height={624} />
      <rect x={346} y={506} width={320 * date} height={7} fill={v2Theme.primary}
        opacity={1 - 0.7 * subject} />
      <rect x={456} y={114} width={326 * subject} height={7} fill={v2Theme.primary} />
    </g>
  </>;
};
