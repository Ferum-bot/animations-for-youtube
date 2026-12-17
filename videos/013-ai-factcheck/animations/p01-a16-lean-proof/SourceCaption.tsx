import React from 'react';
import {productionCanvas, progress, v2Theme} from '@channel/motion-v2';

type Props = {
  readonly timeMs: number;
  readonly at: number;
  readonly source: string;
  readonly children: React.ReactNode;
};

export const SourceCaption: React.FC<Props> = ({timeMs, at, source, children}) => {
  const panel = progress(timeMs, at, at + 360);
  return <g transform={`translate(0 ${950 + 26 * (1 - panel)})`} opacity={panel}>
    <rect width={productionCanvas.width} height={490} fill={v2Theme.background} />
    <text x={110} y={105} fontSize={46} fontWeight={540} opacity={0.78}>{source}</text>
    {children}
  </g>;
};
