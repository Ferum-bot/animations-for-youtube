import React from 'react';
import {easing, productionCanvas, progress, v2Theme} from '@channel/motion-v2';

type Passage = {
  readonly at: number;
  readonly lines: readonly [string] | readonly [string, string];
};

export const Translation: React.FC<{
  readonly timeMs: number;
  readonly source: string;
  readonly height?: number;
  readonly passages: readonly Passage[];
}> = ({timeMs, source, passages, height = 380}) => {
  const index = passages.findIndex(({at}, i) => timeMs >= at && timeMs < (passages[i + 1]?.at ?? Infinity));
  const current = passages[index];
  if (!current) return null;
  const next = passages[index + 1];
  const enter = progress(timeMs, current.at, current.at + 340);
  const exit = next ? progress(timeMs, next.at - 150, next.at, easing.transform) : 0;
  const panel = index === 0 ? enter : 1;

  return <g transform={`translate(0 ${productionCanvas.height - height + 26 * (1 - panel)})`} opacity={panel}>
    <rect width={productionCanvas.width} height={height} fill={v2Theme.background} />
    <g transform={`translate(0 ${(height - 380) / 2})`}>
      <text x={112} y={84} fontWeight={540} fontSize={42} fill={v2Theme.text} opacity={0.75}>
        {source} · смысловой перевод
      </text>
      <g opacity={enter * (1 - exit)}>
        {current.lines.map((line, i) => <text key={line} x={110}
          y={(current.lines.length === 1 ? 224 : 186) + i * 87} fontSize={72} fontWeight={640}>
          {line}
        </text>)}
      </g>
    </g>
  </g>;
};
