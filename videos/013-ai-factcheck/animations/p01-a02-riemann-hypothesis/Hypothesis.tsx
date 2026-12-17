import React, {useId} from 'react';
import {easing, progress, SourceImage, v2Theme} from '@channel/motion-v2';
import {height, sources, width} from './source';

// The Clay page is captured at a 520 CSS pixel viewport, 3x density.
// Keep the original masthead stationary while the definition moves into view.
const scrollDistance = 400;
const page = <SourceImage src={sources.clay} x={0} y={0} width={width} height={height} />;

export const Hypothesis: React.FC<{readonly timeMs: number}> = ({timeMs}) => {
  const masthead = useId();
  const scroll = progress(timeMs, 9820, 10820, easing.transform);
  const zeros = progress(timeMs, 10820, 11680, easing.transform);
  const numbers = progress(timeMs, 11680, 12400, easing.transform);
  const realPart = progress(timeMs, 14920, 15580, easing.transform);
  const half = progress(timeMs, 16040, 16540, easing.transform);
  const reveal = progress(timeMs, 10100, 10820);

  return <svg width={width} height={height} overflow="hidden">
    <defs>
      <clipPath id={masthead}>
        <rect width={width} height={118} />
        {/* The menu button extends below the navigation bar. */}
        <rect x={872} y={62} width={88} height={88} />
      </clipPath>
    </defs>
    <g transform={`translate(0 ${-scrollDistance * scroll})`}>
      {page}
      <rect x={286} y={1072} width={685 * zeros} height={6} fill={v2Theme.text} />
      <rect x={64} y={1140} width={562 * numbers} height={6} fill={v2Theme.text} />
      <rect x={638} y={1140} width={242 * realPart + 56 * half} height={6} fill={v2Theme.text} />
      <g transform={`translate(0 ${height})`}>
        <rect width={width} height={scrollDistance} fill={v2Theme.background} />
        <g opacity={reveal}>
          <text x={64} y={70} fontSize={32} fontWeight={550} fill={v2Theme.muted}>Институт Клэя · смысловой перевод</text>
          <text x={64} y={152} fontWeight={650} fontSize={53}>Все нетривиальные нули</text>
          <text x={64} y={221} fontWeight={650} fontSize={53}>дзета-функции лежат на прямой</text>
          <text x={64} y={330} fontWeight={700} fontSize={94}>Re(s) = ½</text>
          <rect x={64} y={355} width={451 * half} height={9} fill={v2Theme.primary} />
        </g>
      </g>
    </g>
    <g clipPath={`url(#${masthead})`}>{page}</g>
  </svg>;
};
