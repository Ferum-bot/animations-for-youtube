import React from 'react';
import {codeTheme as t, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Node, Route} from '../../shared/Flow';
import {Pages} from '../../shared/Pages';
import {listingHeight, shift, Sql, Worksheet} from '../../shared/Sql';

const events = [
  ['CREATE TABLE price_events (', [14900, 18500], [22600, 24400]],
  ['  event_id bigint GENERATED ALWAYS AS IDENTITY', [18200, 19700]],
  ['    PRIMARY KEY,', [18200, 19700]],
  ['  product_id bigint NOT NULL,', [19400, 20600]],
  ['  price_kind text NOT NULL,'],
  ['  region text NOT NULL,'],
  ['  old_price bigint,', [20500, 22200]],
  ['  new_price bigint,', [20500, 22200]],
  ['  in_stock boolean NOT NULL,'],
  ['  observed_at timestamptz NOT NULL', [21900, 23200]],
  [');'],
] as const;

const sources = [
  ['Price Fetcher', 5820],
  ['Category Fetcher', 7950],
  ['Observation Validator', 9610],
] as const;

function Accepted({ms}: {ms: number}) {
  return <Worksheet height={926} top={257}>
    <text x={57} y={98} fontWeight={760} fontSize={56}>Откуда приходят принятые цены</text>
    {sources.map(([title, at], i) => {
      const y = 262 + i * 233;
      return <g key={title} opacity={shift(ms, at)}>
        <Node title={title} x={336} y={y} width={564} tone="existing"/>
        <Route d={`M620 ${y} H${803 + i * 54} V${446 + i * 49} H1090`}
          amount={shift(ms, at + 490, 735)} color={t.primary}/>
      </g>;
    })}
    <Node title="Kafka" caption="accepted-prices" x={1414} y={495} width={630}/>
    <text x={1414} y={696} textAnchor="middle" fontSize={40} fontFamily={t.fontMono}
      fill={t.keyword} opacity={shift(ms, 11400)}>Ключ — product_id</text>
  </Worksheet>;
}

function Transaction({ms, overview = false}: {ms: number; overview?: boolean}) {
  const write = overview ? 600 : 28900;
  const commit = shift(ms, overview ? 2030 : 31700, 440);
  const publish = shift(ms, overview ? 3400 : 33900, 820);
  return <Worksheet height={902} top={269}>
    <text x={56} y={96} fontSize={55} fontWeight={760}>Transactional Outbox</text>
    <text x={1740} y={96} textAnchor="end" fontSize={43} fill={t.line} fontWeight={670}>Товар № 42</text>
    <Node x={265} y={404} title="Price Service" caption="2 490 ₽" width={396} tone="existing"/>
    <Route d="M466 404 H611" color={t.primary} amount={shift(ms, write - 360, 460)}/>
    <g transform="translate(624 184)">
      <rect width={1105} height={417} fill={t.gutter} stroke={t.line} strokeWidth={3}/>
      <text x={40} y={72} fontSize={43} fontWeight={720}>Одна транзакция PostgreSQL</text>
      {['current_prices', 'price_events'].map((table, i) =>
        <g key={table} transform={`translate(39 ${108 + i * 124})`}>
          <rect width={1027} height={115} fill={t.surface}/>
          <text x={30} y={73} fontFamily={t.fontMono} fontSize={43}>{table}</text>
          <text x={995} y={74} textAnchor="end" fontWeight={730} fill={t.primary} fontSize={44}
            opacity={shift(ms, write + i * (overview ? 570 : 1130))}>
            {i ? 'Событие № 81' : '3 000 ₽ → 2 490 ₽'}
          </text>
        </g>)}
      <rect width={1105} height={417} fill="none" stroke={t.success} strokeWidth={7} opacity={commit}/>
    </g>
    <text x={265} y={573} fontSize={46} fontWeight={760} textAnchor="middle" fill={t.success} opacity={commit}>COMMIT</text>
    <g opacity={shift(ms, overview ? 2570 : 32500)}>
      <Route d="M1176 605 V752 H1041" amount={shift(ms, overview ? 2590 : 32500, 590)}/>
      <Node title="Debezium" caption="читает WAL" x={839} y={752} width={391}/>
      <Route d="M641 752 H489" amount={publish} color={t.primary}/>
      <g opacity={shift(ms, overview ? 3630 : 34300)}>
        <Node title="Kafka" caption="price-changes" x={267} y={752} width={424}/>
      </g>
    </g>
  </Worksheet>;
}

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  return <Insert {...props} mediaName="16-transactional-outbox" label="Цена и событие фиксируются вместе, Debezium публикует изменение">
    <Pages pages={[
      {at: 0, height: 902, content: <Transaction ms={ms} overview/>},
      {at: 5600, height: 926, content: <Accepted ms={ms}/>},
      {at: 14600, height: listingHeight(events.length), content: <Sql rows={events}/>},
      {at: 26000, height: 902, content: <Transaction ms={ms}/>},
    ]}/>
  </Insert>;
};
export default Composition;
