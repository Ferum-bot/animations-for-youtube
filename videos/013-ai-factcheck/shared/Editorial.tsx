import React from 'react';
import {getV2Theme, presenterSafeLayout, productionCanvas, progress, v2Theme} from '@channel/motion-v2';

export type TimeProps = {readonly timeMs: number};
export const accent = getV2Theme('signal').primary;

export const Margin: React.FC<{
  readonly height: number;
  readonly children: React.ReactNode;
}> = ({height, children}) => <svg x={presenterSafeLayout.left} y={(productionCanvas.height - height) / 2}
  width={presenterSafeLayout.panelWidth} height={height} overflow="hidden">
  <rect width="100%" height="100%" fill={v2Theme.background} />
  {children}
</svg>;

type CaptionProps = TimeProps & {
  readonly at: number;
  readonly until?: number;
  readonly credit: string;
  readonly lines: readonly [string] | readonly [string, string] | readonly [string, string, string];
};

export const Caption: React.FC<CaptionProps> = ({timeMs, at, until, credit, lines}) => {
  const enter = progress(timeMs, at, at + 360);
  const leave = until === undefined ? 0 : progress(timeMs, until - 320, until);
  if (!enter || leave === 1) return null;
  const height = 206 + lines.length * 86;
  return <g opacity={enter * (1 - leave)} transform={`translate(0 ${productionCanvas.height - height + 24 * (1 - enter)})`}>
    <rect width={productionCanvas.width} height={height} fill={v2Theme.background} />
    <text x={110} y={85} fontWeight={540} fontSize={43} opacity={0.76}>{credit}</text>
    {lines.map((text, i) => <text key={text} x={108} y={186 + i * 86} fontSize={72} fontWeight={640}>{text}</text>)}
  </g>;
};
