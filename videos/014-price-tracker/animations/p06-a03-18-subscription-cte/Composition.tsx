import React from 'react';
import {codeTheme as t, presence, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Pages} from '../../shared/Pages';
import {listingHeight, shift, Sql} from '../../shared/Sql';
import {Batch, Race} from './Processing';

const query = [
  ['WITH hit AS (', [21100, 22100]],
  ['  SELECT sub_id FROM subscriptions', [21100, 26300]],
  ["  WHERE product_id = $1 AND state = 'armed'", [14300, 16100], [21800, 24000]],
  ['    AND threshold >= $2', [16100, 17600], [21800, 24000]],
  ['  ORDER BY threshold, sub_id', [22600, 26100]],
  ['  LIMIT 1000', [22100, 26100]],
  ['  FOR UPDATE', [26100, 29800]],
  ['), upd AS ('],
  ['  UPDATE subscriptions s', [29800, 33400]],
  ["  SET state = 'fired', last_notified_price = $2,", [30000, 33400]],
  ['      last_notified_at = now()', [31200, 33400]],
  ['  FROM hit WHERE s.sub_id = hit.sub_id', [31200, 33400]],
  ['  RETURNING s.sub_id, s.user_id, s.channel, s.threshold'],
  [')'],
  ['INSERT INTO notifications (sub_id, user_id, channel,', [33400, 36800]],
  ['  threshold, product_id, price_event_id, price_minor)', [33400, 36800]],
  ['SELECT sub_id, user_id, channel, threshold, $1, $3, $2', [17600, 20600], [34400, 36800]],
  ['FROM upd'],
  ['ON CONFLICT (sub_id, price_event_id) DO NOTHING', [34500, 39500]],
  ['RETURNING notification_id, user_id, channel, threshold;'],
] as const;

const results = [
  [21100, 'subscriptions', 'До 1 000 подходящих подписок за раз'],
  [26100, 'FOR UPDATE', 'Второй процесс ждёт завершения транзакции'],
  [29800, 'sub_id = 17', 'armed  →  fired'],
  [33400, 'notifications', 'Новое уведомление · status = new'],
  [36800, 'Ключ (17, 81)', 'Повтор события № 81 не создаст вторую запись'],
] as const;

function Example({ms}: {ms: number}) {
  return <g fontSize={39} fontWeight={680}>
    <g opacity={1 - shift(ms, 20800, 270)}>
      {([[14200, 'Товар № 42'], [15900, 'Цена 249 000 коп.'], [17500, 'Событие № 81']] as const).map(([time, value], i) =>
        <g key={value} transform={`translate(${49 + i * 570} 20)`} opacity={shift(ms, time)}>
          <rect width={541} height={118} fill={t.selection}/>
          <text x={28} y={73} fontFamily={t.fontMono} fill={t.primary} fontSize={45}>${i + 1}</text>
          <text x={121} y={73}>{value}</text>
        </g>)}
    </g>
    {results.map(([at, key, label], i) =>
      <g key={key} opacity={presence(ms, at, results[i + 1]?.[0] ?? 39800, 170)}>
        <text x={49} y={95} fill={t.primary} fontFamily={t.fontMono}>{key}</text>
        <text x={521} y={95}>{label}</text>
      </g>)}
  </g>;
}

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  return <Insert {...props} mediaName="18-subscription-cte" label="Атомарная обработка подписок и защита от дублей">
    <Pages pages={[
      {at: 0, height: 800, content: <Race ms={ms}/>},
      {at: 9450, height: listingHeight(query.length), exitHeight: listingHeight(query.length) + 158, content:
        <Sql rows={query} detail={{at: 13100, height: 158, content: <Example ms={ms}/>}}/>},
      {at: 39600, height: 828, content: <Batch ms={ms}/>},
    ]}/>
  </Insert>;
};
export default Composition;
