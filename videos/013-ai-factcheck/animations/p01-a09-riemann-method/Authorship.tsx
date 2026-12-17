import React from 'react';
import {interpolateColors} from 'remotion';
import {easing, getV2Theme, presenterSafeLayout, productionCanvas, progress, v2Theme} from '@channel/motion-v2';
import {Source} from '../../shared/Source';

const emphasis = getV2Theme('signal').primary;

// Keep both English excerpts on the same baseline as the source switches.
export const Authorship: React.FC<{readonly timeMs: number}> = ({timeMs}) => {
  const change = progress(timeMs, 32600, 33100, easing.transform);
  const reveal = progress(timeMs, 27800, 28280);
  const word = progress(timeMs, 30500, 31200, easing.transform);
  const november = change >= 0.5;
  const accent = interpolateColors(word, [0, 1], [v2Theme.text, emphasis]);
  return <>
    {change < 1 && <Source name="arxiv" timeMs={timeMs} view={[0, 0, 1050]}
      move={{from: 26100, to: 27800, destination: [0, 238, 790]}}
      underlines={[[24600, 25100, 103, 102, 75, 2], [27800, 28500, 159, 446, 239, 1.7]]}
      highlights={[[30450, 31100, 257, 429.5, 82, 16]]} />}
    {timeMs >= 32100 && <g opacity={change}>
      <Source name="remark" timeMs={timeMs} view={[116, 6, 380]}
        highlights={[[33250, 34050, 220, 96.5, 98, 12]]} />
    </g>}
    <g opacity={reveal} transform={`translate(0 ${1000 + 34 * (1 - reveal)})`}>
      <rect width={productionCanvas.width} height={440} fill={v2Theme.background} />
      <g opacity={Math.abs(1 - 2 * change)}>
        <text x={110} y={90} fontSize={44} fontWeight={540} opacity={0.78}>
          {november ? '20 ноября 2026 · Левент Альпёге' : '13 августа 2026 · arXiv 2608.13637v1'}
        </text>
        <text x={106} y={225} fontSize={104} fontWeight={680}>
          {november ? <tspan fill={emphasis}>working with Claude</tspan> :
            <>Proof discovered <tspan fill={accent}>autonomously</tspan> by Claude</>}
        </text>
        <text x={110} y={324} fontSize={58} fontWeight={550}>
          {november ? 'Перевод · работая вместе с Claude' : 'Перевод · Claude самостоятельно нашёл доказательство'}
        </text>
      </g>
    </g>
  </>;
};

// The biography is expanded via the author's own “levent!!!” link.
export const Profile: React.FC<{readonly timeMs: number}> = ({timeMs}) => {
  const width = presenterSafeLayout.panelWidth;
  return <svg x={presenterSafeLayout.left} y={108} width={width} height={1224} overflow="hidden">
    <Source name="profile" timeMs={timeMs} viewportWidth={width} view={[0, 0, 540]}
      move={[
        {from: 40200, to: 41400, destination: [0, 412, 540]},
        {from: 47400, to: 48600, destination: [0, 1936, 540]},
        {from: 50000, to: 51100, destination: [0, 2180, 540]},
      ]}
      highlights={[
        [39000, 39600, 7, 7, 199, 39],
        [44500, 45050, 58, 474, 69, 21],
        [48600, 49250, 166, 2002, 178, 20],
      ]}
      underlines={[
        [44700, 45300, 8, 496, 118, 2.5],
        [49700, 50100, 8, 2223, 55, 2.5],
      ]} />
  </svg>;
};
