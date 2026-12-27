import React from 'react';
import {codeTheme as t} from '@channel/motion-v2';

// Colour roles and lettering of the diagrams in the episode (p. 37).
export const handwriting = '"Comic Sans MS", "Chalkboard SE", "Channel Manrope", sans-serif';
const tones = {
  added: {fill: t.selection, line: t.primary},
  existing: {fill: t.surface, line: t.line},
  store: {fill: '#EEE8FF', line: '#6245B9'},
};

export function Node({x, y, width, title, caption, focus = 0, tone = 'added'}: {
  x: number; y: number; width: number; title: string; caption?: string;
  focus?: number; tone?: keyof typeof tones;
}) {
  const {fill, line} = tones[tone];
  const r = width / 2;
  return <g transform={`translate(${x} ${y}) scale(${1 + focus * 0.045})`} textAnchor="middle">
    <g fill={fill} stroke={line} strokeWidth={3 + focus * 3}>
      {tone === 'store' ? <>
        <path d={`M${-r} -57 V55 a${r} 23 0 0 0 ${width} 0 V-57`}/>
        <ellipse cy={-57} rx={r} ry={23}/>
      </> : <path d={`M${13-r} -75 Q0 -78 ${r-13} -75 Q${r} -75 ${r} -62 L${r} 62 Q${r} 75 ${r-13} 75 H${13-r} Q${-r} 75 ${-r} 62 V-62 Q${-r} -75 ${13-r} -75Z`}/>}
    </g>
    <g fontFamily={handwriting} transform={tone === 'store' ? 'translate(0 13)' : undefined}>
      <text y={caption ? -5 : 14} fontSize={42} fontWeight={650} fill={t.text}>{title}</text>
      {caption && <text y={42} fontSize={32} fill={line}>{caption}</text>}
    </g>
  </g>;
}

// Orthogonal segments use native SVG markers, so the tip follows the final segment.
export function Route({d, amount = 1, color = t.line}: {d: string; amount?: number; color?: string}) {
  const id = React.useId();
  return <g>
    <defs>
      <marker id={id} markerWidth={24} markerHeight={28} refX={21} refY={14} orient="auto" markerUnits="userSpaceOnUse">
        <path d="M2 2 L21 14 L2 26" stroke={color} fill="none" strokeWidth={4} strokeLinejoin="round"/>
      </marker>
    </defs>
    <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - amount} fill="none" stroke={color}
      strokeWidth={4} strokeLinejoin="round" markerEnd={amount > 0.98 ? `url(#${id})` : undefined}/>
  </g>;
}
