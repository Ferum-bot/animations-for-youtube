import React from 'react';
import {easing, productionCanvas, progress, v2Theme} from '@channel/motion-v2';
import {Source} from '../../shared/Source';
import {Translation} from '../../shared/Translation';

const credit = 'Левент Альпёге · 20 ноября 2026';

// The first sentence spans three lines in the scan. Keep all three above
// the translation as it expands, then uncover the rest of the same paragraph.
const StudentYears: React.FC<{readonly timeMs: number}> = ({timeMs}) => {
  const appear = progress(timeMs, 53000, 53600, easing.transform);
  const leave = progress(timeMs, 67800, 68600, easing.transform);
  const methods = progress(timeMs, 57750, 58400);
  const top = 395 + (productionCanvas.height - 395) * (1 - appear + leave);
  return <g transform={`translate(0 ${top})`}>
    <rect width={productionCanvas.width} height={1050} opacity={0.97} fill={v2Theme.background} />
    <text x={124} y={139} fontSize={47} fontWeight={540} opacity={0.78}>{credit} · смысловой перевод</text>
    <g fontSize={92} fontWeight={630}>
      <text x={118} y={311}>Ещё студентом я втайне строил планы</text>
      <text x={118} y={427}>по этой задаче на десятилетия вперёд.</text>
    </g>
    <g opacity={methods} fontSize={78} fontWeight={530} transform={`translate(0 ${22 * (1 - methods)})`}>
      <text x={120} y={603}>Поэтому я старался заранее изучить все методы,</text>
      <text x={120} y={707}>которые могли бы мне пригодиться.</text>
    </g>
  </g>;
};

// The whole passage is on page one. The final idea is on the line directly
// below “I guided us”, while the remark about Claude's pace appears earlier.
export const Note: React.FC<{readonly timeMs: number}> = ({timeMs}) => <>
  <Source name="paragraph" timeMs={timeMs} view={[98, 121, 416]}
    move={{from: 52000, to: 53300, destination: [116, 192, 380]}}
    highlights={[
      [53400, 54250, 232, 204, 74, 12, 57600],
      [54600, 55250, 328, 204, 151, 12, 57600],
      [55250, 55750, 133, 216.5, 39, 12, 57600],
      [57900, 59100, 277, 216.5, 202, 12, 62800],
      [59100, 60200, 133, 228.5, 259, 12, 62800],
      [68600, 69100, 395, 228.5, 84, 12, 71700],
      [69100, 69900, 133, 240.5, 283, 12, 71700],
      [72100, 73000, 133, 252.5, 206, 12, 74900],
      [75400, 76200, 251, 276, 60, 12, 78100],
      [78300, 78900, 385, 264, 94, 12, 81100],
      [78900, 79350, 133, 276, 67, 12, 81100],
      [81350, 82550, 288, 300, 191, 12, 85000],
      [82550, 83150, 133, 312, 79, 12, 85000],
      [85300, 86500, 216, 312, 190, 12],
    ]}
    underlines={[
      [63200, 63700, 249, 216, 56, 1.1, 68400],
      [64000, 64500, 134, 228, 36, 1.1, 68400],
      [65000, 65600, 416, 228, 35, 1.1, 68400],
      [79600, 80400, 251, 288, 59, 1.1, 81100],
    ]} />
  {timeMs < 68600 && <StudentYears timeMs={timeMs} />}
  <Translation timeMs={timeMs} source={credit} height={500} passages={[
    {at: 68600, lines: ['В последние месяцы мы с Claude', 'с удовольствием работали вместе.']},
    {at: 71800, lines: ['К концу работы Claude далеко меня опередил.']},
    {at: 75100, lines: ['В упрощённой постановке задачи', 'присутствовали две совершенно разные идеи.']},
    {at: 78300, lines: ['Я наметил путь, как соединить эти две идеи.']},
    {at: 81250, lines: ['Я подсказал, где в исходной задаче искать', 'аналог этой упрощённой ситуации.']},
    {at: 85200, lines: ['А потом Claude начал меня поражать.']},
  ]} />
</>;
