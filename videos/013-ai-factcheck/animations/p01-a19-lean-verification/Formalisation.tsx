import React from 'react';
import {Source} from '../../shared/Source';
import {Translation} from '../../shared/Translation';
import {Caption, type TimeProps} from '../../shared/Editorial';
import {pages} from './pages';

export const Xena: React.FC<TimeProps> = ({timeMs}) => <>
  <Source name={pages.xena} timeMs={timeMs} view={[0, 60, 1100]}
    move={{from: 29650, to: 30500, destination: [48, 402, 740]}}
    underlines={[[30400, 30900, 100, 495, 367, 2.4]]}
    highlights={[[30900, 31450, 157, 502, 108, 15]]} />
  <Caption timeMs={timeMs} at={30000} credit="Xena Project · 12 ноября 2026"
    lines={['В блоге Xena методика вышла за восемь дней', 'до объявления о гипотезе Римана.']} />
</>;

export const Community: React.FC<TimeProps> = ({timeMs}) => <>
  <Source name={pages.community} timeMs={timeMs} view={[122, 151, 908]}
    move={{from: 33450, to: 34250, destination: [150, 608, 856]}}
    highlights={[
      [34200, 34580, 233, 701, 420, 23],
      [34580, 34900, 233, 749, 279, 23],
      [34900, 35250, 233, 820, 316, 23],
      [35250, 35580, 233, 940, 188, 23],
    ]} />
  <Caption timeMs={timeMs} at={32900} credit="Lean FRO и Mathlib Initiative · 21 ноября 2026"
    lines={['По данным Lean, все четыре критерия Xena выполнены.']} />
</>;

export const Article: React.FC<TimeProps> = ({timeMs}) => <>
  <Source name={pages.article} timeMs={timeMs} view={[0, 0, 1130]}
    move={[
      {from: 38000, to: 39200, destination: [0, 78, 875]},
      {from: 47400, to: 48600, destination: [0, 202, 870]},
      {from: 50900, to: 51900, destination: [0, 318, 870]},
    ]}
    underlines={[
      [38450, 39250, 20, 134, 399, 2.5],
      [48300, 49300, 359, 253, 170, 2.5, 50800],
    ]}
    highlights={[
      [39950, 40600, 18, 176, 162, 21, 43700],
      [41100, 41700, 186, 176, 112, 21, 43700],
      [42350, 42950, 305, 176, 143, 21, 43700],
      [44350, 46200, 38, 256, 471, 18, 47100],
      [47700, 48100, 742, 214, 63, 18, 50700],
      [48100, 49000, 38, 235, 491, 18, 50700],
      [52000, 54100, 436, 446, 381, 18],
      [54100, 55100, 38, 467, 414, 18],
    ]} />
  <Translation timeMs={timeMs} source="Бастунис, Чирчелли и Хансен · arXiv 2610.08144" passages={[
    {at: 43900, lines: ['При переводе математического текста в Lean', 'можно потерять исходный смысл.']},
    {at: 47600, lines: ['Авторы разбирают работу OpenAI', 'об уравнениях Навье — Стокса.']},
    {at: 51900, lines: ['По выводу авторов, доказательство в Lean', 'расходится с доказательством в тексте статьи.']},
  ]} />
</>;

export const FinalRemark: React.FC<TimeProps> = ({timeMs}) => <>
  <Source name={pages.remark} timeMs={timeMs} view={[66, 4020, 700]}
    underlines={[[56800, 57200, 100, 4103, 181, 2.3]]}
    highlights={[[57300, 58400, 383, 4152, 333, 21], [58400, 59100, 98, 4176, 209, 21]]} />
  <Translation timeMs={timeMs} source="Xena Project · One final remark" passages={[
    {at: 57250, lines: ['Даже если код прошёл все проверки,', 'в доказательстве на бумаге может быть ошибка.']},
  ]} />
</>;
