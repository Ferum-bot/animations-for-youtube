import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {CodeEditor, PresenterPreview, SceneStage, progress, useSceneTime, type PreviewProps} from '@channel/motion-v2';

// Query from the Reddit Search script. Each clause follows its spoken cue.
const query = [
  {text: 'SELECT id, title, ts_rank(search_vector, q) AS rank', field: 'select', startMs: 760},
  {text: "FROM posts, to_tsquery('english', 'rust') AS q", field: 'from', startMs: 4580},
  {text: 'WHERE search_vector @@ q', field: 'where', startMs: 5200},
  {text: 'ORDER BY rank DESC', field: 'order', startMs: 6940},
  {text: 'LIMIT 25;', field: 'limit', startMs: 8830},
] as const;
const media = {photoSrc: 'generated/012-reddit-search/rank-sql.jpg', audioSrc: 'generated/012-reddit-search/rank-sql.wav'};
const fade = Easing.inOut(Easing.sin);

const Composition: React.FC<PreviewProps> = (props) => {
  const {timeMs, endMs} = useSceneTime();
  const focus = (field: typeof query[number]['field']) => {
    const index = query.findIndex(line => line.field === field);
    const line = query[index];
    if (!line) return 0;
    const start = line.startMs;
    const next = query[index + 1]?.startMs ?? endMs;
    return progress(timeMs, start, start + 220, fade) * (1 - progress(timeMs, next, next + 220, fade));
  };
  return <AbsoluteFill>
    <PresenterPreview {...props} media={media} />
    <SceneStage label="SQL ранжирования по ts_rank" opacity={progress(timeMs, 0, 420, fade) * (1 - progress(timeMs, endMs - 420, endMs, fade))}>
      <g transform="translate(-272 0)">
        <CodeEditor layout="standard" scale={1.22} lines={query} fieldStrength={focus} />
      </g>
    </SceneStage>
  </AbsoluteFill>;
};
export default Composition;
