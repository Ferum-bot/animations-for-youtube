import React from 'react';
import {useSceneTime} from '@channel/motion-v2';
import {SheetTransition, shift} from './Sql';

type Page = {
  readonly at: number;
  readonly height: number;
  readonly exitHeight?: number;
  readonly content: React.ReactNode;
};

// Keep one sheet under the changing SQL and diagrams. Times are local to the insert.
export function Pages({pages}: {pages: readonly Page[]}) {
  const {timeMs: ms} = useSceneTime();
  return <>{pages.map(({at, height, exitHeight = height, content}, i) => {
    const next = pages[i + 1];
    if (ms < at || (next && ms >= next.at)) return null;
    const previous = pages[i - 1];
    const enter = previous ? shift(ms, at, 240) : 1;
    const leave = next ? shift(ms, next.at - 240, 240) : 0;
    return <React.Fragment key={at}>
      {previous && <SheetTransition ms={ms} at={at} from={previous.exitHeight ?? previous.height} to={height}/>}
      {next && <SheetTransition ms={ms} at={next.at} from={exitHeight} to={next.height}/>}
      <g opacity={enter * (1 - leave)}>{content}</g>
    </React.Fragment>;
  })}</>;
}
