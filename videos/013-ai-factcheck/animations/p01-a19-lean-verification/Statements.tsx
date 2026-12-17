import React from 'react';
import {easing, mix, progress, v2Theme} from '@channel/motion-v2';
import {accent, Margin, type TimeProps} from '../../shared/Editorial';

const Six: React.FC<TimeProps> = ({timeMs}) => {
  const regroup = progress(timeMs, 13100, 13860, easing.transform);
  const reveal = progress(timeMs, 10040, 10520);
  return <g opacity={reveal} transform="translate(0 546)">
    <text x={64} y={0} fontSize={48} fontWeight={570}>Проверим на числе 6</text>
    {[0, 1, 2, 3, 4, 5].map(i => {
      const pairs = 140 + i * 116 + Math.floor(i / 2) * 112;
      const fours = 140 + i * 116 + (i >= 4 ? 224 : 0);
      return <circle key={i} cx={mix(pairs, fours, regroup)} cy={124} r={39}
        fill={i >= 4 && regroup > 0.5 ? accent : v2Theme.text} />;
    })}
    <g fill={v2Theme.primary}>
      {[0, 1, 2].map(i => <rect key={i} x={90 + 344 * i} y={196}
        width={216 * (1 - regroup) * progress(timeMs, 10520 + 160 * i, 10870 + 160 * i)} height={11} />)}
      <rect x={90} y={196} width={448 * regroup} height={11} />
    </g>
    <g fontSize={63} fontWeight={640} textAnchor="middle">
      <text x={540} y={327} opacity={progress(timeMs, 11000, 11400) * (1 - regroup)}>6 = 2 × 3</text>
      <text x={540} y={327} opacity={regroup}>6 = 4 × 1 <tspan fill={accent}>+ 2</tspan></text>
    </g>
  </g>;
};

export const Statements: React.FC<TimeProps> = ({timeMs}) => {
  const weaker = progress(timeMs, 7600, 8180);
  const compare = progress(timeMs, 17000, 17600, easing.transform);
  const tested = progress(timeMs, 11100, 11600);
  const original = progress(timeMs, 14100, 14600);
  const equation = progress(timeMs, 9260, 10020, easing.transform);
  const height = 340 + 106 * progress(timeMs, 6660, 7430, easing.transform) + 654 * equation;
  return <Margin height={height}>
    <text x={62} y={104} fontSize={46} fontWeight={570} opacity={0.8}>Пример · делимость целого числа</text>
    <g fontWeight={660} fontSize={76}>
      <text x={62} y={250} fill={accent}>A</text>
      <text x={175} y={250}>n делится на 4</text>
      <g opacity={weaker}>
        <text x={62} y={391} fill={accent}>B</text>
        <text x={175} y={391}>n делится на 2</text>
      </g>
    </g>
    <path opacity={equation} d="M66 459H1014" stroke={v2Theme.text} strokeOpacity={0.25} strokeWidth={3} />
    <g opacity={1 - compare}>
      <Six timeMs={timeMs} />
      <text x={540} y={1001} textAnchor="middle" fontSize={62} fontWeight={650} opacity={tested}>
        {original > 0.5 ? 'Из B не следует A' : 'Для числа 6 верно B'}
      </text>
    </g>
    <g opacity={compare}>
      <text x={62} y={565} fontSize={62} fontWeight={670}>Две разные проверки</text>
      <g fontWeight={570} fontSize={55} opacity={0.52 + 0.48 * progress(timeMs, 21000, 21480)}>
        <text x={62} y={718} fill={accent}>1</text>
        <text x={148} y={718}>Верно ли доказано B?</text>
      </g>
      <g fontWeight={570} fontSize={55} opacity={0.52 + 0.48 * progress(timeMs, 24350, 24830)}>
        <text x={62} y={862} fill={accent}>2</text>
        <text x={148} y={862}>Совпадает ли B с тем,</text>
        <text x={148} y={935}>что требовалось доказать?</text>
      </g>
    </g>
  </Margin>;
};
