import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  easing, PresenterPreview, progress, SceneStage, useSceneTime, type PreviewProps,
} from '@channel/motion-v2';
import type {TimeProps} from './Editorial';

export type Shot = {
  readonly from: number;
  readonly until: number;
  readonly scene: React.FC<TimeProps>;
  readonly fadeOut?: number;
};

// Keep adjacent pages opaque below the incoming page. Use fadeOut to return to camera.
export const articleSequence = (label: string, slug: string, shots: readonly Shot[], photo = 'scaling-host') => {
  const media = {
    photoSrc: 'generated/013-ai-factcheck/' + photo + '.png',
    audioSrc: 'generated/013-ai-factcheck/' + slug + '.wav',
  };
  const Composition: React.FC<PreviewProps> = (props) => {
    const {timeMs} = useSceneTime();
    return <AbsoluteFill>
      <PresenterPreview {...props} media={media} />
      <SceneStage label={label}>
        {shots.map(({from, until, fadeOut, scene: Scene}) => {
          if (timeMs < from - 500 || timeMs >= until) return null;
          const enter = progress(timeMs, from, from + 360, easing.transform);
          const leave = fadeOut ? progress(timeMs, until - fadeOut, until, easing.transform) : 0;
          return <g key={from} opacity={enter * (1 - leave)}><Scene timeMs={timeMs} /></g>;
        })}
      </SceneStage>
    </AbsoluteFill>;
  };
  return Composition;
};
