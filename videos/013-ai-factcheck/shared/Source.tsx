import React from 'react';
import {easing, getV2Theme, mix, productionCanvas, progress, SourceImage, v2Theme} from '@channel/motion-v2';

// Crops retain source coordinates in PDF points (8 px/pt) or browser CSS pixels.
// https://arxiv.org/abs/2608.13637v1 and https://arxiv.org/pdf/2608.13637v1#page=1
// https://arxiv.org/pdf/1802.10521#page=1 and #page=9
// https://terrytao.wordpress.com/2026/11/20/unforced-euler-singularity-unforced-navier-stokes-singularity-and-the-generalized-riemann-hypothesis/
// https://alpo.ge/remark.pdf#page=1
// https://math.mit.edu/~drew/grh/ (y relative to the capture beginning at CSS y=3724)
// https://www.anthropic.com/research/riemann-zeta (1160 CSS px, 3x)
// https://alpo.ge/remark.pdf#page=1 (third paragraph)
// https://alpo.ge/ (expanded biography at 540 CSS px, 2x)
const method = {
  report: [0, 0, 1160, 3740],
  profile: [0, 0, 540, 2850],
  paragraph: [96, 120, 420, 316],
} as const;

const crops = {
  ...method,
  arxiv: [0, 0, 1050, 720],
  august: [54, 40, 504, 380],
  pratt: [54, 40, 504, 300],
  theorem: [40, 250, 532, 340],
  tao: [0, 110, 1040, 620],
  remark: [96, 0, 420, 300],
  scope: [0, 60, 1100, 580],
} as const;

export type SourceRegion = {
  readonly src: string;
  readonly bounds: readonly [left: number, top: number, width: number, height: number];
};

type View = readonly [left: number, top: number, width: number];
type Stroke = readonly [startMs: number, endMs: number, left: number, top: number, width: number, height: number, clearMs?: number];
type Move = {readonly from: number; readonly to: number; readonly destination: View};

export const asset = (name: string) => {
  const folder = name in method ? 'riemann-method' : 'riemann-papers';
  return `assets/013-ai-factcheck/${folder}/${name}.webp`;
};

const marker = getV2Theme('signal').primary;

export const Source: React.FC<{
  readonly name: keyof typeof crops | SourceRegion;
  readonly children?: React.ReactNode;
  readonly timeMs: number;
  readonly view: View;
  readonly move?: Move | readonly Move[];
  readonly viewportWidth?: number;
  readonly highlights?: readonly Stroke[];
  readonly underlines?: readonly Stroke[];
}> = ({name, timeMs, view, move, highlights, underlines, viewportWidth = productionCanvas.width, children}) => {
  const {src, bounds} = typeof name === 'string' ? {src: asset(name), bounds: crops[name]} : name;
  const [x, y, width, height] = bounds;
  const moves = !move ? [] : 'from' in move ? [move] : move;
  let [left, top, windowWidth] = view;
  for (const {from, to, destination} of moves) {
    if (timeMs < from) break;
    const travel = progress(timeMs, from, to, easing.transform);
    left = mix(left, destination[0], travel);
    top = mix(top, destination[1], travel);
    windowWidth = mix(windowWidth, destination[2], travel);
  }
  const scale = viewportWidth / windowWidth;

  const strokes = (items: readonly Stroke[]) => items.map(([from, to, sx, sy, w, h, clear]) =>
    <rect key={from} x={sx} y={sy} width={w * progress(timeMs, from, to, easing.transform)} height={h}
      opacity={clear === undefined ? 1 : 1 - progress(timeMs, clear, clear + 460, easing.transform)} />);

  return <g transform={`scale(${scale}) translate(${-left} ${-top})`}>
    <SourceImage src={src} x={x} y={y} width={width} height={height} />
    {highlights && <g style={{mixBlendMode: 'multiply'}} fill={marker} opacity={0.67}>{strokes(highlights)}</g>}
    {underlines && <g fill={v2Theme.primary}>{strokes(underlines)}</g>}
    {children}
  </g>;
};
