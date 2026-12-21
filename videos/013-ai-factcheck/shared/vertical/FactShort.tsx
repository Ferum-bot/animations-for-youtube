import React from 'react';
import {PresenterShort, type BoardProps, type Platform, type VerticalStory} from '@channel/motion-v2';
import {Ink, Label} from './Sketch';

type Props = {
  readonly slug: string;
  readonly platform: Platform;
  readonly story: VerticalStory & {readonly heading: readonly string[]};
  readonly cuts: readonly {readonly lengthMs: number; readonly source: string}[];
  readonly Diagram: React.ComponentType<{readonly time: number}>;
  readonly portrait?: boolean;
};

export function FactShort({slug, platform, story, cuts, Diagram, portrait}: Props) {
  const cameraHeight = platform === 'shorts' ? 722 : 702;
  // The last camera take has extra headroom. Keep the lower edge fixed on the shoulders.
  const cropTop = cuts[0]?.source === 'IMG_0592.MOV' ? 54 : 30;
  const boardTop = portrait ? 569 : cameraHeight + 68;
  const layout = portrait ? undefined : {
    labelTop: cameraHeight + 10,
    captionTop: platform === 'shorts' ? 1600 : 1550,
  };
  function Board({time, left, width}: BoardProps) {
    const boardWidth = layout ? Math.min(width, (layout.captionTop-boardTop-18)*845/810) : width;
    return <svg style={{position:'absolute', top:boardTop, left}} width={boardWidth} height={boardWidth*810/845}
      viewBox="0 0 845 810" strokeLinejoin="round" strokeLinecap="round" aria-label={story.heading.join(' ')}>
      {story.heading.map((line,i) => <Label key={line} y={54+i*57} size={49}>{line}</Label>)}
      <g transform="translate(0 137)" fill={Ink.text}>
        <Diagram time={time}/>
      </g>
    </svg>;
  }
  return <PresenterShort {...{platform, cuts, story, Board, layout}}
    camera={portrait ? {width:323, top:40, aspectRatio:0.74, position:'100% 50%'}
      : {width:1080, top:-cropTop, aspectRatio:1080/(cameraHeight+cropTop), position:'50% 50%'}}
    presenter={`generated/013-ai-factcheck/${slug}/presenter.mp4`}
    cover={{image:'assets/013-ai-factcheck/vertical/cover.jpg', series:null, title:'Хватит верить в ЧУШЬ про ИИ'}}/>;
}
