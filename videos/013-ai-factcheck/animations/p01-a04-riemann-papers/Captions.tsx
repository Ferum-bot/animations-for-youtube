import React from 'react';
import {easing, getV2Theme, productionCanvas, progress, v2Theme} from '@channel/motion-v2';

type Caption = {
  readonly from: number;
  readonly to: number;
  readonly fade?: 'panel' | 'text';
  readonly size: number;
} & (
  | {readonly kind: 'estimate'; readonly formula: string; readonly lines: readonly [string, string]}
  | {readonly kind: 'excerpt'; readonly text: string; readonly credit: string}
);

const noteStart = 27500;
const note = 'Левент Альпёге · перевод фрагмента записки';
const captions: readonly Caption[] = [
  {from: 7770, to: 14470, fade: 'panel', kind: 'estimate', size: 144, formula: '≥ 67,25 %',
    lines: ['Доля простых нулей на критической прямой', 'среди всех нетривиальных нулей']},
  {from: 16950, to: 20400, kind: 'estimate', size: 116, formula: '5/12 ≈ 41,67 %',
    lines: ['На критической прямой лежит больше 5/12', 'всех нетривиальных нулей']},
  {from: noteStart, to: 33100, fade: 'text', kind: 'excerpt', size: 55, credit: note,
    text: '«Я полагаю, что, работая с Claude, я нашёл доказательство гипотезы Римана»'},
  {from: 33100, to: 36550, fade: 'text', kind: 'excerpt', size: 84, credit: note,
    text: 'Обобщённая гипотеза Римана'},
  {from: 36550, to: 39300, kind: 'excerpt', size: 92, credit: 'Область применимости · Эндрю Сазерленд, MIT',
    text: 'L-функции Дирихле'},
];

export const Captions: React.FC<{readonly timeMs: number}> = ({timeMs}) => {
  const item = captions.find(({from, to}) => timeMs >= from && timeMs < to);
  if (!item) return null;
  // Hold a single backing under the November quotations as the wording changes.
  const enter = progress(timeMs, item.from, item.from + 320);
  const panel = item.kind === 'excerpt' ? progress(timeMs, noteStart, noteStart + 320) : enter;
  const exit = progress(timeMs, item.to - 220, item.to, easing.transform);
  return <g transform={`translate(0 ${productionCanvas.height - 310 + (1 - panel) * 40})`}
    opacity={panel * (item.fade === 'panel' ? 1 - exit : 1)}>
    <rect width={productionCanvas.width} height={310} fill={v2Theme.background} />
    {item.kind === 'estimate' ? <g>
      <text x={110} y={192} fontSize={item.size} fontWeight={700} fill={getV2Theme('signal').primary}>
        {item.formula}
      </text>
      {item.lines.map((line, i) => <text key={line} x={1040} y={133 + 74 * i} fontSize={57} fontWeight={570}>
        {line}
      </text>)}
    </g> : <g opacity={enter * (item.fade === 'text' ? 1 - exit : 1)}>
      <text x={115} y={135} fontSize={item.size} fontWeight={680}>{item.text}</text>
      <text x={118} y={212} fontSize={48} fontWeight={500}>{item.credit}</text>
    </g>}
  </g>;
};
