import React from 'react';
import {arrive, presenterSafeLayout, presence} from '@channel/motion-v2';
import {articleSequence} from '../../shared/ArticleSequence';
import {accent, Margin, type TimeProps} from '../../shared/Editorial';
import {Source} from '../../shared/Source';
import {pages} from '../../shared/scaling/pages';

const width = presenterSafeLayout.panelWidth;

const Excerpt: React.FC<{
  readonly title: string;
  readonly reference: string;
  readonly stage: React.ReactNode;
  readonly source: React.ComponentProps<typeof Source>;
  readonly children?: React.ReactNode;
}> = ({title, reference, stage, source, children}) =>
  <Margin height={870}>
    <text x={56} y={91} fontSize={57} fontWeight={650}>{title}</text>
    <text x={width - 56} y={90} textAnchor="end" fontSize={39} opacity={0.8}>{reference}</text>
    <svg y={142} width={width} height={490} overflow="hidden">
      <Source {...source} viewportWidth={width} />
    </svg>
    <text x={56} y={717} fontSize={46}>{stage}</text>
    <g fontSize={65} fontWeight={650} fill={accent}>{children}</g>
  </Margin>;

const Paper: React.FC<TimeProps> = ({timeMs}) =>
  <Excerpt title="DeepSeek-Coder" reference="Стр. 1" stage="Предобучение" source={{
    name: pages.base, timeMs, view: [38, 78, 519],
    underlines: [[9200, 9670, 86, 132, 122, 2]],
  }} />;

const Training: React.FC<TimeProps> = ({timeMs}) =>
  <Excerpt title="DeepSeek-Coder" reference="Стр. 2" stage="Предобучение" source={{
    name: pages.train, timeMs, view: [52, 207, 489],
    move: {from: 10200, to: 11250, destination: [63, 241, 191]},
    highlights: [[11120, 11760, 120, 281, 77, 14]],
  }}>
    <text x={56} y={816} opacity={arrive(timeMs, 10950)}>2 триллиона токенов</text>
  </Excerpt>;

const Instructions: React.FC<TimeProps> = ({timeMs}) =>
  <Excerpt title="DeepSeek-Coder" reference="§ 3.7" stage="Обучение по инструкциям" source={{
    name: pages.instruct, timeMs, view: [50, 490, 494],
    move: [
      {from: 14200, to: 15100, destination: [55, 517, 250]},
      {from: 17550, to: 19100, destination: [258, 595, 210]},
    ],
    highlights: [[14550, 15270, 70, 540, 119, 14], [19200, 19900, 320, 631, 89, 14]],
  }}>
    <text x={56} y={816} opacity={arrive(timeMs, 19100)}>2 миллиарда токенов</text>
  </Excerpt>;

const Llama: React.FC<TimeProps> = ({timeMs}) =>
  <Excerpt title="Code Llama" reference="Рис. 2  /  7B, 13B, 34B"
    stage={<>
      <tspan x={56} opacity={presence(timeMs, 25600, 30600, 300)}>Обучение на коде</tspan>
      <tspan x={56} opacity={arrive(timeMs, 31500)}>Обучение по инструкциям</tspan>
    </>} source={{
    name: pages.llama, timeMs, view: [56, 14, 499],
    move: [
      {from: 26600, to: 27900, destination: [93, 67, 151]},
      {from: 30200, to: 31900, destination: [357, 64, 170]},
    ],
    underlines: [[28000, 28500, 191, 118, 18, 1.5], [32100, 32600, 391, 112, 11, 1.5]],
  }}>
    <text x={56} y={816} opacity={presence(timeMs, 28200, 30600, 300)}>500 млрд токенов</text>
    <text x={56} y={816} opacity={arrive(timeMs, 32200)}>Около 5 млрд токенов</text>
  </Excerpt>;

const Scores: React.FC<TimeProps> = ({timeMs}) =>
  <Margin height={1150}>
    <text x={57} y={93} fontSize={54} fontWeight={650}>DeepSeek-Coder 6.7B</text>
    <text x={57} y={168} fontSize={44}>HumanEval  /  Python</text>
    <svg y={224} width={width} height={638} overflow="hidden">
      <Source name={pages.result} timeMs={timeMs} viewportWidth={width} view={[62, 271, 472]}
        move={{from: 40000, to: 41200, destination: [63, 380, 203]}}
        highlights={[[39620, 39960, 202, 291, 30, 11],
          [41200, 42100, 73, 394, 158, 11], [42700, 43600, 73, 467, 158, 11]]} />
    </svg>
    <g opacity={arrive(timeMs, 43100)}>
      <text x={57} y={974} fontSize={69} fontWeight={650}>49,4 % → 78,6 %</text>
      <text x={57} y={1072} fill={accent} fontSize={60} fontWeight={640}>+29,2 п. п.</text>
    </g>
  </Margin>;

export default articleSequence('DeepSeek-Coder и Code Llama', 'fine-tuning', [
  {from: 8600, until: 10460, scene: Paper},
  {from: 10100, until: 13760, scene: Training},
  {from: 13400, until: 22800, scene: Instructions, fadeOut: 430},
  {from: 25600, until: 36000, scene: Llama, fadeOut: 460},
  {from: 38300, until: 46900, scene: Scores, fadeOut: 470},
]);
