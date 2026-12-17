import React from 'react';
import {articleSequence} from '../../shared/ArticleSequence';
import {Source} from '../../shared/Source';
import {pages} from '../../shared/scaling/pages';
import {arrive, easing, mix, progress, SourceImage, v2Theme as ink} from '@channel/motion-v2';
import {accent, Margin, type TimeProps} from '../../shared/Editorial';

const options = [
  ['снег', 60, 90], ['дождь', 25, 6], ['град', 10, 3], ['другое', 5, 1],
] as const;
const decimal = (n: number) => n.toFixed(2).replace('.', ',');

const Token: React.FC<TimeProps> = ({timeMs}) => {
  const answer = arrive(timeMs, 11100);
  const update = progress(timeMs, 19500, 21700, easing.transform);
  const probability = Math.round(mix(60, 90, update)) / 100;
  const average = arrive(timeMs, 24100);
  return <Margin height={1030}>
    <text x={64} y={88} fontSize={39} opacity={0.75}>Пример  /  Числа для иллюстрации</text>
    <g fontSize={62} fontWeight={650}>
      <text x={64} y={208}>Зимой с неба падает</text>
      <text x={757} y={208} fill={accent} opacity={answer}>снег</text>
      <rect x={756} y={232} width={176} height={7} fill={accent} />
    </g>
    {options.map(([word, before, after], i) => {
      const shown = arrive(timeMs, 7420 + 145 * i, 530);
      const value = mix(before, after, update);
      const actual = i === 0;
      return <g key={word} transform={'translate(64 ' + (345 + i * 100) + ')'} opacity={shown}>
        <text fontSize={49} fill={actual && answer ? accent : ink.text}>{word}</text>
        <rect x={220} y={-31} width={505} height={26} fill={ink.line} />
        <rect x={220} y={-31} width={5.05 * value * shown} height={26} fill={actual && answer ? accent : ink.primary} />
        <text x={932} textAnchor="end" fontSize={46} fontFamily={ink.fontMono}>{Math.round(value)} %</text>
      </g>;
    })}
    <g opacity={arrive(timeMs, 14300)}>
      <rect x={64} y={714} width={946} height={3} fill={ink.line} />
      <text x={64} y={814} fontSize={50} opacity={1 - average}>Потеря на слове «снег»</text>
      <text x={64} y={938} fontSize={79} opacity={1 - average} fontWeight={620}>
        −ln({decimal(probability)}) ≈ <tspan fill={accent}>{decimal(-Math.log(probability))}</tspan>
      </text>
      <text x={64} y={814} fontSize={49} opacity={average}>Средняя потеря по токенам</text>
      <text x={64} y={938} fontSize={79} fill={accent} opacity={arrive(timeMs, 26900)} fontWeight={620}>Кросс-энтропия</text>
    </g>
  </Margin>;
};

const authors = [['Ian Goodfellow', 627], ['Yoshua Bengio', 633], ['Aaron Courville', 667]] as const;

const Book: React.FC<TimeProps> = ({timeMs}) => <>
  <rect width="100%" height="100%" fill={ink.background} />
  <SourceImage src={pages.cover.src} x={149} y={162} width={845} height={1118} />
  <g transform="translate(1130 300)">
    <text fontSize={58} opacity={0.78}>MIT Press   /   2016</text>
    <text y={186} fontSize={145} fontWeight={690}>Deep Learning</text>
    {authors.map(([name, width], i) =>
      <g key={name} transform={'translate(0 ' + (380 + 151 * i) + ')'}>
        <text fontSize={88} fontWeight={550}>{name}</text>
        <rect y={27} width={width * arrive(timeMs, 34300 + i * 690, 710)} height={10} fill={accent} />
      </g>)}
  </g>
</>;

const Chapter: React.FC<TimeProps> = ({timeMs}) => <>
  <Source timeMs={timeMs} name={pages.chapter} view={[262, 100, 576]}
    underlines={[[38540, 39030, 320, 196, 118, 2]]} />
</>;

