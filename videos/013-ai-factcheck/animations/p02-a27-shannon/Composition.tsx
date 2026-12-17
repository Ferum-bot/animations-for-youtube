import React from 'react';
import {articleSequence} from '../../shared/ArticleSequence';
import {Source} from '../../shared/Source';
import {pages} from '../../shared/scaling/pages';
import {arrive, v2Theme as ink} from '@channel/motion-v2';
import {accent, Caption, Margin, type TimeProps} from '../../shared/Editorial';
import {Loss} from '../../shared/scaling/Loss';

const Paper: React.FC<TimeProps> = ({timeMs}) => <>
  <Source name={pages.sh} timeMs={timeMs} view={[2, 20, 374]}
    move={{from: 2740, to: 4020, destination: [63, 53, 254]}}
    highlights={[[1950, 2660, 147, 92, 87, 12]]}
    underlines={[[820, 1740, 86, 89, 209, 1.5]]} />
  <Caption timeMs={timeMs} at={650} credit="Клод Шеннон   /   1951"
    lines={['Предсказание и энтропия печатного английского текста']} />
</>;

const Letters: React.FC<TimeProps> = ({timeMs}) => {
  const reveal = arrive(timeMs, 9930, 300);
  return <>
    <Source name={pages.letters} timeMs={timeMs} view={[12, 257, 353]}
      highlights={[[6620, 7370, 34, 381, 310, 11], [7380, 7830, 34, 393, 72, 11]]} />
    <g opacity={arrive(timeMs, 7990)}>
      <rect y={900} width={2560} height={540} fill={ink.background} />
      <text x={130} y={1058} fontSize={56}>Угадайте следующую букву</text>
      <text x={130} y={1250} fontSize={102} fontFamily={ink.fontMono}>THERE IS NO REVERSE ON A MOTORCYCL<tspan fill={accent} opacity={reveal}>E</tspan></text>
      <rect x={2217} y={1278} width={65} height={9} fill={accent} />
    </g>
  </>;
};

const Guesses: React.FC<TimeProps> = ({timeMs}) => <>
  <Source timeMs={timeMs} name={pages.guess} view={[6, 48, 366]}
    move={[
      {from: 14500, to: 15560, destination: [31, 82, 180]},
      {from: 17200, to: 18500, destination: [16, 105, 350]},
    ]}
    highlights={[[15560, 15950, 49, 119, 22, 10, 17500], [16000, 16420, 80, 119, 15, 10, 17500],
      [18550, 19620, 43, 180, 303, 11]]} />
  <Caption timeMs={timeMs} at={13900} until={18350} credit="Шеннон  /  Стр. 56  /  Пример (9)"
    lines={['Верхняя строка — исходный текст.', 'Единица под буквой — угадали сразу.']} />
  <Caption timeMs={timeMs} at={18400} credit="Один из опытов Шеннона"
    lines={['С первой попытки угаданы', '79 из 102 символов  ≈  77,5 %']} />
</>;

const estimates = [
  ['26 равновероятных букв', 4.70, '4,70'],
  ['Контекст до 8 букв', 2.3, '≈ 2,3'],
  ['Контекст до 100 букв', 1, '≈ 1'],
] as const;

const Context: React.FC<TimeProps> = ({timeMs}) => <Margin height={1080}>
  <text x={60} y={100} fontSize={56} fontWeight={650}>Энтропия английского текста</text>
  <text x={60} y={174} fontSize={42} opacity={0.78}>Оценки Шеннона  /  бит на букву</text>
  {estimates.map(([label, amount, display], i) => {
    const draw = arrive(timeMs, 24600 + 1560 * i, 780);
    const focus = i === 2 ? arrive(timeMs, 39200) : 0;
    return <g key={label} opacity={draw} transform={'translate(60 ' + (295 + i * 179) + ')'}>
      <text fontSize={48}>{label}</text>
      <text fontSize={51} fontWeight={640} x={952} textAnchor="end">{display}</text>
      <rect y={41} width={950} height={31} fill={ink.line} />
      <rect y={41} width={950 * (amount / 4.7) * draw} height={31} fill={ink.primary} />
      <rect y={41} width={950 * (amount / 4.7) * focus} height={31} fill={accent} />
    </g>;
  })}
  <text x={60} y={834} fontSize={36} opacity={0.76}>Bell System Technical Journal  /  1951, с. 50, 54</text>
  <svg y={923} width={1080} height={157} overflow="hidden">
    <Source name={pages.letters} timeMs={timeMs} viewportWidth={1080} view={[7, 161, 362]}
      highlights={[[26000, 26600, 49, 172, 127, 11]]} />
  </svg>
</Margin>;

const Fit: React.FC<TimeProps> = ({timeMs}) => <>
  <Source name={pages.fit} timeMs={timeMs} view={[36, 342, 523]}
    move={{from: 45400, to: 47200, destination: [51, 454, 331]}}
    highlights={[[49100, 49700, 85, 520, 47, 13]]}
    underlines={[[47400, 48150, 232, 515, 116, 2]]} />
  <Caption timeMs={timeMs} at={43500} until={48700} credit="1951 → 2022   /   71 год спустя"
    lines={['Hoffmann et al. оценивают потери на токен.']} />
  <Caption timeMs={timeMs} at={48800} credit="Hoffmann et al.   /   Стр. 25, формула (10)"
    lines={['Оценка постоянного слагаемого E = 1,69']} />
</>;

const Floor: React.FC<TimeProps> = ({timeMs}) => <Loss timeMs={timeMs} numeric />;

export default articleSequence('Шеннон и энтропия текста', 'shannon', [
  {from: 180, until: 6400, scene: Paper},
  {from: 6040, until: 10830, scene: Letters, fadeOut: 380},
  {from: 13400, until: 23650, scene: Guesses, fadeOut: 450},
  {from: 23700, until: 42800, scene: Context, fadeOut: 440},
  {from: 43000, until: 52460, scene: Fit},
  {from: 52100, until: 62700, scene: Floor, fadeOut: 460},
]);
