import React from 'react';
import {easing, getV2Theme, progress, v2Theme} from '@channel/motion-v2';
import {Source} from '../../shared/Source';
import {Translation} from '../../shared/Translation';
import {pages} from './pages';
import {SourceCaption} from './SourceCaption';

type Props = {readonly timeMs: number};
const accent = getV2Theme('signal').primary;
const steps = [
  {at: 23480, caption: 'Объявление теоремы'},
  {at: 24800, caption: 'Утверждение, которое нужно доказать'},
  {at: 26800, caption: 'Ссылка на доказательство'},
  {at: 29400, caption: 'Через import подключаются другие модули'},
] as const;

const Theorem: React.FC<Props> = ({timeMs}) => {
  const active = steps.findIndex((step, i) => timeMs >= step.at && timeMs < (steps[i + 1]?.at ?? Infinity));
  const emphasis = (index: number) => active === index ? accent : v2Theme.text;
  const imports = active === 3;
  return <SourceCaption timeMs={timeMs} at={steps[0].at} source={imports ? 'src/Main.lean · строка 2' : 'src/Main.lean · строка 4'}>
    <text x={106} y={225} fontSize={66} fontFamily={v2Theme.fontMono} xmlSpace="preserve">
      {imports ? <><tspan fill={accent}>import</tspan>{' Supplements.Kernels.MainTheoremsAll'}</> : <>
        <tspan fill={emphasis(0)}>theorem riemannHypothesis</tspan>{' : '}
        <tspan fill={emphasis(1)}>RiemannHypothesis</tspan>{' := '}
        <tspan fill={emphasis(2)}>rhOfAll</tspan>
      </>}
    </text>
    {steps.map(({at, caption}, i) => {
      const next = steps[i + 1];
      const show = progress(timeMs, at, at + 200) *
        (next ? 1 - progress(timeMs, next.at - 150, next.at) : 1);
      return <text key={at} x={108} y={372} fontSize={72} fontWeight={640} opacity={show}>{caption}</text>;
    })}
  </SourceCaption>;
};

export const LeanCode: React.FC<Props> = ({timeMs}) => {
  const definition = progress(timeMs, 19180, 19500, easing.transform) *
    (1 - progress(timeMs, 23100, 23480, easing.transform));
  return <>
    <Source name={pages.github} timeMs={timeMs} view={[0, 0, 1340]}
      move={[
        {from: 16800, to: 17920, destination: [0, 165, 1015]},
        {from: 20700, to: 22900, destination: [320, 172, 1018]},
      ]}
      highlights={[
        [16400, 16800, 81, 238, 55, 20, 18700],
        [17300, 17850, 69, 644, 68, 20],
        [18030, 18520, 550, 190, 79, 21, 19180],
        [23480, 23960, 428, 410, 185, 17, 24600],
        [24800, 25350, 631, 410, 126, 17, 26550],
        [26800, 27200, 783, 410, 54, 17, 29100],
        [29400, 30050, 428, 370, 307, 17],
      ]} />
    {timeMs >= 23480 && <Theorem timeMs={timeMs} />}
    {timeMs >= 18700 && timeMs < 23480 && <g opacity={definition}>
      <Source name={pages.lean} timeMs={timeMs} view={[0, 0, 1240]}
        move={{from: 19580, to: 20500, destination: [0, 338, 592]}}
        underlines={[[19900, 20550, 247, 536, 216, 3], [20700, 21300, 32, 565, 139, 3]]} />
      <Translation timeMs={timeMs} source="lean-lang.org" height={300}
        passages={[{at: 20400, lines: ['Lean — язык программирования и система', 'формальной проверки доказательств.']}]} />
    </g>}
  </>;
};
