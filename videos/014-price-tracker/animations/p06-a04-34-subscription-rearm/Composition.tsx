import React from 'react';
import {codeTheme as t, mix, presence, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Worksheet, shift} from '../../shared/Sql';

const threshold = 2500;
const rearm = threshold * 1.02;
const prices = [
  {at: 0, x: 290, value: 3000, duration: 0},
  {at: 1200, x: 463, value: 3000, duration: 4100},
  {at: 8590, x: 646, value: 2490, duration: 1560},
  {at: 13400, x: 968, value: 2510, duration: 930},
  {at: 14700, x: 1267, value: 2495, duration: 930},
  {at: 16200, x: 1667, value: 2560, duration: 930},
] as const;

const rubles = (value: number) => `${Math.floor(value / 1000)} ${String(value % 1000).padStart(3, '0')} ₽`;

function PriceChart({ms}: {ms: number}) {
  const zoom = shift(ms, 11350, 1050);
  const y = (price: number) => 640 - (price - threshold) * mix(0.82, 6.4, zoom);
  const points = prices.map(({at, x, value, duration}, i) => {
    const prev = prices[i - 1];
    if (!prev) return {x, value};
    const travel = shift(ms, at, duration);
    return {x: mix(prev.x, x, travel), value: mix(prev.value, value, travel)};
  });
  const active = prices.filter(point => point.at <= ms).length - 1;
  const last = points[active];
  if (!last) return null;
  const line = points.slice(0, active + 1).map(p => `${p.x},${y(p.value)}`).join(' ');
  const reset = shift(ms, 14800, 540);
  return <>
    <text x={65} y={103} fontSize={54} fontWeight={750}>Цена товара № 42</text>
    <text x={1735} y={110} fontSize={74} textAnchor="end" fontWeight={790} fill={t.primary}
      style={{fontVariantNumeric: 'tabular-nums'}}>{rubles(Math.round(last.value))}</text>
    <g opacity={shift(ms, 900)}>
      <rect x={269} y={y(rearm)} width={1453} height={y(threshold) - y(rearm)} fill={t.selection} opacity={reset}/>
      {[threshold, rearm].map((level, i) => <g key={level} opacity={i ? reset : 1}
        transform={`translate(0 ${y(level)})`} fill={i ? t.success : t.line}>
        <path d="M269 0 H1722" stroke={i ? t.success : t.line} strokeWidth={4} strokeDasharray="17 12"/>
        <text x={234} y={15} textAnchor="end" fontSize={44} fontWeight={750}>{rubles(level)}</text>
        <text x={234} y={-45} textAnchor="end" fontWeight={660} fontSize={34}>{i ? '+2%' : 'Порог'}</text>
      </g>)}
    </g>
    <svg x={250} y={168} width={1480} height={585} viewBox="250 168 1480 585" overflow="hidden">
      <polyline points={line} fill="none" stroke={t.primary} strokeWidth={8} strokeLinejoin="round"/>
      {points.slice(0, active + 1).map((point, i) =>
        <circle key={i} cx={point.x} cy={y(point.value)} r={i === active ? 18 : 12}
          fill={t.primary} stroke={t.surface} strokeWidth={4}/>)}
    </svg>
    {prices.map(({x, value, at, duration}, i) => value !== prices[i - 1]?.value &&
      <text key={at} x={x} y={y(value) + (value < threshold ? 57 : -35)}
        opacity={i ? shift(ms, at + duration - 90) : 1 - shift(ms, 11100, 250)}
        fontSize={37} textAnchor="middle" fontWeight={740}>{rubles(value)}</text>)}
    <path d="M56 797 H1750" stroke={t.divider} strokeWidth={3}/>
  </>;
}

function Subscription({ms}: {ms: number}) {
  const fire = shift(ms, 9910, 360);
  const reset = shift(ms, 16880, 360);
  const fired = fire - reset;
  const timer = shift(ms, 18450, 380);
  return <g fontWeight={730}>
    <g transform="translate(66 855)" fontFamily={t.fontMono} textAnchor="middle" fontSize={54}>
      {['armed', 'fired'].map((state, i) => {
        const strength = i ? fired : 1 - fired;
        return <g key={state} transform={`translate(${i * 462} 0)`}>
          <rect width={315} height={119} fill={t.gutter}/>
          <rect width={315} height={119} fill={t.primary} opacity={strength}/>
          <text x={157} y={79} fill={strength > 0.5 ? t.surface : t.line}>{state}</text>
        </g>;
      })}
      <path d="M339 59 H438 M416 39 L438 59 L416 79" fill="none" stroke={t.line} strokeWidth={5}
        transform={ms >= 14800 ? 'translate(777 0) scale(-1 1)' : undefined}/>
    </g>
    <g fontSize={44} textAnchor="middle">
      {([
        [0, 9780, 'Ждём цену до 2 500 ₽'],
        [9910, 13000, 'Одно уведомление'],
        [13000, 16880, 'Повторно не отправляем'],
        [16950, 18450, 'Снова ждём снижения'],
      ] as const).map(([from, to, text]) => <text key={from} x={1302} y={930}
        fill={t.keyword} opacity={presence(ms, from, to, 160)}>{text}</text>)}
    </g>
    <g opacity={timer} transform="translate(978 914)" stroke={t.primary} strokeWidth={5} fill="none">
      <circle r={49}/>
      <path d="M0 -34 V0 L24 14" strokeLinecap="round" strokeLinejoin="round"/>
      <text x={91} y={-5} stroke="none" fill={t.keyword} fontSize={39}>Или по таймеру</text>
      <text x={91} y={49} stroke="none" fill={t.line} fontSize={35}>если его задал пользователь</text>
    </g>
  </g>;
}

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  return <Insert {...props} mediaName="34-subscription-rearm" label="Порог срабатывания и повторный взвод подписки при росте цены">
    <Worksheet top={200} height={1040}>
      <PriceChart ms={ms}/>
      <Subscription ms={ms}/>
    </Worksheet>
  </Insert>;
};
export default Composition;
