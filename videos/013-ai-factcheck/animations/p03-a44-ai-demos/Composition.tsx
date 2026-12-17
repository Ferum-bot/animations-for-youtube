import React from 'react';
import {OffthreadVideo, Sequence, staticFile, useVideoConfig} from 'remotion';
import {presenterSafeLayout} from '@channel/motion-v2';
import {articleSequence} from '../../shared/ArticleSequence';
import {Margin} from '../../shared/Editorial';

// Short silent extracts. Times below are local to 19:45:19 in CapCut.
// Cut on the action, keeping the picture and source line in the same position.
const excerpts = [
  // https://github.com/BubbleBrainBB/awesome-fable-5.2/tree/main/deep-dive (68.11 s)
  {at: 0, file: 'deep-dive', title: 'Deep Dive', credit: 'BubbleBrainBB', rate: 1},
  // https://youart.ai/features/glass-fruit-cutting (Ruby glass strawberry, 1.94 s)
  {at: 3167, file: 'strawberry', title: 'Glass Fruit', credit: 'YouArt · Veo 3.1', rate: 1},
  // https://ai.satyajit.si/articles/the-last-boring-slide (deck-chart, opening)
  // https://x.com/fluxxrider/status/2125622238481371372
  {at: 5233, file: 'slide', title: 'The Last Boring Slide', credit: '@fluxxrider', rate: 1.65},
] as const;

const width = presenterSafeLayout.panelWidth;
const pictureHeight = 608;

const Examples: React.FC = () => {
  const {fps, durationInFrames} = useVideoConfig();
  const frame = (ms: number) => Math.round(ms * fps / 1000);
  const shots = excerpts.map((item, index) => {
    const from = frame(item.at);
    const next = excerpts[index + 1];
    return {...item, from, length: (next ? frame(next.at) : durationInFrames) - from};
  });
  return <Margin height={728}>
    <foreignObject width={width} height={pictureHeight}>
      <div style={{position: 'relative', width, height: pictureHeight, overflow: 'hidden'}}>
        {shots.map(({file, title, rate, from, length}) =>
          <Sequence key={file} name={title} from={from} durationInFrames={length}
            premountFor={frame(500)}>
            <OffthreadVideo muted src={staticFile('assets/013-ai-factcheck/ai-demos/' + file + '.mp4')}
              playbackRate={rate} style={{width, height: pictureHeight, objectFit: 'cover'}} />
          </Sequence>)}
      </div>
    </foreignObject>
    {shots.map(({file, title, credit, from, length}) =>
      <Sequence key={file} from={from} durationInFrames={length} layout="none" showInTimeline={false}>
        <text x={44} y={685} fontSize={47} fontWeight={650}>{title}</text>
        <text x={width - 44} y={685} fontSize={39} textAnchor="end" opacity={0.78}>{credit}</text>
      </Sequence>)}
  </Margin>;
};

export default articleSequence('Демонстрации ИИ — видео, 3D и презентации', 'ai-demos', [
  {from: 0, until: 7200, scene: Examples, fadeOut: 300},
], 'finale-host');
