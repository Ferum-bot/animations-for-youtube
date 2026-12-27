import React from 'react';
import type {PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Sql} from '../../shared/Sql';

const rows = [
  ['CREATE TABLE subscriptions (', [2900, 4380]],
  ['  sub_id bigint GENERATED ALWAYS AS IDENTITY'],
  ['    PRIMARY KEY,'],
  ['  user_id bigint NOT NULL,'],
  ['  product_id bigint NOT NULL,'],
  ['  threshold bigint NOT NULL,  -- копейки', [9350, 11050]],
  ['  channel text NOT NULL,'],
  ["  state text NOT NULL DEFAULT 'armed',", [11050, 14200]],
  ['  -- armed — ждёт, fired — сработала', [11600, 14200]],
  ['  UNIQUE (user_id, product_id, channel)', [14200, 18050]],
  [');'],
  [''],
  ['CREATE TABLE user_addresses (', [4380, 6150]],
  ['  user_id bigint NOT NULL,'],
  ['  channel text NOT NULL,'],
  ['  address text NOT NULL,', [4730, 6150]],
  ['  keys jsonb,'],
  ['  PRIMARY KEY (user_id, channel, address)'],
  [');'],
] as const;

const Composition: React.FC<PreviewProps> = props => (
  <Insert {...props} mediaName="subscription-tables" label="Подписки и адреса уведомлений">
    <Sql rows={rows}/>
  </Insert>
);

export default Composition;
