import React from 'react';
import {arrive, easing, mix, progress, v2Theme as ink} from '@channel/motion-v2';
import {accent, type TimeProps} from '../Editorial';

type TermProps = {
  readonly x: number;
  readonly variable: 'N' | 'D';
  readonly numeric: boolean;
  readonly light: number;
  readonly fade: number;
  readonly describe: number;
};

const Term: React.FC<TermProps> = ({x, variable, numeric, light, fade, describe}) => {
  const size = variable === 'N';
  const numerator = numeric ? (size ? '406,4' : '410,7') : (size ? 'A' : 'B');
  const power = numeric ? (size ? '0,34' : '0,28') : (size ? 'α' : 'β');
  return <g transform={'translate(' + x + ' 0)'}>
    <text x={-305} y={38}>+</text>
    <g opacity={1 - fade}>
      <text y={-40}>{numerator}</text>
      <rect x={-192} width={384} height={8} fill={ink.text} />
      <text x={numeric ? -58 : -22} y={139}>{variable}
        <tspan dy={-56} fontSize={67}>{power}</tspan>
      </text>
      <rect x={-196} y={170} width={392 * light} height={12} fill={ink.primary} />
      <text y={273} fontSize={48} opacity={light * describe}>{size ? 'Число параметров' : 'Обучающие токены'}</text>
    </g>
    <text y={38} opacity={fade}>0</text>
  </g>;
};

// The fitted curve is evaluated at N = 70M × k, D = 5B × k along a log axis.
const excess = (t: number) => {
  const k = 10 ** (t * 8);
  return 406.4 / (7e7 * k) ** 0.34 + 410.7 / (5e9 * k) ** 0.28;
};
const floorY = 957;
const drop = (t: number) => floorY - (1175 - floorY) * excess(t) / 1.69;
const points = Array.from({length: 201}, (_, i) => (320 + 9 * i) + ',' + drop(i / 200)).join(' ');

export const Curve: React.FC<{readonly amount: number; readonly numeric?: boolean}> = ({amount, numeric}) =>
  <g fontSize={47} fontWeight={600}>
    <path d="M265 685V1175H2260" fill="none" stroke={ink.muted} strokeWidth={4} />
    <text x={251} y={632}>Потери на токен</text>
    <text x={2260} y={1260} textAnchor="end">N и D растут вместе →</text>
    <path d={'M265 ' + floorY + 'H2260'} stroke={accent} strokeDasharray="22 14" strokeWidth={6} />
    <text x={255} y={floorY + 16} fill={accent} textAnchor="end">{numeric ? '1,69' : 'E'}</text>
    <text x={252} y={1193} textAnchor="end">0</text>
    <svg x={0} width={320 + amount * 1800} height={1200} overflow="hidden">
      <polyline points={points} fill="none" stroke={ink.primary} strokeWidth={17} />
    </svg>
    <circle cx={320 + amount * 1800} cy={drop(amount)} r={17} fill={ink.text} />
  </g>;

export const Loss: React.FC<TimeProps & {readonly numeric?: boolean}> = ({timeMs, numeric = false}) => {
  const graphAt = numeric ? 54200 : 40500;
  const graph = arrive(timeMs, graphAt, 720);
  const raise = progress(timeMs, graphAt + 650, numeric ? 61200 : 51700, easing.transform);
  const zero = numeric ? 0 : progress(timeMs, 51800, 53000, easing.transform);
  const limit = numeric ? 0 : progress(timeMs, 53600, 54600, easing.transform);
  const n = numeric ? 0 : arrive(timeMs, 33400);
  const d = numeric ? 0 : arrive(timeMs, 36800);
  return <>
    <rect width="100%" height="100%" fill={ink.background} />
    <text x={135} y={164} fontSize={53} opacity={0.78}>
      {numeric ? 'Hoffmann et al.  /  Оценка по данным эксперимента' : 'Hoffmann et al.  /  Модель потерь'}
    </text>
    <g transform={'translate(0 ' + mix(627, 389, graph) + ')'} fontWeight={600} fontSize={125} textAnchor="middle">
      <text x={mix(477, 1030, limit)} y={40}>L̂(N, D)</text>
      <text x={mix(810, 1370, limit)} y={40}>{limit > 0.05 ? '→' : '='}</text>
      <text x={mix(1040, 1590, limit)} y={40} fill={accent}>{numeric ? '1,69' : 'E'}</text>
      <g opacity={1 - progress(limit, 0, 0.53)}>
        <Term x={1560} variable="N" numeric={numeric} light={n} describe={1 - graph} fade={zero} />
        <Term x={2160} variable="D" numeric={numeric} light={d} describe={1 - graph} fade={zero} />
      </g>
    </g>
    <g opacity={graph}><Curve amount={raise} numeric={numeric} /></g>
    <text x={1280} y={1090} opacity={1 - graph} textAnchor="middle" fontSize={60}>
      {numeric ? 'E = 1,69  ·  оценка для этой модели и этих данных' : 'L̂ — оценка средних потерь на токен'}
    </text>
  </>;
};
