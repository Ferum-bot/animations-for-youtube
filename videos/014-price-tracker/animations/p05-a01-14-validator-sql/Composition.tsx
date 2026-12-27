import React from 'react';
import {codeTheme as t, presence, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Sql, half, listingHeight, SheetTransition, shift} from '../../shared/Sql';
import {Table, Header} from '../../shared/Checks';

const installs = [
  ['CREATE TABLE installs (', [7380, 9150], [30000, 31100]],
  ['  install_id uuid PRIMARY KEY,'],
  ['  confirmed int NOT NULL DEFAULT 0,'],
  ['  refuted int NOT NULL DEFAULT 0,'],
  ['  first_seen timestamptz NOT NULL,'],
  ["  state text NOT NULL DEFAULT 'probation'", [30700, 35900]],
  [');'],
] as const;

// The journal is folded until the narration moves to individual fields.
const overview = [
  ['CREATE TABLE price_observations (…);', [4850, 6110], [9150, 9940]],
  [''],
  ['CREATE TABLE verification_tasks (', [6100, 7380]],
  ['  task_id bigint PRIMARY KEY,'],
  ['  product_id bigint NOT NULL,'],
  ['  trigger_obs_id uuid NOT NULL,', [6100, 7380]],
  ['  priority real NOT NULL,'],
  ['  deadline_at timestamptz NOT NULL,'],
  ["  state text NOT NULL DEFAULT 'queued'"],
  [');'],
  [''],
  ...installs,
] as const;

const journal = [
  ['CREATE TABLE price_observations (', [9800, 10900]],
  ['  obs_id uuid PRIMARY KEY,'],
  ['  product_id bigint NOT NULL,'],
  ['  region text,'],
  ['  price_kind text NOT NULL,'],
  ['  price_minor bigint,'],
  ['  in_stock boolean,'],
  ['  observed_at timestamptz NOT NULL,'],
  ['  received_at timestamptz NOT NULL,'],
  ['  source text NOT NULL,', [22150, 23900]],
  ['  install_id uuid,'],
  ['  parser_version text,', [23900, 27200]],
  ['  asn int,', [27200, 30000]],
  ['  ip_subnet cidr,'],
  ['  currency char(3),'],
  ["  status text NOT NULL DEFAULT 'pending',", [10900, 20000]],
  ['  reason text', [20000, 22150]],
  [');'],
] as const;

const outcomes = [
  ['pending', 'Ждёт проверки', 11300],
  ['corroborated', 'На график', 14100],
  ['rejected', 'Отклонено', 15900],
  ['quarantined', 'В карантин', 17400],
] as const;
const states = [
  ['normal', 'Обычная установка', 30700],
  ['probation', 'Новая, пока без доверия', 31900],
  ['shadow', 'Уличена во лжи', 33500],
] as const;

function Definitions({ms, entries}: {ms: number; entries: typeof outcomes | typeof states}) {
  const width = (2 * half - 72) / entries.length;
  return <g textAnchor="middle">
    {entries.map(([key, meaning, at], i) => {
      const active = presence(ms, at, entries[i + 1]?.[2] ?? at + 2400);
      return <g key={key} transform={`translate(${36 + (i + 0.5) * width} 0)`} opacity={shift(ms, at - 240, 260)}>
        <rect x={12 - width / 2} width={width - 24} y={24} height={156} fill={t.selection} opacity={active}/>
        <text y={87} fill={t.primary} fontSize={45} fontFamily={t.fontMono} fontWeight={700}>{key}</text>
        <text y={148} fontWeight={650} fontSize={39}>{meaning}</text>
      </g>;
    })}
  </g>;
}

const notes = [
  [20000, 'reason', 'Почему принято это решение'],
  [22150, 'source', 'Кто увидел цену'],
  [23900, 'parser_version', 'Версия правил разбора страницы'],
  [27200, 'asn', 'Номер автономной системы провайдера'],
] as const;

function JournalDetail({ms}: {ms: number}) {
  return <>
    <g opacity={1 - shift(ms, 19700, 250)}><Definitions ms={ms} entries={outcomes}/></g>
    {notes.map(([at, key, meaning], i) =>
      <g key={key} opacity={presence(ms, at, notes[i + 1]?.[0] ?? 30100, 200)}>
        <text x={75} y={120} fontSize={49} fontFamily={t.fontMono} fill={t.primary}>{key}</text>
        <text x={590} y={120} fontWeight={650} fontSize={48}>{meaning}</text>
      </g>)}
  </>;
}

function Retention({ms}: {ms: number}) {
  return <Table title="Сколько храним данные" height={578}>
    <Header columns={[[32, 'Таблица'], [665, 'Данные'], [1430, 'Срок']]}/>
    {([
      ['price_observations', 'Журнал наблюдений', '90 дней', 36200],
      ['price_history', 'Принятые цены', 'Годы', 39900],
    ] as const).map(([table, label, period, at], i) =>
      <g key={table} transform={`translate(0 ${83 + i * 145})`} opacity={shift(ms, at)}>
        <path d="M0 145 H1700" stroke={t.divider} strokeWidth={2}/>
        <text x={32} y={90} fontFamily={t.fontMono} fontSize={46}>{table}</text>
        <text x={665} y={90} fontSize={46} fontWeight={640}>{label}</text>
        <text x={1430} y={92} fontSize={52} fontWeight={760} fill={t.primary}>{period}</text>
      </g>)}
  </Table>;
}

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  const journalHeight = listingHeight(journal.length) + 204;
  const installsHeight = listingHeight(installs.length) + 204;
  return <Insert {...props} mediaName="14-validator-sql" label="Observation Validator — журнал, перепроверка и установки">
    <SheetTransition ms={ms} at={9970} from={listingHeight(overview.length)} to={listingHeight(journal.length)}/>
    <SheetTransition ms={ms} at={30000} from={journalHeight} to={installsHeight}/>
    <SheetTransition ms={ms} at={36100} from={installsHeight} to={578}/>
    {ms < 9970 && <g opacity={1 - shift(ms, 9730, 240)}><Sql rows={overview}/></g>}
    {ms >= 9970 && ms < 30000 && <g opacity={presence(ms, 9970, 30000, 240)}>
      <Sql rows={journal} detail={{at: 10200, height: 204, content: <JournalDetail ms={ms}/>}}/>
    </g>}
    {ms >= 30000 && ms < 36100 && <g opacity={presence(ms, 30000, 36100, 240)}>
      <Sql rows={installs} detail={{at: 29200, height: 204, content: <Definitions ms={ms} entries={states}/>}}/>
    </g>}
    {ms >= 36100 && <g opacity={shift(ms, 36100, 240)}><Retention ms={ms}/></g>}
  </Insert>;
};
export default Composition;
