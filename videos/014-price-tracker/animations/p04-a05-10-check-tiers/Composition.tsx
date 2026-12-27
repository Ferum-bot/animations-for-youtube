import React from 'react';
import {codeTheme as t, presence, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Header, Highlight, Table, tiers, tableWidth} from '../../shared/Checks';
import {shift} from '../../shared/Sql';

const cues = [
  {start: 22900, countAt: 27600, every: 29600, volume: 32000, end: 35500},
  {start: 35600, countAt: 43400, every: 45500, volume: 47600, end: 50300},
  {start: 50500, countAt: 56600, every: 58200, volume: 59500, end: 62100},
  {start: 62100, countAt: 63000, every: 64800, volume: 66300, end: 68700},
] as const;

function Hour({ms}: {ms: number}) {
  return <g transform="translate(24 730)">
    <text y={38} fontSize={38} fontWeight={750}>Уровень A · уведомление за час</text>
    <text x={1652} y={38} textAnchor="end" fontSize={36} fill={t.success} fontWeight={680}
      opacity={shift(ms, 83800)}>Запас 2 мин</text>
    <rect y={70} width={1652} height={85} fill={t.gutter}/>
    {[
      {start: 0, minutes: 30, color: t.primary, at: 77900, name: 'До проверки · 30 мин'},
      {start: 30, minutes: 28, color: t.function, at: 80000, name: 'Обработка и отправка · 28 мин'},
    ].map(({start, minutes, color, at, name}) => {
      const length = 1652 * minutes / 60;
      return <g key={name} transform={`translate(${1652 * start / 60} 70)`}>
        <rect width={length * shift(ms, at, 660)} height={85} fill={color}/>
        <text x={length / 2} y={55} textAnchor="middle" fill={t.surface} fontSize={36}
          fontWeight={700} opacity={shift(ms, at + 460)}>{name}</text>
      </g>;
    })}
  </g>;
}

function Signal({ms}: {ms: number}) {
  const events = [
    ['Subscription Service', 'подписка', 'Product Service', 11500, 15400],
    ['Price Service', 'просмотр', 'Product Service', 15500, 18450],
    ['Product Picker', 'после проверки', 'уровень ниже', 18500, 22600],
  ] as const;
  return <g transform="translate(0 792)" fontWeight={690} textAnchor="middle">
    {events.map(([from, event, to, start, end]) =>
      <g key={from} opacity={presence(ms, start, end, 320)}>
        <text x={302} y={51} fontSize={47}>{from}</text>
        <text x={850} y={-9} fontSize={35} fill={t.primary}>{event}</text>
        <path d="M605 36 H1090 M1067 15 L1090 36 L1067 57" fill="none" stroke={t.primary} strokeWidth={6}
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - shift(ms, start + 240, 680)}/>
        <text x={1395} y={51} fontSize={47}>{to}</text>
      </g>)}
  </g>;
}

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  const total = shift(ms, 68500);
  const hour = shift(ms, 76600);
  const extra = presence(ms, 10800, 23100, 730) + hour;
  return <Insert {...props} mediaName="10-check-tiers" label="Частота проверок в зависимости от спроса">
    <Table title="Как часто проверять цену" height={892 + 194 * extra}>
      <Header columns={[[26, 'Уровень'], [210, 'Спрос'], [890, 'Товаров'], [1120, 'Интервал'], [1390, 'Проверок / сутки']]}/>
      {tiers.map(({tier, demand, count, interval, checks}, i) => {
        const cue = cues[i];
        if (!cue) return null;
        return <g key={tier} transform={`translate(0 ${83 + 119 * i})`}>
          <Highlight ms={ms} from={cue.start} until={cue.end} height={119}/>
          <rect width={tableWidth} height={119} fill={t.selection} opacity={i === 0 ? hour : 0}/>
          <text x={100} y={79} textAnchor="middle" fontSize={55} fontWeight={780} fill={t.primary}>{tier}</text>
          <text x={210} y={74} fontSize={36} fontWeight={600}>{demand}</text>
          {([[890, count, cue.countAt], [1120, interval, cue.every], [1390, checks, cue.volume]] as const).map(
            ([x, value, at]) => <text key={x} x={x} y={74} fontSize={40} fontWeight={690}
              fill={t.text} opacity={0.54 + 0.46 * shift(ms, at)}>{value}</text>)}
        </g>;
      })}
      <g transform="translate(0 561)" fontWeight={750}>
        <text x={26} y={75} fontSize={43}>Всего</text>
        <text x={890} y={75} fontSize={41} opacity={total}>500 млн</text>
        <text x={1390} y={75} fontSize={41} fill={t.primary} opacity={shift(ms, 71900)}>≈ 610 млн</text>
        <text x={210} y={75} fontSize={41} fill={t.primary} opacity={shift(ms, 73300)}>≈ 7 000 проверок в секунду</text>
      </g>
      <Signal ms={ms}/>
      <g opacity={hour}><Hour ms={ms}/></g>
    </Table>
  </Insert>;
};
export default Composition;
