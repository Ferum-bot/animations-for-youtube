import React from 'react';
import {codeTheme as t, presence, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Node, Route, handwriting} from '../../shared/Flow';
import {shift} from '../../shared/Sql';

// Page 37. The same routes are retraced in order during the final recap.
const paths = [
  'M398 340 V588',
  'M668 670 H971',
  'M1498 670 H1790',
  'M2064 748 V1036 H1518',
  'M948 1036 H675',
  'M1234 957 V759',
  'M1234 1111 V1183',
];

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  const focus = (from: number, until: number) => presence(ms, from, until, 480);
  const proxy = shift(ms, 13800, 540);
  return <Insert {...props} mediaName="39-picker-architecture" label="От очередей Product Picker к проверке цены">
    {/* CapCut 1227, upper-right camera clipped to the canvas. */}
    <path d="M0 0 H1989 V364 H2560 V1440 H0 Z" fill={t.surface}/>
    <rect x={100} y={438} width={2360} height={411} strokeDasharray="17 12" stroke={t.primary}
      fill="none" strokeWidth={4}/>
    <g fontFamily={handwriting} textAnchor="middle" fontSize={39} fill={t.text}>
      <text x={1010} y={118}>ссылка · просмотр · подписка</text>
      <text x={1234} y={521} fill={t.primary} fontSize={50} fontWeight={700}>Product Picker</text>
      <text x={1275} y={917} textAnchor="start">ответ или отказ</text>
      <text x={2111} y={957} textAnchor="start">задание</text>
      <text x={1274} y={1160} textAnchor="start">цена</text>
      <text x={1640} y={630}>пора</text>
    </g>
    <Route d="M1010 138 V185"/>
    <Route d="M1376 264 H1262"/>
    <Route d="M765 264 H677"/>
    {paths.map((d, i) => <g key={d}>
      <Route d={d}/>
      <Route d={d} color={t.primary} amount={shift(ms, 22800 + i * 845, 555)}/>
    </g>)}
    <Route d="M668 1081 H945" amount={proxy}/>
    <Node x={398} y={260} width={540} title="PostgreSQL" caption="products · спрос" tone="store"/>
    <Node x={1010} y={264} width={490} title="Product Service" tone="existing"/>
    <Node x={1645} y={264} width={538} title="Category Fetcher" caption="новые товары"/>
    <Node x={398} y={670} width={540} title="Уровни A–D" caption="от 30 мин до недели" focus={focus(5960, 8180)}/>
    <Node x={1234} y={670} width={514} title="Redis" caption="очереди по сроку" tone="store" focus={focus(8180, 11100)}/>
    <Node x={2064} y={670} width={538} title="Бюджет запросов" caption="токены площадки" focus={focus(11100, 13700)}/>
    <Node x={398} y={1036} width={540} title="Маркетплейс" tone="existing"/>
    <Node x={1234} y={1036} width={570} title="Price Fetcher" caption="проверка цены"
      tone="existing" focus={focus(13700, 17500)}/>
    <Node x={1234} y={1264} width={570} title="Price Service" tone="existing" focus={focus(28300, 30400)}/>
    <g opacity={proxy} fontFamily={handwriting} fill={t.primary} textAnchor="middle" fontSize={38}>
      <text x={805} y={987}>через прокси</text>
      <text x={805} y={1148}>ответ</text>
    </g>
  </Insert>;
};
export default Composition;
