import React from 'react';
import {easing, presenterSafeLayout, progress, SourceImage, v2Theme} from '@channel/motion-v2';
import {asset} from '../../shared/Source';

// Original embeds, clipped after the cited excerpt. The posts refer to the
// August 10 announcement, which predates the arXiv submission.
const posts = [
  // https://x.com/deedydas/status/2086877686996386092
  {name: 'deedy', start: 20050, height: 250, quote: '«Этот безумный результат Claude…»'},
  // https://x.com/davidturturean/status/2086874771975798985
  {name: 'turturean', start: 20820, height: 202, quote: '«Гипотеза Римана — к концу 2026 года»'},
  // https://x.com/mathandcobb/status/2086932663286333758
  {name: 'lozano', start: 21630, height: 396, quote: '«…это не доказало бы гипотезу Римана»'},
] as const;

const width = presenterSafeLayout.panelWidth;
const strip = 78;
const header = 80;
const gap = 18;

export const Reactions: React.FC<{readonly timeMs: number}> = ({timeMs}) => {
  const exit = progress(timeMs, 23200, 23650, easing.transform);
  const position = (start: number) => progress(timeMs, start, start + 350);
  return <g transform={`translate(${presenterSafeLayout.left} ${115 - exit * 22})`} opacity={1 - exit}>
    {posts.map(({name, start, height, quote}, index) => {
      const enter = position(start);
      const top = header + posts.slice(0, index).reduce((y, item) => y + item.height + strip + gap, 0);
      return <g key={name} transform={`translate(0 ${top + 44 * (1 - enter)})`} opacity={enter}>
        {index === 0 && <>
          <rect y={-header} width={width} height={header} fill={v2Theme.background} />
          <text x={30} y={-28} fontSize={34} fontWeight={600}>Анонс Anthropic · 10–11 августа · перевод фрагментов</text>
        </>}
        <SourceImage src={asset(name)} x={0} y={0} width={width} height={height} fit="cover" />
        <rect y={height} width={width} height={strip} fill={v2Theme.background} />
        <text x={29} y={height + 54} fontSize={43} fontWeight={650}>{quote}</text>
      </g>;
    })}
  </g>;
};
