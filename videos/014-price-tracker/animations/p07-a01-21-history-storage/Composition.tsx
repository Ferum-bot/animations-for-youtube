import React from 'react';
import {codeTheme as t, mix, presence, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Header, Highlight, Table, tableWidth} from '../../shared/Checks';
import {Insert} from '../../shared/Insert';
import {shift} from '../../shared/Sql';

// Script p. 58. One series per product, 365 days per year, decimal storage units.
const rows = [
  ['10 изменений в год', '50', '25 млрд', '200 ГБ'],
  ['25 изменений в год', '125', '62,5 млрд', '500 ГБ'],
  ['70 изменений в год', '350', '175 млрд', '1,4 ТБ'],
  ['Раз в сутки', '1 825', '912,5 млрд', '7,3 ТБ'],
  ['Раз в час', '43 800', '21,9 трлн', '175 ТБ'],
] as const;

const columns = [
  [26, 'Как часто пишем'],
  [550, 'Точек на товар за 5 лет'],
  [1046, 'Всего точек'],
  [1410, 'Сырой объём'],
] as const;

const rowHeight = 104;
const tableHeight = 83 + rows.length * rowHeight;

function PriceChecks({ms}: {ms: number}) {
  const keepChanges = shift(ms, 4280, 660);
  const levels = [
    {price: '3 000 ₽', y: 82},
    {price: '2 490 ₽', y: 247},
    {price: '2 750 ₽', y: 163},
  ] as const;
  return <g fontWeight={700} fontSize={42} textAnchor="middle">
    {levels.map(({price, y}, i) => {
      const start = 460 + i * 940;
      const next = levels[i + 1];
      const width = next ? 544 : 408;
      return <g key={price} transform={`translate(${70 + i * 544} ${y})`}>
        <path d={`M0 0 H${width} V${(next?.y ?? y) - y}`}
          stroke={t.primary} strokeWidth={6} fill="none" pathLength={1} strokeDasharray={1}
          strokeDashoffset={1 - shift(ms, start, 940)}/>
        <text x={204} y={-32} opacity={shift(ms, start + 70)}>{price}</text>
        {[0, 1, 2, 3].map(j =>
          <circle key={j} cx={j * 136} r={j === 0 ? 14 + keepChanges * 6 : 14}
            opacity={shift(ms, start + j * 200, 200) * (j === 0 ? 1 : 1 - keepChanges)}
            fill={j === 0 ? t.primary : t.surface} stroke={t.primary} strokeWidth={5}/>)}
      </g>;
    })}
    <text x={tableWidth / 2} y={377} fontSize={48} fill={t.keyword} opacity={keepChanges}>
      12 проверок → 3 точки в истории
    </text>
  </g>;
}

function StorageTable({ms}: {ms: number}) {
  const compare = shift(ms, 17200, 480);
  return <g style={{fontVariantNumeric: 'tabular-nums'}}>
    <Header columns={columns}/>
    {([[524, 496, 10100, 15180], [1020, 364, 15100, 16180], [1384, 316, 16100, 17300]] as const).map(
      ([x, width, from, until]) => <g key={x} opacity={presence(ms, from, until, 260)}>
        <rect x={x} width={width} height={tableHeight} fill={t.primary} opacity={0.09}/>
        <rect x={x} y={78} width={width} height={5} fill={t.primary}/>
      </g>)}
    {rows.map(([method, points, total, size], i) => {
      const hourly = i === rows.length - 1;
      const emphasis = i === 1 ? compare : hourly ? shift(ms, 17600) : 0;
      return <g key={method} transform={`translate(0 ${83 + i * rowHeight})`} fontSize={43} fontWeight={650}>
        {i === 1
          ? <Highlight ms={ms} from={17200} until={22000} height={rowHeight}/>
          : <path d={`M0 ${rowHeight}h${tableWidth}`} stroke={t.divider} strokeWidth={2}/>}
        {hourly && <rect x={1384} y={9} width={316} height={rowHeight - 18} fill={t.gutter} opacity={emphasis}/>}
        <text x={columns[0][0]} y={68}>{method}</text>
        <text x={columns[1][0]} y={68}>{points}</text>
        <text x={columns[2][0]} y={68}>{total}</text>
        <text x={columns[3][0]} y={68} fontSize={43 + 6 * emphasis} fontWeight={770}
          fill={i === 1 ? t.primary : t.keyword}>{size}</text>
      </g>;
    })}
    <g transform={`translate(${tableWidth / 2} 711)`} fontSize={48} textAnchor="middle" fontWeight={740}>
      <text fill={t.keyword} opacity={presence(ms, 8340, 17530, 370)}>
        125 точек × 500 млн товаров × 8 байт = 500 ГБ
      </text>
      <text fill={t.primary} opacity={shift(ms, 17550, 390)}>
        500 ГБ вместо 175 ТБ — в 350 раз меньше
      </text>
    </g>
  </g>;
}

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  const open = shift(ms, 6200, 1040);
  return <Insert {...props} mediaName="21-history-storage" label="Сравнение объёма истории цен за пять лет">
    <Table title="Сколько места займёт история цен за 5 лет" height={mix(704, 1024, open)}>
      <text x={0} y={34} fontSize={41} fontWeight={650} fill={t.line}>
        500 млн товаров · 1 ряд на товар · 8 байт на точку
      </text>
      <g transform="translate(0 100)">
        {ms < 6690 && <g opacity={1 - shift(ms, 6060, 630)}><PriceChecks ms={ms}/></g>}
        {ms >= 6680 && <g opacity={shift(ms, 6680, 620)}><StorageTable ms={ms}/></g>}
      </g>
    </Table>
  </Insert>;
};
export default Composition;
