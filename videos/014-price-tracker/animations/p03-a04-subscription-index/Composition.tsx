import React from 'react';
import {codeTheme as t, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Sql, shift} from '../../shared/Sql';

const query = [
  ['CREATE INDEX subs_armed', [1700, 3150]],
  ['  ON subscriptions (product_id, threshold)', [2400, 5350]],
  ["  WHERE state = 'armed';", [3340, 5350]],
  [''],
  ['SELECT sub_id, user_id, channel', [18300, 22100]],
  ['FROM subscriptions', [10800, 13300]],
  ['WHERE product_id = 42', [11300, 14700]],
  ["  AND state = 'armed'", [13500, 15400]],
  ['  AND threshold >= 249000;', [14700, 18300]],
] as const;

// Prices are stored as kopecks, including the equality case at the first matching key.
const price = 249000;
const thresholds = [220000, 240000, 249000, 250000, 269000];
const firstMatch = thresholds.findIndex(value => value >= price);
const cellWidth = 332;
const rubles = (minor: number) => (minor / 100).toLocaleString('ru-RU') + ' ₽';

function RangeScan({ms}: {ms: number}) {
  const update = shift(ms, 6480);
  const lookup = shift(ms, 7390, 520);
  const boundary = shift(ms, 14550);
  const result = shift(ms, 18500);
  return <g transform="translate(73 0)" fontWeight={650}>
    <text y={84} fontSize={46} opacity={update}>Товар №42</text>
    <text x={1660} y={84} fontSize={46} fill={t.primary} textAnchor="end" opacity={update}>
      Новая цена — {rubles(price)}
    </text>
    <g opacity={lookup}>
      <text y={163} fontSize={36} fill={t.line}>Пороги активных подписок</text>
      {thresholds.map((value, i) => {
        const match = i >= firstMatch;
        const found = match ? shift(ms, 15200 + (i - firstMatch) * 360) : 0;
        return <g key={value} transform={`translate(${i * cellWidth} 199)`}>
          <rect width={cellWidth} height={110} fill={t.success} fillOpacity={0.14 * found}/>
          <rect width={cellWidth} height={110} stroke={t.line} strokeWidth={3} fill="none"/>
          <text x={cellWidth / 2} y={73} fontFamily={t.fontMono} textAnchor="middle" fontSize={49}
            fill={found > 0.5 ? t.success : t.text} opacity={match ? 1 : 1 - 0.45 * boundary}>
            {rubles(value)}
          </text>
        </g>;
      })}
      <g transform={`translate(${firstMatch * cellWidth} 0)`}>
        <path d="M0 180 V330 M-12 168 L0 181 L12 168 Z" stroke={t.primary} fill={t.primary}
          strokeWidth={6} opacity={boundary}/>
        <path d={`M0 330 h${(thresholds.length - firstMatch) * cellWidth * shift(ms, 15150, 1200)}`}
          stroke={t.success} strokeWidth={6} fill="none"/>
        <text x={(thresholds.length - firstMatch) * cellWidth / 2} y={401} fontSize={44}
          fill={t.success} textAnchor="middle" opacity={result}>
          {thresholds.length - firstMatch} подписки для push-уведомлений
        </text>
      </g>
    </g>
  </g>;
}

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs} = useSceneTime();
  return <Insert {...props} mediaName="subscription-index" label="Частичный индекс и поиск по цене товара №42">
    <Sql rows={query} detail={{at: 5680, height: 452, content: <RangeScan ms={timeMs}/>}}/>
  </Insert>;
};

export default Composition;