const Identity: React.FC<TimeProps> = ({timeMs}) =>
  <Source timeMs={timeMs} name={pages.book} view={[260, 329, 580]}
    move={{from: 39650, to: 40600, destination: [295, 371, 289]}}
    highlights={[[40600, 41400, 319, 422, 179, 17]]} />;

const Decomposition: React.FC<TimeProps> = ({timeMs}) => {
  const kl = arrive(timeMs, 42550, 640);
  const entropy = arrive(timeMs, 49550);
  const bars = arrive(timeMs, 52700, 620);
  const p = mix(0.9, 0.7, progress(timeMs, 55100, 56600, easing.transform))
    - 0.2 * progress(timeMs, 58300, 60100, easing.transform);
  const bits = -Math.log2(p * (1 - p)) / 2;
  const x = 350;
  return <>
    <rect width="100%" height="100%" fill={ink.background} />
    <text x={132} y={161} fontSize={52} opacity={0.78}>Deep Learning  /  Глава 3  /  Стр. 73</text>
    <g transform={'translate(0 ' + mix(568, 376, bars) + ')'} fontSize={148} fontWeight={580}>
      <text x={216}>H(P, Q)</text>
      <text x={863}>=</text>
      <text x={1050} fill={entropy ? accent : ink.text}>H(P)</text>
      <text x={1462}>+</text>
      <text x={1650}>D<tspan dy={32} fontSize={79}>KL</tspan><tspan dy={-32}>(P ‖ Q)</tspan></text>
      <rect x={1640} y={70} width={669 * kl} height={14} fill={ink.primary} />
      <rect x={1040} y={70} width={345 * entropy} height={14} fill={accent} />
    </g>
    <g fontSize={58} opacity={1 - bars}>
      <text x={1050} y={787} opacity={entropy}>Неопределённость данных</text>
      <text x={1650} y={946} opacity={kl}>Ошибка модели</text>
      <path d="M1970 665V861" opacity={kl} stroke={ink.primary} strokeWidth={7} />
    </g>
    <g opacity={bars} fontSize={60}>
      <rect x={x} y={902} width={415} height={348} fill={accent} />
      <rect x={x} y={902 - 348 * (bits - 1)} width={415} height={348 * (bits - 1)} fill={ink.primary} />
      <text x={x + 207} y={1103} fill={ink.background} textAnchor="middle" fontWeight={700}>H(P) = 1</text>
      <text x={x + 207} y={845 - 348 * (bits - 1)} fontWeight={650} textAnchor="middle">{decimal(bits)} бит</text>
      <text x={973} y={721} fontWeight={670} fontSize={79}>Честная монета</text>
      <text x={973} y={868} fill={accent}>Данные P</text>
      <text x={2180} y={868} textAnchor="end">50 / 50</text>
      <text x={973} y={1001}>Прогноз Q</text>
      <text x={2180} y={1001} textAnchor="end">{Math.round(100 * p)} / {100 - Math.round(100 * p)}</text>
      <path d="M973 1068H2180" stroke={ink.line} strokeWidth={4} />
      <rect x={974} y={1157} width={42} height={42} fill={ink.primary} />
      <text x={1050} y={1200}>Расхождение</text>
      <text x={2180} y={1200} textAnchor="end">{decimal(bits - 1)} бит</text>
    </g>
  </>;
};

const Uncertainty: React.FC = () => <Margin height={552}>
  <text x={68} y={143} fontSize={80} fill={accent} fontWeight={680}>H(P)</text>
  <text x={68} y={244} fontSize={73} fontWeight={640}>Энтропия данных</text>
  <text x={68} y={380} fontSize={53}>Даже зная шансы, мы не знаем,</text>
  <text x={68} y={455} fontSize={53}>какой стороной упадёт монета.</text>
</Margin>;

export default articleSequence('Предсказание токена и кросс-энтропия', 'cross-entropy', [
  {from: 4960, until: 31150, scene: Token, fadeOut: 440},
  {from: 31300, until: 38360, scene: Book},
  {from: 38000, until: 39860, scene: Chapter},
  {from: 39500, until: 42460, scene: Identity},
  {from: 42100, until: 62830, scene: Decomposition, fadeOut: 490},
  {from: 62900, until: 72730, scene: Uncertainty, fadeOut: 450},
]);
