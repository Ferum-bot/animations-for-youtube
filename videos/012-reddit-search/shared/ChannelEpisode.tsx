import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {PresenterPreview, progress, SceneStage, SourceImage, useSceneTime, type PreviewProps} from '@channel/motion-v2';

// Screenshots from the Videos tab at youtube.com/@ma_popov.
const episodes = {
  cassandra: {title: 'Cassandra и ScyllaDB: как устроены и когда их выбирать', videoId: 'FqFJEeGVe74'},
  twitter: {title: '[06] System Design - Проектируем Twitter', videoId: 'jCbdJ75JTkw'},
} as const;

export const ChannelEpisode: React.FC<PreviewProps & {readonly episode: keyof typeof episodes}> =
  ({episode, ...preview}) => {
    const {timeMs, endMs} = useSceneTime();
    const fade = Easing.inOut(Easing.sin);
    const opacity = progress(timeMs, 0, 460, fade) * (1 - progress(timeMs, endMs - 540, endMs, fade));
    const {title, videoId} = episodes[episode];
    const previewBase = `generated/012-reddit-search/episode-${episode}`;

    return <AbsoluteFill>
      <PresenterPreview {...preview} media={{photoSrc: previewBase + '.jpg', audioSrc: previewBase + '.wav'}} />
      <SceneStage label={title} opacity={opacity}>
        <g transform="translate(154 270)">
          <rect width={1152} height={916} fill="white" />
          <SourceImage src={`assets/012-reddit-search/channel/${videoId}.webp`}
            x={26} y={25} width={1100} height={866} />
        </g>
      </SceneStage>
    </AbsoluteFill>;
  };
