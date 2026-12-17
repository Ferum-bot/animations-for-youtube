import React from 'react';
import {arrive, presence, presenterSafeLayout} from '@channel/motion-v2';
import {Margin, type TimeProps} from '../../shared/Editorial';
import {Source, type SourceRegion} from '../../shared/Source';

const pages = {
  // https://en.wikisource.org/wiki/Page:Passages_from_the_Life_of_a_Philosopher.djvu/83
  book: {src: 'assets/013-ai-factcheck/gigo/book.webp', bounds: [0, 0, 1920, 3010]},
  // https://ntrs.nasa.gov/api/citations/19680018440/downloads/19680018440.pdf (leaves 2 and 12)
  title: {src: 'assets/013-ai-factcheck/gigo/by.webp', bounds: [0, 0, 1943, 2500]},
  report: {src: 'assets/013-ai-factcheck/gigo/page.webp', bounds: [0, 0, 2240, 2900]},
} as const satisfies Record<string, SourceRegion>;

const width = presenterSafeLayout.panelWidth;
const Document: React.FC<{
  readonly author: string;
  readonly credit: string;
  readonly source: React.ComponentProps<typeof Source>;
  readonly children?: React.ReactNode;
}> = ({author, credit, source, children}) =>
  <Margin height={1100}>
    <text x={60} y={98} fontSize={62} fontWeight={670}>{author}</text>
    <text x={60} y={173} fontSize={41} opacity={0.78}>{credit}</text>
    <svg y={230} width={width} height={children ? 524 : 870} overflow="hidden">
      <Source {...source} viewportWidth={width} />
    </svg>
    <g fontSize={49} fontWeight={570}>{children}</g>
  </Margin>;

export const Babbage: React.FC<TimeProps> = ({timeMs}) =>
  <Document author="Чарльз Бэббидж" credit="Автобиография  /  1864  /  с. 67" source={{
    timeMs, name: pages.book, view: [68, 308, 1690],
    move: [
      {from: 15700, to: 17900, destination: [170, 886, 1460]},
      {from: 26600, to: 28500, destination: [184, 1040, 1430]},
    ],
    highlights: [
      [17960, 19000, 300, 1111, 773, 61, 20400],
      [20920, 21780, 1104, 1111, 451, 61, 28900],
      [22420, 24350, 252, 1177, 1306, 62, 28900],
      [24400, 24920, 251, 1244, 480, 61, 28900],
      [30260, 31750, 484, 1379, 1073, 61],
      [32120, 33800, 247, 1445, 1146, 61],
    ],
  }}>
    <g opacity={presence(timeMs, 11500, 20500, 370)}>
      <text x={58} y={890} fontSize={55}>Passages from the Life</text>
      <text x={58} y={968} fontSize={55}>of a Philosopher</text>
    </g>
    <g opacity={presence(timeMs, 20850, 29800, 360)}>
      <text x={58} y={850}>«Если ввести в машину</text>
      <text x={58} y={923}>неправильные числа, выдаст ли</text>
      <text x={58} y={996}>она правильные ответы?»</text>
    </g>
    <g opacity={arrive(timeMs, 30150)}>
      <text x={58} y={850}>«Я не в состоянии постичь, какого</text>
      <text x={58} y={923}>рода путаница в мыслях могла</text>
      <text x={58} y={996}>породить подобный вопрос».</text>
    </g>
  </Document>;

export const Hoos: React.FC<TimeProps> = ({timeMs}) =>
  <Document author="Ида Р. Хус" credit="NASA-CR-85204  /  Май 1967" source={{
    timeMs, name: pages.title, view: [476, 707, 959],
    move: {from: 55850, to: 57100, destination: [373, 1040, 1196]},
    highlights: [
      [54070, 54660, 886, 1241, 172, 49],
      [54840, 55480, 834, 1055, 222, 42],
      [57100, 57500, 1245, 1583, 162, 36],
      [57510, 58350, 441, 1621, 690, 35],
    ],
  }} />;

export const Passage: React.FC<TimeProps> = ({timeMs}) =>
  <Document author="Ида Р. Хус" credit="NASA-CR-85204  /  1967  /  с. 10" source={{
    timeMs, name: pages.report, view: [196, 106, 1702],
    move: {from: 59650, to: 60400, destination: [245, 304, 1491]},
    highlights: [[60200, 60500, 450, 679, 105, 54], [60650, 61400, 690, 770, 498, 55]],
    underlines: [[60000, 60600, 1150, 734, 507, 6]],
  }} />;
