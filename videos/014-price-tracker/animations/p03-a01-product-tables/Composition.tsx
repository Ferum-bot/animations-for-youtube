import React from 'react';
import {useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Sql, Worksheet, listingHeight, shift} from '../../shared/Sql';
import {Storage} from './Storage';

const products = [
  ['CREATE TABLE products (', [6050, 10000]],
  ['  product_id bigint GENERATED ALWAYS AS IDENTITY'],
  ['    PRIMARY KEY,'],
  ['  marketplace text NOT NULL,'],
  ['  external_id text NOT NULL,', [12800, 16300]],
  ["  variant text NOT NULL DEFAULT '',"],
  ['  title text,'],
  ['  image_url text,'],
  ['  currency char(3),'],
  ['  created_at timestamptz NOT NULL DEFAULT now(),'],
  ['  next_check_at timestamptz NOT NULL', [18700, 22400]],
  ['    DEFAULT now(),', [18700, 22400]],
  ['  UNIQUE (marketplace, external_id, variant)', [16300, 18700]],
  [');'],
] as const;

const prices = [
  ['CREATE TABLE current_prices (', [24200, 27300]],
  ['  product_id bigint PRIMARY KEY,', [24900, 27300]],
  ['  last_price bigint,  -- копейки или NULL', [31300, 38400]],
  ['  in_stock boolean NOT NULL,', [35900, 38400]],
  ['  last_checked_at timestamptz NOT NULL'],
  [');'],
  [''],
  ['CREATE TABLE price_history (', [27300, 31200]],
  ['  product_id bigint NOT NULL,'],
  ['  ts timestamptz NOT NULL,'],
  ['  price_minor bigint,  -- копейки или NULL', [31300, 38400]],
  ['  in_stock boolean NOT NULL,', [35900, 38400]],
  ['  PRIMARY KEY (product_id, ts)', [28800, 31200]],
  [');'],
] as const;

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs} = useSceneTime();
  const height = listingHeight(products.length);
  const catalog = 1 - shift(timeMs, 22750, 270);
  const history = shift(timeMs, 23020, 270) * (1 - shift(timeMs, 38800, 270));
  const diagram = shift(timeMs, 39070);
  return <Insert {...props} mediaName="product-tables" label="От таблиц товаров и цен к двум базам PostgreSQL">
    <Worksheet top={720 - height / 2} height={height}>
      {diagram > 0 && <g opacity={diagram}><Storage ms={timeMs}/></g>}
    </Worksheet>
    {catalog > 0 && <g opacity={catalog}><Sql rows={products}/></g>}
    {history > 0 && <g opacity={history}><Sql rows={prices}/></g>}
  </Insert>;
};

export default Composition;
