import React from 'react';
import {
  arrive, easing, mix, presence, presenterSafeLayout, productionCanvas, progress, v2Theme,
} from '@channel/motion-v2';
import {accent, type TimeProps} from '../../shared/Editorial';

type Variant = 'original' | 'gospel';

// Change both initials together so no intermediate acronym appears.
const Initial: React.FC<{readonly x: number; readonly change: number; readonly focus: number}> =
  ({x, change, focus}) => <g transform={'translate(' + x + ' 0)'}>
    {change < 0.5 ? <>
      <text y={-40 * change}>G</text>
      <text opacity={focus} fill={accent}>G</text>
    </> : <text y={40 * (1 - change)} fill={accent}>S</text>}
  </g>;

const Phrase: React.FC<{
  readonly y: number;
  readonly enter: number;
  readonly change: number;
  readonly word: 'Shit' | 'Gospel';
  readonly direction: 'In' | 'Out';
  readonly ending: number;
}> = ({y, enter, change, word, direction, ending}) => {
  const line = (value: string, opacity: number, offset: number) =>
    <text x={72} y={offset} opacity={opacity}>
      <tspan fill={accent}>{value[0]}</tspan>{value.slice(1)}
      <tspan opacity={ending}> <tspan fill={accent}>{direction[0]}</tspan>{direction.slice(1)}</tspan>
    </text>;
  return <g transform={'translate(0 ' + (y + 22 * (1 - enter)) + ')'} opacity={enter} fontSize={112} fontWeight={650}>
    {line('Garbage', 1 - progress(change, 0, 0.5), -24 * change)}
    {line(word, progress(change, 0.5, 1), 24 * (1 - change))}
  </g>;
};

const Acronym: React.FC<TimeProps & {readonly variant: Variant}> = ({timeMs, variant}) => {
  const gospel = variant === 'gospel';
  const swap = (at: number) => progress(timeMs, at, at + 240, easing.transform);
  const initials = gospel ? 0 : swap(9270);
  const output = gospel ? swap(62470) : initials;
  const outputPresence = gospel ? 1 :
    presence(timeMs, 1350, 9270, 240) + arrive(timeMs, 10030, 240);
  const reveal = gospel ? 1 : progress(timeMs, 430, 860, easing.transform);
  const translation = gospel ? arrive(timeMs, 65000) : presence(timeMs, 3520, 6400, 340);
  const focus = gospel ? presence(timeMs, 62470, 65000, 300) : 0;
  return <g transform={`translate(${presenterSafeLayout.left} ${(productionCanvas.height - 1030) / 2})`}
    stroke={v2Theme.background} strokeWidth={7} strokeOpacity={0.75} strokeLinejoin="round"
    style={{paintOrder: 'stroke fill', textShadow: `0 4px 10px ${v2Theme.background}`}}>
    <g fontSize={320} fontWeight={790} textAnchor="middle" strokeWidth={9}
      transform={'translate(0 ' + (mix(615, 316, reveal) + 32 * (1 - arrive(timeMs, 0))) + ')'}>
      <Initial x={190} change={initials} focus={0} />
      <text x={395}>I</text>
      <Initial x={591} change={initials} focus={focus} />
      <text x={873}>O</text>
    </g>
    <Phrase y={528} direction="In" word="Shit" change={initials}
      enter={gospel ? 1 : arrive(timeMs, 660, 240)} ending={gospel ? 1 : arrive(timeMs, 1130, 180)} />
    <Phrase y={664} direction="Out" word={gospel ? 'Gospel' : 'Shit'} change={output}
      enter={outputPresence} ending={gospel ? 1 : arrive(timeMs, 1950, 180)} />
    <g opacity={translation} fontSize={56} fontWeight={700} strokeWidth={5}>
      <text x={76} y={804}>Мусор на входе.</text>
      {gospel ? <g opacity={arrive(timeMs, 65900)}>
        <text x={76} y={880}>Истина в последней инстанции</text>
        <text x={76} y={951}>на выходе.</text>
      </g> : <text x={76} y={880} opacity={arrive(timeMs, 4480)}>Мусор на выходе.</text>}
    </g>
  </g>;
};

export const Original: React.FC<TimeProps> = ({timeMs}) => <Acronym timeMs={timeMs} variant="original" />;
export const Gospel: React.FC<TimeProps> = ({timeMs}) => <Acronym timeMs={timeMs} variant="gospel" />;
