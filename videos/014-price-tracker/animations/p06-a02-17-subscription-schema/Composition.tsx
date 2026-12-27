import React from 'react';
import {codeTheme as t, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Pages} from '../../shared/Pages';
import {listingHeight, shift, Sql} from '../../shared/Sql';

const changes = [
  ['ALTER TABLE subscriptions', [650, 4220]],
  ['  ADD COLUMN armed_at timestamptz NOT NULL', [4100, 6050], [17700, 19500]],
  ['    DEFAULT now(),', [4100, 6050], [17700, 19500]],
  ['  ADD COLUMN rearm_after interval,', [4100, 6050], [17700, 19500]],
  ['  ADD COLUMN last_notified_price bigint,', [5000, 6050], [19400, 21300]],
  ['  ADD COLUMN last_notified_at timestamptz;', [5000, 6050], [19400, 21300]],
  [''],
  ['DROP INDEX subs_armed;'],
  ['CREATE INDEX subs_armed ON subscriptions', [6100, 7190], [13100, 14200]],
  ['  (product_id, threshold, sub_id)', [6100, 7190], [13100, 17600]],
  ["  WHERE state = 'armed';", [6100, 7190]],
  ['CREATE INDEX subs_fired ON subscriptions', [7190, 8660]],
  ['  (product_id, threshold)', [7190, 8660]],
  ["  WHERE state = 'fired';", [7190, 8660]],
] as const;

const notifications = [
  ['CREATE TABLE notifications (', [8700, 11100]],
  ['  notification_id bigint GENERATED ALWAYS AS IDENTITY', [9400, 11100]],
  ['    PRIMARY KEY,', [9400, 11100]],
  ['  sub_id bigint NOT NULL,', [11100, 12800]],
  ['  user_id bigint NOT NULL,'],
  ['  channel text NOT NULL,'],
  ['  threshold bigint NOT NULL,'],
  ['  product_id bigint NOT NULL,'],
  ['  price_event_id bigint NOT NULL,', [11100, 12800]],
  ['  price_minor bigint NOT NULL,'],
  ["  status text NOT NULL DEFAULT 'new',"],
  ['  created_at timestamptz NOT NULL DEFAULT now(),'],
  ['  UNIQUE (sub_id, price_event_id)', [11100, 12800]],
  [');'],
] as const;

function IndexOrder({ms}: {ms: number}) {
  const hide = shift(ms, 17400, 290);
  return <g fontSize={43} fontWeight={680}>
    <g opacity={1 - hide}>
      <text x={54} y={94}>Один порог — 2 500 ₽</text>
      <text x={54} y={164} fill={t.line} fontSize={38}>Сортировка по sub_id</text>
      {[17, 24, 81].map((id, i) => <g key={id} transform={`translate(${685 + i * 360} 59)`}
        opacity={shift(ms, 14300 + i * 465)}>
        <rect width={316} height={128} fill={t.selection}/>
        <text x={158} y={81} textAnchor="middle" fill={t.primary} fontFamily={t.fontMono}>sub_id {id}</text>
      </g>)}
    </g>
    <text x={54} y={138} opacity={shift(ms, 17700) * (1 - shift(ms, 19100))}>Когда взвели подписку и через сколько взвести снова</text>
    <text x={54} y={138} opacity={shift(ms, 19460)}>Цена и время последнего уведомления</text>
  </g>;
}

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  return <Insert {...props} mediaName="17-subscription-schema" label="Два частичных индекса подписок и журнал уведомлений">
    <Pages pages={[
      {at: 0, height: listingHeight(changes.length), content: <Sql rows={changes}/>},
      {at: 8700, height: listingHeight(notifications.length), content: <Sql rows={notifications}/>},
      {at: 13000, height: listingHeight(changes.length), content:
        <Sql rows={changes} detail={{at: 13400, height: 245, content: <IndexOrder ms={ms}/>}}/>},
    ]}/>
  </Insert>;
};
export default Composition;
