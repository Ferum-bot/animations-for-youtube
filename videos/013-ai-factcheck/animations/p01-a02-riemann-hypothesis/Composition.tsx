import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  easing, mix, presenterSafeLayout, PresenterPreview, productionCanvas, progress,
  SceneStage, useSceneTime, type PreviewProps,
} from '@channel/motion-v2';
import {Archive} from './Archive';
import {Hypothesis} from './Hypothesis';
import {height, width} from './source';

const preview = {
  photoSrc: 'generated/013-ai-factcheck/presenter.png',
  audioSrc: 'generated/013-ai-factcheck/riemann.wav',
};

const Composition: React.FC<PreviewProps> = (props) => {
  const {timeMs, endMs} = useSceneTime();
  const enter = progress(timeMs, 0, 360);
  const leave = progress(timeMs, endMs - 430, endMs, easing.leave);
  const turn = progress(timeMs, 8230, 9120, easing.transform);
  const top = (productionCanvas.height - height) / 2;

  return <AbsoluteFill>
    <PresenterPreview {...props} media={preview} />
    <SceneStage label="Рукопись Римана и формулировка гипотезы Институтом Клэя"
      opacity={enter * (1 - leave)}>
      <svg x={presenterSafeLayout.left} y={top + 32 * (1 - enter) + 22 * leave}
        width={width} height={height} overflow="hidden">
        <g transform={`translate(0 ${mix(0, -height, turn)})`}>
          <Archive timeMs={timeMs} />
          <g transform={`translate(0 ${height})`}>
            <Hypothesis timeMs={timeMs} />
          </g>
        </g>
      </svg>
    </SceneStage>
  </AbsoluteFill>;
};

export default Composition;
