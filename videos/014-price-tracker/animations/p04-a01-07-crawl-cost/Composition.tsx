import React from 'react';
import {codeTheme as t, presence, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Header, Highlight, Table} from '../../shared/Checks';

// Estimate from the script, p. 27. The last row is billed per GB, not per request.
const prices = [
  ['Amazon Creators API', 'бесплатно', 'Не хватит квоты', 10800, 12700],
  ['Keepa', '≈ 0,026 € / 1 000 запросов', '≈ 385 тыс. €', 12600, 14000],
  ['Сервисы скрейпинга', '0,06–1,50 $ / 1 000 запросов', '0,9–22,5 млн $', 13900, 15300],
  ['Свой краулер', '1–4 $ / ГБ трафика', '4–16 млн $', 15200, 17700],
] as const;

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  return <Insert {...props} mediaName="07-crawl-cost" label="Расходы на ежедневный обход каталога">
    <Table title="Ежедневный обход 500 млн товаров" height={852}>
      <Header columns={[[26, 'Способ'], [560, 'Тариф'], [1220, 'За месяц']]}/>
      <rect x={538} width={642} height={551} fill={t.primary} opacity={0.09 * presence(ms, 5830, 10800)}/>
      {prices.map(([method, rate, cost, start, end], i) => {
        const compare = i > 0 ? presence(ms, i === 1 ? 18000 : 19600, 24900, 430) : 0;
        return <g key={method} transform={`translate(0 ${83 + 117 * i})`}>
          <Highlight ms={ms} from={start} until={end} height={117}/>
          <text x={26} y={73} fontWeight={680} fontSize={41}>{method}</text>
          <text x={560} y={73} fontSize={38}>{rate}</text>
          <rect x={1200} y={12} width={490} height={93} opacity={compare} fill={t.selection}/>
          <text x={1220} y={74} fontWeight={730} fontSize={43 + 4 * compare} fill={t.keyword}>{cost}</text>
        </g>;
      })}
      <g fill={t.line} fontSize={33} fontWeight={580}>
        <text y={634} x={26}>Оценка на 22.12.2026</text>
        <text y={634} x={1674} textAnchor="end">Для своего краулера учтён только трафик</text>
      </g>
    </Table>
  </Insert>;
};
export default Composition;
