import React from 'react';
import {CodeEditor, codeTheme, easing, editorLayout, mix, progress, useSceneTime} from '@channel/motion-v2';

// Same editor and webcam clearance as the API insert.
const scale = 1.22;
const center = 1008;
const width = editorLayout.widths.standard * scale;
export const half = width / 2;

type Interval = readonly [fromMs: number, untilMs: number];
type Row = readonly [sql: string, ...focus: Interval[]];

export const shift = (ms: number, at: number, duration = 360) =>
  progress(ms, at, at + duration, easing.transform);

export function listingHeight(count: number) {
  const {firstBaseline, lineHeight, bottomPadding, focusReserve} = editorLayout;
  return (firstBaseline + (count - 1) * lineHeight + bottomPadding + focusReserve) * scale;
}

type Detail = {readonly at: number; readonly height: number; readonly content: React.ReactNode};

export function Sql({rows, detail}: {rows: readonly Row[]; detail?: Detail}) {
  const {timeMs} = useSceneTime();
  const lines = rows.map(([text, ...ranges], index) => ({
    text, field: String(index),
    strength: Math.max(0, ...ranges.map(([start, end]) =>
      shift(timeMs, start, 260) * (1 - shift(timeMs, end, 260)))),
  }));
  const lift = detail ? detail.height / 2 * shift(timeMs, detail.at, 760) : 0;
  return <g transform={`translate(0 ${-lift})`}>
    <g transform={`translate(${center - 1280} 0)`}>
      <CodeEditor layout="standard" scale={scale} lines={lines}
        fieldStrength={index => lines[Number(index)]?.strength ?? 0}/>
    </g>
    {detail && timeMs > detail.at + 380 && <g opacity={shift(timeMs, detail.at + 380)}>
      <Worksheet top={720 + listingHeight(rows.length) / 2} height={detail.height}>
        {detail.content}
      </Worksheet>
    </g>}
  </g>;
}

// Diagrams use the same horizontal bounds as the listing above them.
export function Worksheet({top, height, children}: React.PropsWithChildren<{top: number; height: number}>) {
  return <g transform={`translate(${center - half} ${top})`} fill={codeTheme.text}>
    <rect width={width} height={height} fill={codeTheme.surface} stroke={codeTheme.line} strokeWidth={3}/>
    {children}
  </g>;
}

// Keep the board covered while one listing closes and the next opens.
export function SheetTransition({ms, at, from, to}: {
  ms: number; at: number; from: number; to: number;
}) {
  if (ms < at - 240 || ms > at + 240) return null;
  const height = mix(from, to, shift(ms, at - 240, 480));
  return <Worksheet height={height} top={720 - height / 2}/>;
}
