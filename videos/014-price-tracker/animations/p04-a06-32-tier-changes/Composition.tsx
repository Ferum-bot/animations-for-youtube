import React from 'react';
import {codeTheme as t, mix, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Worksheet, shift} from '../../shared/Sql';
import {Insert} from '../../shared/Insert';
import {Header, tiers} from '../../shared/Checks';

const overdue = [
  {id: 18, count: 15, rank: 2},
  {id: 42, count: 420, rank: 0},
  {id: 35, count: 3, rank: 3},
  {id: 71, count: 180, rank: 1},
] as const;

function Priority({ms}: {ms: number}) {
  const sort = shift(ms, 10200, 1150);
  const selected = shift(ms, 11800, 570);
  return <g>
    <text fontSize={54} fontWeight={740} y={65}>Уровень A · не хватает запросов</text>
    <g transform="translate(0 125)">
      <Header columns={[[32, 'Срок уже наступил'], [650, 'Подписчиков'], [1160, 'Бюджет на 2 запроса']]}/>
      {overdue.map(({id, count, rank}, i) => {
        const take = rank < 2;
        const arc = Math.sin(Math.PI * sort) * (rank > i ? 143 : -143);
        return <g key={id} transform={`translate(0 ${85 + mix(i, rank, sort) * 123})`}>
          <rect width={1700} height={118} fill={t.selection} opacity={take ? selected : 0}/>
          <g transform={`translate(${arc} 0)`} fontSize={45} fontWeight={720}>
            <text x={211} y={76} textAnchor="middle">№{id}</text>
            <text x={760} y={76} textAnchor="middle" fill={t.primary}>{count}</text>
          </g>
          <text x={1160} y={76} fontSize={41} fontWeight={680} opacity={selected}
            fill={take ? t.success : t.line}>{take ? 'Проверяем' : 'Ждёт'}</text>
        </g>;
      })}
    </g>
    <text y={833} fontSize={45} fill={t.primary} fontWeight={720} opacity={shift(ms, 7480)}>
      Сначала товары с большим числом подписчиков
    </text>
  </g>;
}

// One product. Demotion after cancellation is intentionally delayed by a day.
const moves = [
  {at: 23400, tier: 0, label: 'Оформили подписку → проверяем сразу'},
  {at: 28100, tier: 0, label: 'Отменили последнюю подписку'},
  {at: 30100, tier: 1, label: 'Сутки без подписки → уровень B'},
  {at: 33200, tier: 3, label: 'Несколько дней нет товара → раз в неделю'},
  {at: 38700, tier: 1, label: 'Товар вернулся, его снова часто смотрят'},
  {at: 46100, tier: 2, label: 'Product Picker · неделю нет просмотров'},
] as const;

function Change({ms}: {ms: number}) {
  const active = moves.filter(m => ms >= m.at).at(-1);
  let position = 3;
  for (const move of moves) position = mix(position, move.tier, shift(ms, move.at + 330, 820));
  return <g>
    <text fontSize={54} fontWeight={740} y={65}>Как товар меняет уровень</text>
    <g transform="translate(0 125)">
      <Header columns={[[26, 'Уровень'], [243, 'Интервал'], [820, 'Товар'], [1240, 'Проверок за неделю']]}/>
      {tiers.map(({tier, interval}, i) => <g key={tier} transform={`translate(0 ${83 + 122 * i})`}>
        <rect width={1700} height={122} fill={t.selection} opacity={Math.max(0, 1 - Math.abs(position - i))}/>
        <text x={97} y={80} fontSize={55} fontWeight={750} fill={t.primary} textAnchor="middle">{tier}</text>
        <text x={243} y={79} fontSize={43} fontWeight={620}>{interval}</text>
        <text x={1430} y={79} fontSize={44} fontWeight={680} textAnchor="middle">{[336, 28, 7, 1][i]}</text>
        <path d="M0 122 H1700" stroke={t.divider} strokeWidth={2}/>
      </g>)}
      <g transform={`translate(878 ${144 + position * 122})`}>
        <rect x={-115} y={-45} width={230} height={90} fill={t.primary}/>
        <text textAnchor="middle" y={17} fontSize={48} fontWeight={720} fill={t.surface}>№42</text>
      </g>
    </g>
    <text y={831} fontSize={47} fontWeight={710} fill={t.keyword}
      opacity={active ? shift(ms, active.at, 270) : 1}>{active?.label ?? 'Пока нет спроса — одна проверка в неделю'}</text>
  </g>;
}

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  return <Insert {...props} mediaName="32-tier-changes" label="Очередь уровня A и переходы между уровнями">
    <Worksheet top={238} height={964}>
      <g transform="translate(53 39)">
        <g opacity={1 - shift(ms, 15900)}><Priority ms={ms}/></g>
        <g opacity={shift(ms, 16260)}><Change ms={ms}/></g>
      </g>
    </Worksheet>
  </Insert>;
};
export default Composition;
