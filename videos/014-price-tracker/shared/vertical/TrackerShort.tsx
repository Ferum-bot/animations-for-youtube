import React from 'react';
import {PresenterShort, type BoardProps, type Platform, type VerticalStory} from '@channel/motion-v2';
import {Text, type Moment} from './Drawing';

type Props = {
  readonly slug: string;
  readonly platform: Platform;
  readonly story: VerticalStory & {readonly heading: readonly string[]};
  readonly cuts: readonly {readonly lengthMs: number}[];
  readonly Diagram: React.ComponentType<Moment>;
};

export function TrackerShort({platform, slug, story, cuts, Diagram}: Props) {
  const youtube = platform === 'shorts';
  const cameraHeight = youtube ? 722 : 702;
  const boardTop = cameraHeight + 68;
  const layout = {labelTop: cameraHeight + 10, captionTop: youtube ? 1600 : 1550};
  function Board({time, left, width}: BoardProps) {
    const size = Math.min(width, ((layout.captionTop - boardTop - 18) * 845) / 810);
    return (
      <svg
        style={{position: 'absolute', top: boardTop, left}}
        width={size}
        height={(size * 810) / 845}
        viewBox="0 0 845 810"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-label={story.heading.join(' ')}
      >
        {story.heading.map((line, i) => (
          <Text key={line} x={23} align="start" y={54 + i * 57} size={49}>
            {line}
          </Text>
        ))}
        <g transform="translate(0 137)">
          <Diagram time={time} />
        </g>
      </svg>
    );
  }
  // Full episode cover: https://www.youtube.com/watch?v=hFzDp2jCEGo
  return (
    <PresenterShort
      {...{platform, cuts, story, Board, layout}}
      camera={{width: 1080, top: 0, aspectRatio: 1080 / cameraHeight, position: '50% 35%'}}
      presenter={`generated/014-price-tracker/${slug}/presenter.mp4`}
      cover={{image: 'assets/014-price-tracker/vertical/cover.jpg', title: 'Трекер цен для маркетплейсов'}}
    />
  );
}
