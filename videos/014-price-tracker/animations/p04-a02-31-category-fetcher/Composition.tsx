import React from 'react';
import {codeTheme as t, presence, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Node, Route} from '../../shared/Flow';
import {Worksheet, shift} from '../../shared/Sql';

const prices = ['1 290', '2 490', '1 790', '990', null, '1 490', '890', '1 690', '1 190'];

function Category({ms}: {ms: number}) {
  const missing = shift(ms, 18100);
  const known = shift(ms, 20900);
  return <g transform="translate(59 165)">
    <rect width={751} height={763} fill="white" stroke={t.line} strokeWidth={3}/>
    <path d="M0 85 H751" stroke={t.divider} strokeWidth={3}/>
    <text x={37} y={57} fontSize={39} fontWeight={700}>Футболки</text>
    {prices.map((price, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const read = shift(ms, 5620 + i * 295, 430);
      return <g key={i} transform={`translate(${136 + col * 239} ${178 + row * 213})`} textAnchor="middle">
        <path d="M-31 -57 Q0 -20 31 -57 L84 -28 L62 12 L42 0 V66 H-42 V0 L-62 12 L-84 -28Z"
          stroke={t.line} strokeLinejoin="round" strokeWidth={4} fill={[t.gutter, t.selection, t.surface][(i + row) % 3]}/>
        <path d="M-32 -57 Q0 -5 32 -57 M-42 54 H42" stroke={t.line} strokeWidth={3} fill="none"/>
        <rect x={-96} y={78} width={192} height={60} fill={price ? t.selection : t.warningSelection}
          opacity={price ? read : missing * (1 - known)}/>
        <text y={122} fontSize={39} fontWeight={730} fill={price ? t.keyword : known > 0.5 ? t.success : t.text}>
          {price ? price + ' ₽' : known > 0.5 ? '1 390 ₽' : '—'}
        </text>
      </g>;
    })}
  </g>;
}

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  return <Insert {...props} mediaName="31-category-fetcher" label="Сбор цен со страницы категории">
    <Worksheet top={169} height={1102}>
      <text x={57} y={102} fontWeight={750} fontSize={54}>Один запрос к категории</text>
      <Category ms={ms}/>
      <Route d="M810 537 H1086" color={t.primary} amount={shift(ms, 2400, 700)}/>
      <Node x={1390} y={537} width={592} title="Category Fetcher" caption="цены с витрины"
        focus={presence(ms, 1200, 5000)}/>
      <g opacity={shift(ms, 14300)}>
        <text x={58} y={1023} fontSize={48} fontWeight={710} fill={t.primary}>Один ответ → десятки цен</text>
      </g>
      <g opacity={shift(ms, 18300)}>
        <Route d="M810 662 H900 V1004 H1084" amount={shift(ms, 18300, 640)}/>
        <Node x={1390} y={1004} width={592} title="Price Fetcher" caption="цена из карточки"
          focus={presence(ms, 19600, 21500)}/>
      </g>
      <g opacity={shift(ms, 21900)}>
        <Route d="M1390 462 V268" amount={shift(ms, 21900, 690)}/>
        <text x={1430} y={373} fontSize={38} fill={t.line}>Цены</text>
        <Node x={1390} y={185} width={592} title="Price Service" tone="existing" focus={presence(ms, 22700, 25000)}/>
      </g>
      <g opacity={shift(ms, 25100)}>
        <Route d="M1390 612 V717" amount={shift(ms, 25100, 580)}/>
        <Node x={1390} y={800} width={592} title="Product Picker" caption="что уже проверено"
          tone="existing" focus={presence(ms, 25700, 28900)}/>
      </g>
    </Worksheet>
  </Insert>;
};
export default Composition;
