import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {PresenterPreview, SceneStage, progress, useSceneTime, type PreviewProps} from '@channel/motion-v2';

type Props = PreviewProps & {
  readonly label: string;
  readonly mediaName: string;
};

// Still and voice are preview-only. The CapCut composition has no background or audio.
export const Insert: React.FC<React.PropsWithChildren<Props>> = ({
  children, label, mediaName, ...preview
}) => {
  const {timeMs, endMs} = useSceneTime();
  const base = 'generated/014-price-tracker/' + mediaName;
  const fade = Easing.inOut(Easing.sin);
  const opacity = progress(timeMs, 0, 600, fade) * (1 - progress(timeMs, endMs - 700, endMs, fade));

  return <AbsoluteFill>
    <PresenterPreview {...preview} media={{photoSrc: base + '.jpg', audioSrc: base + '.wav'}} />
    <SceneStage label={label} opacity={opacity}>{children}</SceneStage>
  </AbsoluteFill>;
};
