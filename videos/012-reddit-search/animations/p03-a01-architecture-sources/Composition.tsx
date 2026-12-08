import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {PresenterPreview, progress, SceneStage, SourceImage, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {SourceWindow, sourceHeight, sourceWidth} from '../../shared/SourceWindow';

const media = {
  photoSrc: 'generated/012-reddit-search/architecture-sources.jpg',
  audioSrc: 'generated/012-reddit-search/architecture-sources.wav',
};
const fade = Easing.inOut(Easing.sin);
const sources = [
  {label: 'GitHub  /  reddit-archive/reddit', image: 'reddit-archive'},
  {label: 'InfoQ  /  QCon San Francisco  /  Neil Williams', image: 'qcon-reddit'},
] as const;

// https://github.com/reddit-archive/reddit
// https://www.infoq.com/presentations/reddit-architecture-evolution/
const Composition: React.FC<PreviewProps> = (props) => {
  const {timeMs, endMs} = useSceneTime();
  const opacity = progress(timeMs, 0, 360, fade) * (1 - progress(timeMs, endMs - 430, endMs, fade));
  const talk = progress(timeMs, 2180, 2500, fade);
  return <AbsoluteFill>
    <PresenterPreview {...props} media={media} />
    <SceneStage label="Источники архитектуры Reddit" opacity={opacity}>
      {sources.map(({label, image}, index) => <g key={image} opacity={index === 0 ? 1 : talk}>
        <SourceWindow label={label}>
          <SourceImage src={`assets/012-reddit-search/reports/${image}.webp`}
            x={0} y={0} width={sourceWidth} height={sourceHeight} />
        </SourceWindow>
      </g>)}
    </SceneStage>
  </AbsoluteFill>;
};
export default Composition;
