import React from 'react';
import type {BoardProps, Platform, VerticalStory} from '@channel/motion-v2';
import {DiagramClock, Label} from './Sketch';
import {RedditPresenter} from './RedditPresenter';

type Story = Pick<VerticalStory, 'captions'> & {
  heading: readonly string[];
  beats: readonly number[];
};

export function SearchShort({platform, slug, cuts, story, Diagram}: {
  platform: Platform; slug: string; cuts: readonly {lengthMs: number}[];
  story: Story; Diagram: React.ComponentType;
}) {
  function Board({time, left, width}: BoardProps) {
    return <svg style={{position:'absolute',top:569,left}} width={width} height={width*810/845}
      viewBox="0 0 845 810" strokeLinejoin="round" strokeLinecap="round" aria-label={story.heading.join(' ')}>
      {story.heading.map((line,i)=><Label key={line} x={27} y={57+i*54} size={48} bold>{line}</Label>)}
      <DiagramClock.Provider value={{time, beats: story.beats}}>
        <g transform={`translate(0 ${story.heading.length === 1 ? 86 : 135})`}><Diagram/></g>
      </DiagramClock.Provider>
    </svg>;
  }
  return <RedditPresenter platform={platform} slug={slug} cuts={cuts} Board={Board}
    story={{label:'Поиск в Reddit',captions:story.captions}}/>;
}
