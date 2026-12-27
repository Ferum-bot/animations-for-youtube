import React from 'react';
import {codeTheme as t, mix} from '@channel/motion-v2';
import {half, shift} from '../../shared/Sql';

function Database({x, owner, tables, emphasis}: {
  x: number; owner: string; tables: readonly string[]; emphasis: number;
}) {
  return <g transform={`translate(${x} 0)`} textAnchor="middle">
    <rect x={-247} y={46} width={494} height={95} fill={t.selection} stroke={t.primary} strokeWidth={3}/>
    <text y={109} fontSize={48} fontWeight={730}>{owner}</text>
    <path d="M0 141 V263 M-13 248 L0 264 L13 248" fill="none" stroke={t.line} strokeWidth={5}/>
    <g stroke={t.keyword} strokeWidth={4}>
      <path d="M-311 314 V483 a311 46 0 0 0 622 0 V314" fill={t.gutter}/>
      <ellipse cy={314} rx={311} ry={46} fill={t.selection}/>
      <ellipse cy={314} rx={311} ry={46} fill={t.primary} opacity={0.22 * emphasis}/>
    </g>
    {tables.map((table, i) => <text key={table} y={447 + (i - (tables.length - 1) / 2) * 55}
      fontSize={44} fontFamily={t.fontMono} fill={t.keyword}>{table}</text>)}
  </g>;
}

export function Storage({ms}: {ms: number}) {
  const split = shift(ms, 48450, 1050);
  const pitch = mix(397, 456, split);
  const size = shift(ms, 52100);
  const total = shift(ms, 57600);
  return <g transform={`translate(${half} 0)`} textAnchor="middle" fontSize={38} fontWeight={650}>
    <g fill="none" stroke={t.line} strokeDasharray="15 11" strokeWidth={4}>
      <rect x={-788} y={204} width={1576} height={394} opacity={1 - split}/>
      {[-pitch, pitch].map(x => <rect key={Math.sign(x)} x={x - 383} y={204} width={766} height={394} opacity={split}/>)}
    </g>
    <Database owner="Product Service" tables={['products']} x={-pitch}
      emphasis={shift(ms, 44300) - shift(ms, 46600)}/>
    <Database owner="Price Service" tables={['current_prices', 'price_history']} x={pitch}
      emphasis={shift(ms, 45400) - shift(ms, 47700)}/>
    <g opacity={1 - split}>
      <rect x={-323} y={173} width={646} height={60} fill={t.surface}/>
      <text y={217}>PostgreSQL · один сервер</text>
    </g>
    <g opacity={split}>
      <text x={-pitch} y={577}>PostgreSQL · сервер 1</text>
      <text x={pitch} y={577}>PostgreSQL · сервер 2</text>
    </g>
    <g opacity={size}>
      <text x={-490} y={711} fontSize={44}>За 5 лет — сотни ГБ</text>
      <g opacity={total} fill={t.primary}>
        <path d="M-184 695 H-56 M-74 677 L-55 695 L-74 713" fill="none" stroke={t.primary} strokeWidth={6}/>
        <text x={406} y={709} fontSize={39}>Со служебными полями и индексом ≈ 5 ТБ</text>
      </g>
    </g>
  </g>;
}
