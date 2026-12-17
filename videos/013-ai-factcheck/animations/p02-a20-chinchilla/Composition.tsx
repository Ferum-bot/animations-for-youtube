import React from 'react';
import {articleSequence} from '../../shared/ArticleSequence';
import {Source} from '../../shared/Source';
import {pages} from '../../shared/scaling/pages';
import {arrive} from '@channel/motion-v2';
import {accent, Caption, Margin, type TimeProps} from '../../shared/Editorial';
import {Curve, Loss} from '../../shared/scaling/Loss';

const Paper: React.FC<TimeProps> = ({timeMs}) => <>
  <Source timeMs={timeMs} name={pages.ch} view={[28, 33, 540]}
    move={[
      {from: 2500, to: 3330, destination: [43, 74, 300]},
      {from: 4900, to: 5990, destination: [28, 33, 540]},
      {from: 10660, to: 11800, destination: [42, 154, 510]},
    ]}
    highlights={[[3330, 3810, 62, 121, 76, 12, 5370], [11850, 12720, 222, 251, 121, 13],
      [14520, 15180, 406, 251, 128, 13], [15200, 15480, 62, 266, 54, 13], [15900, 16550, 132, 266, 109, 13]]}
    underlines={[[700, 2040, 73, 104, 426, 2, 2960]]} />
  <Caption timeMs={timeMs} at={580} until={10560} credit="DeepMind   /   Март 2022"
    lines={['Как распределить вычислительный бюджет', 'между размером модели и объёмом данных?']} />
  <Caption timeMs={timeMs} at={12100} credit="Более 400 языковых моделей"
    lines={['От 70 млн до более чем 16 млрд параметров', 'От 5 до 500 млрд токенов']} />
</>;

const Budget: React.FC<TimeProps> = ({timeMs}) => <>
  <Source timeMs={timeMs} name={pages.iso} view={[38, 63, 517]}
    move={{from: 21400, to: 22700, destination: [30, 77, 344]}}
    underlines={[[19700, 20400, 111, 235, 80, 2, 21000]]} />
  <Caption timeMs={timeMs} at={19100} credit="Hoffmann et al.  /  Рис. 3"
    lines={['Каждая кривая — фиксированный бюджет.', 'Где на этой кривой потери минимальны?']} />
</>;

const Equation: React.FC<TimeProps> = ({timeMs}) =>
  <Source timeMs={timeMs} name={pages.eq} view={[37, 404, 522]}
    move={{from: 27900, to: 29240, destination: [193, 465, 208]}}
    highlights={[[26940, 27500, 62, 441, 259, 14]]}
    underlines={[[29250, 30000, 241, 541, 110, 1.6]]} />;

const Limit: React.FC<TimeProps> = ({timeMs}) =>
  <Margin height={650}>
    <text x={70} y={128} fontSize={83} fontWeight={650}>L̂(N, D) → <tspan fill={accent}>E</tspan></text>
    <g transform="translate(0 -96) scale(.434)"><Curve amount={1} /></g>
    <text x={70} y={588} fontSize={54} fontWeight={600} opacity={arrive(timeMs, 64600)}>Что означает E?</text>
  </Margin>;

const Entropy: React.FC<TimeProps> = ({timeMs}) => <>
  <Source timeMs={timeMs} name={pages.eq} view={[42, 481, 510]}
    move={{from: 70200, to: 71500, destination: [55, 496, 312]}}
    highlights={[[71800, 72600, 147, 559, 112, 14]]} />
  <Caption timeMs={timeMs} at={72250} credit="Hoffmann et al.  /  § 3.3"
    lines={['Авторы связывают E', 'с энтропией естественного текста.']} />
</>;

export default articleSequence('Chinchilla — что остаётся при масштабировании', 'chinchilla', [
  {from: 0, until: 19060, scene: Paper},
  {from: 18700, until: 26960, scene: Budget},
  {from: 26600, until: 31560, scene: Equation},
  {from: 31200, until: 58400, scene: Loss, fadeOut: 430},
  {from: 58400, until: 69960, scene: Limit},
  {from: 69600, until: 75800, scene: Entropy, fadeOut: 450},
]);
