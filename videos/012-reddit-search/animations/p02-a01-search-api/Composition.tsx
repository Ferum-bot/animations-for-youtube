import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  CodeEditor, PresenterPreview, SceneStage, easing, progress, useSceneTime,
  type CodeLine, type PreviewProps,
} from '@channel/motion-v2';

const media = {
  photoSrc: 'generated/012-reddit-search/search-api.jpg',
  audioSrc: 'generated/012-reddit-search/search-api.wav',
};

// API contract from “Сущности и API”, p. 13. Times are relative to 00:10:21:00.
const contract = [
  {text: 'POST /posts                    → { id }', field: 'post'},
  {text: 'POST /posts/{id}/vote          { dir: 1 | 0 | -1 }', field: 'vote'},
  {text: '', field: null},
  {text: 'GET /search?q=rust+borrow+checker', field: 'search'},
  {text: '    &sort=relevance|new|top|hot|comments', field: 'filters'},
  {text: '    &t=hour|day|week|month|year|all', field: 'filters'},
  {text: '    &subreddit=golang', field: 'filters'},
  {text: '    &cursor=<непрозрачная строка>', field: 'cursor'},
  {text: '    &limit=25', field: 'filters'},
  {text: '', field: null},
  {text: '→ {', field: null},
  {text: '    results: [{ id, title, snippet, subreddit, author,', field: null},
  {text: '                score, num_comments, created_at }],', field: 'score'},
  {text: '    next_cursor: "c2Vlaw",', field: 'next'},
  {text: '    partial: false', field: null},
  {text: '  }', field: null},
] as const satisfies readonly CodeLine[];

type Field = Exclude<typeof contract[number]['field'], null>;

// Keep the returned token on screen when the next request reuses it.
const nextRequestMs = 26300;
const emphasis: Record<Field, readonly [number, number]> = {
  post: [3680, 5310],
  vote: [5310, 7500],
  search: [7500, 8880],
  filters: [8880, 21200],
  next: [23000, 34600],
  cursor: [nextRequestMs, 34600],
  score: [35400, 42400],
};

const Composition: React.FC<PreviewProps> = (props) => {
  const {timeMs, endMs} = useSceneTime();
  const fade = (start: number, duration: number) =>
    progress(timeMs, start, start + duration, easing.transform);
  const lines = contract.map(line =>
    line.field === 'cursor' && timeMs >= nextRequestMs
      ? {...line, text: '    &cursor=c2Vlaw'}
      : line);
  const strength = (field: Field) => {
    const [start, end] = emphasis[field];
    return fade(start, 320) * (1 - fade(end, 320));
  };

  return <AbsoluteFill>
    <PresenterPreview {...props} media={media} />
    <SceneStage label="Методы API и ответ поиска" opacity={fade(0, 600) * (1 - fade(endMs - 700, 700))}>
      <g transform="translate(-272 0)">
        <CodeEditor layout="standard" scale={1.22} language="properties"
          lines={lines} fieldStrength={strength} />
      </g>
    </SceneStage>
  </AbsoluteFill>;
};

export default Composition;
