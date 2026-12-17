import React from 'react';
import {AbsoluteFill} from 'remotion';
import {easing, PresenterPreview, progress, SceneStage, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Report} from './Report';
import {Authorship, Profile} from './Authorship';
import {Note} from './Note';

const preview = {
  photoSrc: 'generated/013-ai-factcheck/presenter.png',
  audioSrc: 'generated/013-ai-factcheck/riemann-method.wav',
};

// CapCut 1215, 00:04:15:18. Keep the entire reaction (10) free of graphics.
const pause = {from: 19600, to: 23600};

const Composition: React.FC<PreviewProps> = (props) => {
  const {timeMs, endMs} = useSceneTime();
  const fade = (from: number, to: number) => progress(timeMs, from, to, easing.transform);
  const profile = fade(38100, 38700);
  const note = fade(51300, 51900);

  return <AbsoluteFill>
    <PresenterPreview {...props} media={preview} />
    <SceneStage label="Методика Anthropic и воспоминания Левента Альпёге">
      {timeMs < pause.from && <g opacity={fade(0, 420) * (1 - fade(19100, pause.from))}>
        <Report timeMs={timeMs} />
      </g>}
      {timeMs >= pause.to && timeMs < 38700 && <g opacity={fade(pause.to, 24100) * (1 - profile)}>
        <Authorship timeMs={timeMs} />
      </g>}
      {timeMs >= 37800 && timeMs < 51900 && <g opacity={profile}>
        <Profile timeMs={timeMs} />
      </g>}
      {timeMs >= 50800 && <g opacity={note * (1 - fade(endMs - 540, endMs))}>
        <Note timeMs={timeMs} />
      </g>}
    </SceneStage>
  </AbsoluteFill>;
};

export default Composition;
