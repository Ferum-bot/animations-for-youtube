import React from 'react';
import {OffthreadVideo, Sequence, staticFile, useVideoConfig} from 'remotion';
import {excerpts} from '../../shared/demos';
import {Ink, Label, Steps} from '../../shared/vertical/Sketch';

export function Diagram({time}: {time:number}) {
  const {fps} = useVideoConfig();
  const frame = (ms:number) => Math.round(ms * fps / 1000);
  if (time >= 7350) return <Steps time={time} rows={[
    [7350,'Контекст','Помнит условия задачи?'],
    [10800,'Детали','Учитывает каждое ограничение?'],
    [12050,'Последовательность','Повторит решение без сюрпризов?'],
  ]}/>;
  return <>{excerpts.map(({file,title,credit,at,rate},i) =>
    <Sequence key={file} name={title} layout="none" from={frame(at)}
      durationInFrames={frame(excerpts[i+1]?.at ?? 7350)-frame(at)}>
      <foreignObject x={22} y={29} width={800} height={450}>
        <OffthreadVideo muted src={staticFile('assets/013-ai-factcheck/ai-demos/'+file+'.mp4')}
          playbackRate={rate} style={{width:800,height:450,objectFit:'cover'}}/>
      </foreignObject>
      <Label y={551} size={46}>{title}</Label>
      <Label y={610} size={35} color={Ink.blue}>{credit}</Label>
    </Sequence>)}</>;
}
