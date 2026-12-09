import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  codeTheme, easing, mix, presence, PresenterPreview, progress, SceneStage,
  useSceneTime, type PreviewProps,
} from '@channel/motion-v2';
import {blue, ink, page, quiet} from '../../shared/engine/Drawing';

const media = {
  photoSrc: 'generated/012-reddit-search/opensearch-guardrails.jpg',
  audioSrc: 'generated/012-reddit-search/opensearch-guardrails.wav',
};

// PDF pp. 82–83; the last row names the request-memory breaker as a concrete example.
const settings = [
  {at: 2810, name: 'search.allow_expensive_queries', meaning: 'false — запрет дорогих запросов'},
  {at: 4550, name: 'indices.query.bool.max_clause_count', meaning: 'Число условий в булевом запросе'},
  {at: 5570, name: 'search.default_search_timeout', meaning: 'Тайм-аут поиска на шарде'},
  {at: 7820, name: 'search.max_buckets', meaning: 'Число групп агрегации в ответе'},
  {at: 9250, name: 'indices.breaker.request.limit', meaning: 'Порог памяти для запроса'},
] as const;

const width = 1824;
const gutter = 48;
const rowHeight = 87;
const listY = 150;
const summaryAt = 10680;

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs, endMs} = useSceneTime();
  const visible = presence(timeMs, 0, endMs, 350);
  // One highlight follows the speaker through the list; row labels stay still.
  const cursor = settings.slice(1).reduce((row, setting) =>
    row + progress(timeMs, setting.at, setting.at + 175, easing.transform), 0);
  const focus = presence(timeMs, settings[0].at, summaryAt, 240);

  return <AbsoluteFill>
    <PresenterPreview {...props} media={media}/>
    <SceneStage label="Настройки защиты OpenSearch" opacity={visible}>
      <g transform={`translate(368 ${446 + mix(8, 0, visible)})`}>
        <rect width={width} height={610} rx={10} fill={page} stroke={codeTheme.line} strokeWidth={2.5}/>
        <text x={gutter} y={78} fontSize={54} fontWeight={740} fill={ink}>Настройки защиты OpenSearch</text>
        <rect x={gutter} y={101} width={width - 2 * gutter} height={49} fill={codeTheme.gutter}/>
        <g fill={quiet} fontSize={29} fontWeight={650}>
          <text x={gutter + 20} y={135}>Параметр кластера</text>
          <text x={1050} y={135}>Что ограничивает</text>
        </g>
        <g transform={`translate(${gutter} ${listY + cursor * rowHeight})`} opacity={focus}>
          <rect width={width - 2 * gutter} height={rowHeight} fill={blue} fillOpacity={0.10}/>
          <rect width={6} height={rowHeight} fill={blue}/>
        </g>
        {settings.map(({name, meaning}, index) => (
          <g key={name} transform={`translate(0 ${listY + index * rowHeight})`}>
            <text x={gutter + 20} y={55} fontFamily={codeTheme.fontMono} fontSize={39} fill={ink}>{name}</text>
            <text x={1050} y={55} fontSize={35} fill={ink}>{meaning}</text>
            <path d={`M${gutter} ${rowHeight} H${width - gutter}`} stroke={codeTheme.divider} strokeWidth={2}/>
          </g>
        ))}
      </g>
    </SceneStage>
  </AbsoluteFill>;
};

export default Composition;
