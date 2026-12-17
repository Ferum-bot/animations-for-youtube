import React from 'react';
import {easing, getV2Theme, progress, v2Theme} from '@channel/motion-v2';
import {Source} from '../../shared/Source';
import {Translation} from '../../shared/Translation';
import {pages} from './pages';
import {SourceCaption} from './SourceCaption';

type Props = {readonly timeMs: number};
const counts = [
  {at: 39100, x: 108, number: '175 187', label: 'файлов'},
  {at: 40800, x: 805, number: '17 374 215', label: 'строк'},
  {at: 42300, x: 1640, number: '15 531 759', label: 'непустых строк кода'},
] as const;

const Summary: React.FC<Props> = ({timeMs}) => {
  return <>
    <Source name={pages.mit} timeMs={timeMs} view={[0, 0, 1080]}
      move={{from: 37700, to: 38800, destination: [92, 114, 895]}}
      underlines={[[37300, 37700, 126, 176, 162, 2.5]]}
      highlights={[
        [counts[0].at, 39500, 346, 303, 94, 22],
        [counts[1].at, 41200, 473, 303, 122, 22],
        [counts[2].at, 42700, 668, 303, 82, 22],
      ]} />
    <SourceCaption timeMs={timeMs} at={38000} source="Эндрю Сазерленд, MIT · Исходная версия от 20 ноября 2026">
      {counts.map(({at, x, number, label}) => <g key={label} opacity={progress(timeMs, at + 370, at + 660)}>
        <text x={x} y={270} fontSize={132} fontWeight={700} fill={getV2Theme('signal').primary}>{number}</text>
        <text x={x} y={369} fontSize={62} fontWeight={580}>{label}</text>
      </g>)}
    </SourceCaption>
  </>;
};

const Polymath: React.FC<Props> = ({timeMs}) => {
  const enter = progress(timeMs, 45000, 45350, easing.transform);
  return <g transform={`translate(${100 - 25 * (1 - enter)} 145)`} opacity={enter}>
    <svg width={1080} height={800} overflow="hidden">
      <Source name={pages.polymath} timeMs={timeMs} viewportWidth={1080} view={[360, 310, 540]}
        underlines={[[45350, 45760, 380, 353, 169, 2.5]]}
        highlights={[[45900, 46760, 403, 628, 440, 17]]} />
    </svg>
    <g transform="translate(0 799)">
      <rect width={1080} height={348} fill={v2Theme.background} />
      <text x={52} y={84} fontSize={39} fontWeight={540} opacity={0.78}>Блог Теренса Тао · 24 ноября 2026</text>
      <text x={50} y={180} fontSize={58} fontWeight={660}>Как изложить доказательство</text>
      <text x={50} y={252} fontSize={58} fontWeight={660}>понятным для людей языком</text>
    </g>
  </g>;
};

export const Understanding: React.FC<Props> = ({timeMs}) => {
  const report = progress(timeMs, 36900, 37250, easing.transform);
  const presenter = progress(timeMs, 44550, 45000, easing.transform);
  return <>
    {report < 1 && <>
      <Source name={pages.second} timeMs={timeMs} view={[98, 202, 416]}
        move={{from: 32000, to: 32950, destination: [115, 262, 382]}}
        highlights={[[32700, 33500, 175, 327, 304, 11.5], [33500, 34400, 133, 339, 264, 11.5]]} />
      <Translation timeMs={timeMs} source="Левент Альпёге · с. 2" passages={[
        {at: 32900, lines: ['Я публикую доказательство, хотя ещё не освоил', 'значительную часть связанной с ним математики.']},
      ]} />
    </>}
    {timeMs >= 36500 && presenter < 1 && <g opacity={report * (1 - presenter)}>
      <Summary timeMs={timeMs} />
    </g>}
    {timeMs >= 44550 && <Polymath timeMs={timeMs} />}
  </>;
};
