import React from 'react';
import {easing, getV2Theme, mix, productionCanvas, progress, SourceImage, v2Theme} from '@channel/motion-v2';
import {Source} from '../../shared/Source';
import {imagePath, pages} from './pages';

const {width, height} = productionCanvas;

const PageIndex: React.FC = () => <>
  <text x={105} y={97} fontSize={52} fontWeight={650}>alpo.ge/remark.pdf</text>
  <text x={width - 100} y={94} fontSize={44} textAnchor="end" fontWeight={530}>Левент Альпёге · 20 ноября 2026</text>
  {[1, 2, 3, 4].map((number, i) => <g key={number} transform={`translate(0 ${190 + i * 294})`}>
    {i === 0 && <rect x={101} y={-7} width={198} height={252} fill={v2Theme.primary} />}
    <SourceImage src={imagePath(`thumb-${number}`)} x={108} y={0} width={184} height={238} />
    <text x={325} y={132} fontSize={38} fontWeight={600} opacity={i === 0 ? 1 : 0.6}>{number}</text>
  </g>)}
</>;

const ArchiveLinks: React.FC<{readonly timeMs: number}> = ({timeMs}) => {
  const reveal = progress(timeMs, 12800, 13280);
  const accent = getV2Theme('signal').primary;
  return <g transform={`translate(0 ${975 + 28 * (1 - reveal)})`} opacity={reveal}>
    <rect width={width} height={465} fill={v2Theme.background} />
    <text x={110} y={109} fontSize={48} fontWeight={560}>Сноска 1 · alpo.ge</text>
    <text x={106} y={231} fontSize={91} fontFamily={v2Theme.fontMono}>
      lean.tar.gz.<tspan fill={accent}>part01</tspan> … lean.tar.gz.<tspan fill={accent}>part14</tspan>
    </text>
    <text x={110} y={350} fontSize={72} fontWeight={660} opacity={progress(timeMs, 14380, 14820)}>
      14 частей одного архива
    </text>
  </g>;
};

export const Footnote: React.FC<{readonly timeMs: number}> = ({timeMs}) => {
  const zoom = progress(timeMs, 4030, 5460, easing.transform);
  const left = mix(420, 0, zoom);
  const top = mix(145, 0, zoom);
  const focus = progress(timeMs, 9140, 9660, easing.transform) *
    (1 - progress(timeMs, 11140, 11550, easing.transform));

  return <>
    {zoom < 1 && <>
      <rect width={width} height={height} fill={v2Theme.background} />
      <g opacity={1 - progress(timeMs, 3910, 4220)}><PageIndex /></g>
    </>}
    <svg x={left} y={top} width={width - left} height={height - top} overflow="hidden">
      <Source name={pages.first} timeMs={timeMs} viewportWidth={width - left} view={[62, 0, 488]}
        move={[
          {from: 4030, to: 5460, destination: [116, 22, 380]},
          {from: 9140, to: 9950, destination: [303, 51, 180]},
          {from: 10730, to: 11500, destination: [116, 22, 380]},
          {from: 11500, to: 12780, destination: [116, 574, 380]},
        ]}
        highlights={[
          [5650, 6040, 148, 96.5, 72, 12, 8780],
          [6100, 6650, 220, 96.5, 100, 12, 8780],
          [6890, 7510, 320, 96.5, 158, 12, 8780],
          [7510, 7870, 133, 109, 57, 11, 8780],
        ]}
        underlines={[[13200, 13660, 262.5, 678, 28, 1.4], [14400, 15020, 420, 678, 28, 1.4]]}>
        {/* Keep the printed superscript and the PDF's own link outline visible. */}
        {focus > 0 && <g opacity={focus}>
          <path d="M0 0H612V792H0Z M376 93H409V110H376Z" fillRule="evenodd"
            fill={v2Theme.background} opacity={0.62} />
          <path d="M379 110H406" stroke={v2Theme.primary} strokeWidth={1.3} />
        </g>}
      </Source>
    </svg>
    {timeMs >= 12700 && <ArchiveLinks timeMs={timeMs} />}
  </>;
};
