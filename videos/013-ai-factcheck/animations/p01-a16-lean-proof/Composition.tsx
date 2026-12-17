import React from 'react';
import {AbsoluteFill} from 'remotion';
import {easing, PresenterPreview, progress, SceneStage, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Footnote} from './Footnote';
import {LeanCode} from './LeanCode';
import {Understanding} from './Understanding';

const preview = {
  photoSrc: 'generated/013-ai-factcheck/presenter.png',
  audioSrc: 'generated/013-ai-factcheck/lean-proof.wav',
};

// CapCut 1215, 06:47:00–07:36:00. The GitHub transition starts at 07:03:00.
const Composition: React.FC<PreviewProps> = (props) => {
  const {timeMs, endMs} = useSceneTime();
  const enter = progress(timeMs, 0, 390, easing.transform);
  const github = progress(timeMs, 16000, 16320, easing.transform);
  const note = progress(timeMs, 31540, 31920, easing.transform);
  const exit = progress(timeMs, endMs - 470, endMs, easing.transform);

  return <AbsoluteFill>
    <PresenterPreview {...props} media={preview} />
    <SceneStage label="Доказательство в Lean от сноски до проверки кода" opacity={enter * (1 - exit)}>
      {github < 1 && <Footnote timeMs={timeMs} />}
      {timeMs >= 15600 && note < 1 && <g opacity={github}>
        <LeanCode timeMs={timeMs} />
      </g>}
      {timeMs >= 31100 && <g opacity={note}>
        <Understanding timeMs={timeMs} />
      </g>}
    </SceneStage>
  </AbsoluteFill>;
};

export default Composition;
