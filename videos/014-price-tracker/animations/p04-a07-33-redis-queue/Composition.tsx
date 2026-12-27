import React from 'react';
import {codeTheme as t, presence, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Sql, Worksheet, shift} from '../../shared/Sql';
import {Header} from '../../shared/Checks';
import {Node, Route} from '../../shared/Flow';

const before = [
  ['SELECT product_id', [5200, 9000]],
  ['FROM products', [8950, 12800]],
  ['WHERE next_check_at <= now()', [6400, 9000]],
  ['ORDER BY next_check_at;'],
  [''],
  ['-- 500 млн товаров · каждую минуту', [8950, 12800]],
] as const;

// Example times for four independent sorted sets. A claim moves the score, not the member.
const sets = [
  ['A', ['42', '17', '83'], ['12:00', '12:08', '12:18']],
  ['B', ['53', '28', '61'], ['12:01', '13:00', '15:20']],
  ['C', ['52', '12', '74'], ['12:09', '14:10', '21:00']],
  ['D', ['95', '38', '49'], ['12:11', '15:48', '23:15']],
] as const;

function Schedule({ms, expand}: {ms: number; expand: number}) {
  const claimed = shift(ms, 41200, 640);
  const retry = shift(ms, 56100, 580);
  const accepted = shift(ms, 62400, 1100);
  const limit = shift(ms, 28400);
  const clock = ms < 53500 ? '12:00' : '12:02';
  const leased = presence(ms, 41200, 53500, 290);
  const due = presence(ms, 33000, 41200) + presence(ms, 53500, 56400);
  const deadline = accepted > 0.4 ? '12:32' : retry > 0.5 ? '12:04' : claimed > 0.5 ? '12:02' : '12:00';
  return <g transform="translate(53 55)">
    <text y={57} fontSize={54} fontWeight={740}>Redis · очередь по сроку</text>
    <text x={1670} y={57} textAnchor="end" fontSize={49} fontFamily={t.fontMono} fill={t.primary}>{clock}</text>
    <g transform="translate(0 118)">
      <Header columns={[[22, 'Уровень'], [450, 'Товар → следующая проверка'], [1424, 'Позже →']]}/>
      {sets.map(([tier, ids, times], i) => <g key={tier} transform={`translate(0 ${85 + i * 115})`}>
        <text x={24} y={73} fontSize={43} fill={t.keyword} fontFamily={t.fontMono}>due:wb:{tier}</text>
        {ids.map((id, j) => {
          const selected = id === '42';
          const offset = i === 0 ? (selected ? 2 : -1) * accepted : 0;
          const crossing = i === 0 && !selected ? Math.sin(accepted * Math.PI) : 0;
          return <g key={id} transform={`translate(${415 + (j + offset) * 425} ${57})`}
            opacity={1 - crossing}>
            <rect y={-45} width={396} height={90} fill={t.gutter}/>
            {selected && <>
              <rect y={-45} width={396} height={90} fill={t.selection} stroke={t.primary} strokeWidth={4}
                opacity={Math.max(due, retry, leased)}/>
              <rect y={-45} width={396} height={90} fill={t.warningSelection} opacity={leased}/>
            </>}
            <text x={198} y={15} textAnchor="middle" fontSize={39} fontFamily={t.fontMono}
              fill={selected ? t.keyword : t.text}>#{id} → {selected ? deadline : times[j]}</text>
          </g>;
        })}
        <path d="M0 115 H1700" stroke={t.divider} strokeWidth={2}/>
      </g>)}
    </g>
    <g opacity={limit}>
      <Node x={260} y={844} width={472} title="Product Picker" focus={presence(ms, 30500, 40700)}/>
      <g opacity={1 - shift(ms, 40000)}>
        <text x={602} y={822} fontSize={44} fontWeight={680}>Бюджет площадки</text>
        <text x={602} y={891} fontSize={42} fill={t.primary}>1 токен → 1 запрос</text>
      </g>
      <g opacity={presence(ms, 40400, 56000, 320)}>
        <text x={593} y={828} fontSize={46} fontWeight={710}>
          {ms < 48300 ? 'Захват №42 · срок сдвинут на 2 минуты' : ms < 53500 ? 'Сбой · результат не получен' : '№42 снова доступен для проверки'}
        </text>
        <rect x={595} y={881} width={1040} height={22} fill={t.gutter}/>
        <rect x={595} y={881} width={1040 * (1 - shift(ms, 48200, 5300))} height={22} fill={t.primary}/>
      </g>
      <g opacity={shift(ms, 56000)}>
        <Route d="M496 844 H611" amount={shift(ms, 56500, 570)}/>
        <Node x={850} y={844} width={465} title="Price Fetcher" focus={presence(ms, 56800, 61300)}/>
        <Route d="M1083 844 H1194" amount={shift(ms, 60800, 570)}/>
        <Node x={1440} y={844} width={476} title="Price Service" focus={presence(ms, 61100, 63600)}/>
      </g>
    </g>
    <text x={850} y={730 + 300 * expand} textAnchor="middle" fontWeight={680} fill={t.primary} fontSize={42}>
      {ms < 56000 ? 'Сначала A, затем B, C и D' : ms < 65700 ? 'После успешной проверки назначаем новый срок'
        : 'Частота изменений влияет на интервал в B, C и D'}
    </text>
  </g>;
}

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  const expand = shift(ms, 27400, 840);
  return <Insert {...props} mediaName="33-redis-queue" label="От SQL к очередям Redis и повторной проверке при сбое">
    {ms < 19800 && <g opacity={1 - shift(ms, 19300, 500)}><Sql rows={before}/></g>}
    {ms >= 19800 && <g opacity={shift(ms, 19800, 530)}>
      <Worksheet top={139 + 150 * (1 - expand)} height={862 + 300 * expand}>
        <Schedule ms={ms} expand={expand}/>
      </Worksheet>
    </g>}
  </Insert>;
};
export default Composition;
