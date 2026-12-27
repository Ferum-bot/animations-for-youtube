import React from 'react';
import {codeTheme as t, presence} from '@channel/motion-v2';
import {Worksheet, half} from './Sql';

export const tiers = [
  {tier: 'A', demand: 'Есть подписка', count: '10 млн', interval: '30 минут', checks: '480 млн'},
  {tier: 'B', demand: 'Несколько просмотров за неделю', count: '5 млн', interval: '6 часов', checks: '20 млн'},
  {tier: 'C', demand: 'Просмотр или заказ за 90 дней', count: '45 млн', interval: 'Сутки', checks: '45 млн'},
  {tier: 'D', demand: 'Остальной каталог', count: '440 млн', interval: 'Неделя', checks: '≈ 63 млн'},
] as const;

export const tableWidth = 1700;

export function Table({title, height, children}: React.PropsWithChildren<{title: string; height: number}>) {
  return <Worksheet height={height} top={720 - height / 2}>
    <text x={half - tableWidth / 2} y={94} fontSize={56} fontWeight={760}>{title}</text>
    <g transform={`translate(${half - tableWidth / 2} 138)`}>{children}</g>
  </Worksheet>;
}

export function Header({columns}: {columns: readonly (readonly [number, string])[]}) {
  return <g fontSize={34} fontWeight={700} fill={t.line}>
    <rect width={tableWidth} height={83} fill={t.gutter}/>
    {columns.map(([x, name]) => <text key={name} x={x} y={54}>{name}</text>)}
  </g>;
}

export function Highlight({ms, from, until, height}: {
  ms: number; from: number; until: number; height: number;
}) {
  return <>
    <g opacity={presence(ms, from, until, Math.min(380, (until - from) / 3))}>
      <rect width={tableWidth} height={height} fill={t.selection}/>
      <rect width={8} height={height} fill={t.primary}/>
    </g>
    <path d={`M0 ${height}h${tableWidth}`} stroke={t.divider} strokeWidth={2}/>
  </>;
}
