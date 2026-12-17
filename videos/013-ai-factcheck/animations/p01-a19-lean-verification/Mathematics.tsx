import React from 'react';
import {progress, v2Theme} from '@channel/motion-v2';
import {Source} from '../../shared/Source';
import {accent, Caption, Margin, type TimeProps} from '../../shared/Editorial';
import {pages} from './pages';

export const Association: React.FC<TimeProps> = ({timeMs}) => <>
  <Source name={pages.ahm} timeMs={timeMs} view={[0, 0, 1180]}
    move={[
      {from: 116500, to: 118100, destination: [102, 268, 790]},
      {from: 121200, to: 122500, destination: [136, 483, 724]},
    ]}
    underlines={[[118300, 119020, 231, 435, 158, 2.4]]}
    highlights={[
      [122400, 123010, 620, 569, 184, 24],
      [123010, 124440, 174, 593, 641, 24],
      [124440, 124820, 174, 617, 90, 24],
    ]} />
  <Caption timeMs={timeMs} at={124900} credit="Association for Human Mathematics · 20 ноября 2026 · перевод"
    lines={['«На данный момент ни один человек не может', 'обоснованно утверждать, что способен нести ответственность', 'за такой документ или хотя бы понимать его».']} />
</>;

export const Declaration: React.FC<TimeProps> = ({timeMs}) => <>
  <Source name={pages.tao} timeMs={timeMs} view={[0, 72, 1040]}
    move={[
      {from: 134800, to: 136300, destination: [357, 292, 546]},
      {from: 141440, to: 142840, destination: [357, 572, 546]},
    ]}
    underlines={[[136400, 137150, 380, 353, 444, 2]]}
    highlights={[
      [137900, 139500, 594, 387, 266, 16],
      [143000, 143640, 696, 650, 120, 17, 149470],
      [143640, 146170, 379, 667, 434, 17, 149470],
      [146170, 146900, 379, 684, 73, 17, 149470],
      [151200, 152500, 616, 616, 216, 17],
      [152500, 154400, 379, 633, 249, 17],
    ]} />
  <Caption timeMs={timeMs} at={135900} until={141900} credit="Блог Теренса Тао · 11 сентября 2026"
    lines={['Декларацию первыми подписали 25 лауреатов', 'Филдсовской премии.']} />
  <Caption timeMs={timeMs} at={143050} until={150050} credit="A Severe Misalignment of AI in Mathematics · перевод"
    lines={['«Цели компаний, занимающихся ИИ, и цели', 'математического сообщества существенно расходятся».']} />
  <Caption timeMs={timeMs} at={150100} credit="Декларация · 11 сентября 2026 · смысловой перевод"
    lines={['Авторы критикуют использование известных задач', 'как теста для оценки возможностей ИИ.']} />
</>;

const ideas = [
  {at: 162460, label: 'Новые методы'},
  {at: 164520, label: 'Понимание закономерностей'},
  {at: 168120, label: 'Обучение исследователей'},
  {at: 173220, label: 'Повторное применение идей'},
  {at: 178180, label: 'Развитие науки'},
];

// These are the presenter’s takeaways, separate from the translated quotation.
export const Methods: React.FC<TimeProps> = ({timeMs}) => <Margin height={1150}>
  <svg width={1080} height={348} overflow="hidden">
    <Source name={pages.tao} timeMs={timeMs} viewportWidth={1080} view={[360, 812, 540]}
      highlights={[
        [162400, 163300, 640, 861, 237, 17, 164400],
        [164500, 165600, 507, 844, 265, 17, 168000],
        [168200, 169300, 566, 912, 297, 17, 172950],
        [169300, 170500, 379, 929, 336, 17, 172950],
        [173100, 174500, 379, 963, 374, 17],
      ]} />
  </svg>
  <text x={54} y={470} fontSize={40} fontWeight={540} opacity={0.76}>Кратко о декларации · 11 сентября</text>
  <text x={52} y={570} fontSize={62} fontWeight={670}>Что даёт решение задачи</text>
  {ideas.map(({at, label}, i) => {
    const enter = progress(timeMs, at, at + 380);
    const next = ideas[i + 1];
    const on = next ? 1 - progress(timeMs, next.at, next.at + 260) : 1;
    return <g key={label} opacity={enter} transform={`translate(0 ${692 + i * 92 + 15 * (1 - enter)})`}>
      <path d="M56 -18h35" stroke={accent} strokeWidth={7} />
      <text x={121} fontSize={54} fontWeight={580} fill={v2Theme.text} opacity={0.72 + 0.28 * on}>{label}</text>
    </g>;
  })}
</Margin>;
