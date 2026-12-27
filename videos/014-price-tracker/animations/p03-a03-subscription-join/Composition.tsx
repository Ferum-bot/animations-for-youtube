import React from 'react';
import {codeTheme as t, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Sql, half, shift} from '../../shared/Sql';

const query = [
  ['SELECT s.sub_id, s.user_id'],
  ['FROM subscriptions s', [740, 3300], [14500, 18500], [44500, 48000]],
  ['JOIN current_prices p', [2960, 5680], [15100, 18500]],
  ['  ON p.product_id = s.product_id', [3490, 5680]],
  ['WHERE p.last_price <= s.threshold', [7040, 10000]],
  ["  AND s.state = 'armed';", [8070, 10000]],
] as const;

const owners = [
  {table: 'subscriptions', service: 'Subscription Service', color: t.primary},
  {table: 'current_prices', service: 'Price Service', color: t.function},
];

function Ownership({ms}: {ms: number}) {
  const join = shift(ms, 15800, 600);
  const together = shift(ms, 19100, 720);
  return <g transform={`translate(${half} 0)`} textAnchor="middle">
    <g opacity={together}>
      <rect x={-814} y={196} width={1628} height={239} fill="none" stroke={t.line}
        strokeWidth={4} strokeDasharray="16 12"/>
      <rect x={-160} y={404} width={320} height={61} fill={t.surface}/>
      <text y={449} fontSize={42} fontWeight={650}>Одна база</text>
    </g>
    {owners.map(({table, service, color}, i) => <g key={table} fill={color}
      transform={`translate(${(i ? 1 : -1) * (486 - 54 * together)} 0)`}
      opacity={shift(ms, 14200 + i * 780)}>
      <text y={117} fontSize={47} fontWeight={730}>{service}</text>
      <path d="M0 144 V248 M-12 234 L0 249 L12 234" stroke={color} fill="none" strokeWidth={4}/>
      <rect x={-260} y={264} width={520} height={104} fill={color} fillOpacity={0.08} stroke={color} strokeWidth={3}/>
      <text y={332} fontFamily={t.fontMono} fontSize={47}>{table}</text>
    </g>)}
    <g opacity={join}>
      <path d={`M-91 316 H${-226 + 54 * together} M91 316 H${226 - 54 * together}`}
        stroke={t.line} strokeWidth={5}/>
      <text y={332} fontFamily={t.fontMono} fontSize={50} fontWeight={700}>JOIN</text>
    </g>
  </g>;
}

const costs = [
  {name: 'Подписок за один обход', calculation: 'вся таблица', value: '50 000 000', at: 31450},
  {name: 'Изменений цен за 5 минут', calculation: '400/с × 300 с', value: '120 000', at: 34900},
  {name: 'Из них у товаров с подписками', calculation: '120 000 × 2%', value: '2 400', at: 40800},
];

function Work({ms}: {ms: number}) {
  const scan = shift(ms, 44400);
  return <g transform="translate(52 48)" fontWeight={650}>
    <rect width={1702} height={82} fill={t.gutter}/>
    <g fontSize={36} fill={t.line}>
      <text x={25} y={55}>Что считаем</text>
      <text x={840} y={55}>Расчёт</text>
      <text x={1670} y={55} textAnchor="end">Объём</text>
    </g>
    {costs.map(({name, calculation, value, at}, i) =>
      <g key={name} transform={`translate(0 ${82 + i * 111})`}>
        <rect width={1702} height={111} fill={t.warningSelection} opacity={i === 0 ? scan : 0}/>
        <text x={25} y={71} fontSize={42} opacity={shift(ms, i === 2 ? 39700 : 26000 + i * 1800)}>{name}</text>
        <g opacity={shift(ms, at)}>
          <text x={840} y={71} fontSize={39} fill={t.line}>{calculation}</text>
          <text x={1670} y={73} fontSize={51} fontFamily={t.fontMono} textAnchor="end"
            fill={i === 2 ? t.success : t.text}>{value}</text>
        </g>
        <path d="M0 111 H1702" stroke={t.divider} strokeWidth={2}/>
      </g>)}
  </g>;
}

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs} = useSceneTime();
  const work = shift(timeMs, 25200, 320);
  return <Insert {...props} mediaName="subscription-join" label="JOIN по всем подпискам и объём работы за один обход">
    <Sql rows={query} detail={{at: 13400, height: 500, content: <>
      <g opacity={1 - shift(timeMs, 24900, 300)}><Ownership ms={timeMs}/></g>
      <g opacity={work}><Work ms={timeMs}/></g>
    </>}}/>
  </Insert>;
};

export default Composition;
