import React from 'react';
import {easing, progress, v2Theme} from '@channel/motion-v2';
import {Source} from '../../shared/Source';
import {accent, Caption, Margin, type TimeProps} from '../../shared/Editorial';
import {pages} from './pages';

export const Postmortem: React.FC<TimeProps> = ({timeMs}) => <Margin height={895}>
  <svg width={1080} height={587} overflow="hidden">
    <Source name={pages.postmortem} timeMs={timeMs} viewportWidth={1080} view={[0, 0, 1080]}
      highlights={[[64900, 66100, 244, 164, 503, 29]]} />
  </svg>
  <text x={54} y={677} fontWeight={540} fontSize={42} opacity={0.78}>Леонарду де Моура · 24 августа 2026</text>
  <text x={52} y={765} fontWeight={660} fontSize={57}>Как искали ошибки</text>
  <text x={52} y={833} fontWeight={660} fontSize={57}>в ядре Lean</text>
</Margin>;

export const FirstFix: React.FC<TimeProps> = ({timeMs}) => <>
  <Source name={pages.july22} timeMs={timeMs} view={[0, 0, 1170]}
    move={{from: 72200, to: 73480, destination: [277, 105, 836]}}
    underlines={[[73800, 74600, 504, 178, 205, 3], [78700, 79700, 799, 305, 187, 2.4]]}
    highlights={[
      [75500, 76600, 310, 203, 361, 23],
      [77500, 78250, 471, 282, 181, 22],
      [78300, 79500, 666, 282, 322, 22],
    ]} />
  <Caption timeMs={timeMs} at={76100} credit="Lean 4.32.1 · исправлено 22 июля 2026"
    lines={['Специально написанная метапрограмма могла', 'заставить ядро принять доказательство False.']} />
</>;

export const SecondFix: React.FC<TimeProps> = ({timeMs}) => <>
  <Source name={pages.july28} timeMs={timeMs} view={[277, 105, 836]}
    underlines={[[82700, 83400, 504, 178, 205, 3]]}
    highlights={[[83800, 84650, 310, 203, 361, 23], [85500, 86800, 310, 282, 527, 22]]} />
  <Caption timeMs={timeMs} at={82600} credit="Lean 4.32.2 · исправлено 28 июля 2026"
    lines={['Через шесть дней исправили вторую ошибку.', 'Оба исправления вышли до ноябрьской работы.']} />
</>;

export const Checks: React.FC<TimeProps> = ({timeMs}) => <>
  <Source name={pages.mit} timeMs={timeMs} view={[0, 0, 1080]}
    move={[
      {from: 93900, to: 95050, destination: [80, 234, 920]},
      {from: 98450, to: 99650, destination: [80, 353, 920]},
    ]}
    highlights={[
      [95000, 95550, 691, 392, 203, 22],
      [95550, 96700, 124, 418, 466, 22],
      [99500, 100200, 331, 631, 99, 20],
      [100200, 100700, 459, 631, 40, 20],
    ]} />
  <Caption timeMs={timeMs} at={94700} credit="Эндрю Сазерленд · MIT · исходная версия от 20 ноября 2026"
    lines={['Сборка на Lean 4.33.1 прошла без ошибок.', 'Ядра nanoda и con-leche также приняли доказательство.']} />
</>;

// The five items remain visible together for “ты их видишь у себя на экране”.
const results = [
  'Гипотеза Римана в стандартной формулировке Mathlib.',
  'Та же гипотеза в развёрнутой записи.',
  'У L-функций Дирихле нет нулей правее Re(s) = ½ с оговоркой о полюсе.',
  'В полосе 0 < Re(s) < 1 все их нули лежат на прямой Re(s) = ½.',
  'То же утверждение для примитивных характеров Дирихле.',
];

export const Theorems: React.FC<TimeProps> = ({timeMs}) => {
  const panel = progress(timeMs, 104030, 104660, easing.transform);
  return <>
    <Source name={pages.theorems} timeMs={timeMs} view={[80, 3080, 920]}
      highlights={[[103320, 103820, 124, 3161, 115, 22]]}
      underlines={[[103880, 104270, 450, 3183, 74, 2.5]]} />
    <g transform={`translate(0 ${469 + 971 * (1 - panel)})`}>
      <rect width={2560} height={971} fill={v2Theme.background} />
      <text x={110} y={116} fontSize={76} fontWeight={660}>Что проверил Эндрю Сазерленд</text>
      {results.map((line, i) => {
        const at = 104460 + i * 375;
        const appear = progress(timeMs, at, at + 310);
        return <g key={line} opacity={appear} transform={`translate(0 ${239 + 138 * i + 17 * (1 - appear)})`}>
          <text x={108} y={0} fill={accent} fontSize={62} fontWeight={660}>0{i + 1}</text>
          <text x={245} y={0} fontSize={57} fontWeight={550}>{line}</text>
        </g>;
      })}
    </g>
  </>;
};
