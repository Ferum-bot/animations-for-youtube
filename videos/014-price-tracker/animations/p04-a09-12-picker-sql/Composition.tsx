import React from 'react';
import type {PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Sql} from '../../shared/Sql';

const rows = [
  ['ALTER TABLE products', [1050, 2250]],
  ['  DROP COLUMN next_check_at,', [1050, 2250]],
  ["  ADD COLUMN tier char(1) NOT NULL DEFAULT 'D',", [2200, 3700]],
  ['  ADD COLUMN subscribers int NOT NULL DEFAULT 0,', [3100, 4800]],
  ['  ADD COLUMN viewers_7d int NOT NULL DEFAULT 0,', [3100, 4800]],
  ['  ADD COLUMN last_viewed_at timestamptz,', [3650, 4800]],
  ['  ADD COLUMN last_visited_at timestamptz;'],
  [''],
  ['ALTER TABLE current_prices', [4850, 7520]],
  ['  ADD COLUMN changes_90d int NOT NULL DEFAULT 0;', [5200, 7520]],
] as const;

const Composition: React.FC<PreviewProps> = props => (
  <Insert {...props} mediaName="12-picker-sql" label="Уровень, спрос на товар и частота изменений цены">
    <Sql rows={rows}/>
  </Insert>
);
export default Composition;
