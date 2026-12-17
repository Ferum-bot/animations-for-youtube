import React from 'react';
import {Source} from '../../shared/Source';
import {Caption, type TimeProps} from '../../shared/Editorial';
import {pages} from './pages';

export const Prize: React.FC<TimeProps> = ({timeMs}) => <>
  <Source name={pages.clay} timeMs={timeMs} view={[0, 0, 1140]}
    move={{from: 183900, to: 185520, destination: [0, 218, 716]}}
    underlines={[[188490, 189500, 31, 396, 48, 4]]} />
  <Caption timeMs={timeMs} at={185650} credit="Clay Mathematics Institute · 16 декабря 2026"
    lines={['Институт пока не объявлял о присуждении премии.']} />
</>;

const conditions = [
  {at: 197850, text: 'Публикация в издании, которое соответствует правилам CMI.'},
  {at: 201880, text: 'С такой публикации должно пройти не менее двух лет.'},
  {at: 204980, text: 'Широкое признание мирового математического сообщества.'},
];

export const Rules: React.FC<TimeProps> = ({timeMs}) => <>
  <Source name={pages.rules} timeMs={timeMs} view={[0, 215, 1120]}
    move={[
      {from: 191290, to: 192410, destination: [0, 382, 720]},
      {from: 193900, to: 195200, destination: [0, 820, 660]},
    ]}
    underlines={[[192300, 193150, 141, 675, 185, 3]]}
    highlights={[
      [195120, 195680, 472, 888, 136, 30, 197400],
      [195680, 196510, 51, 920, 356, 30, 197400],
      [197900, 198920, 211, 952, 299, 30, 201440],
      [201920, 202950, 160, 985, 332, 30, 204500],
      [205200, 207750, 51, 1050, 537, 30],
    ]} />
  {conditions.map(({at, text}, i) => <Caption key={at} timeMs={timeMs} at={at}
    until={conditions[i + 1]?.at}
    credit={`Правила премии Клэя · условие ${i + 1} из 3`} lines={[text]} />)}
</>;
