import React, {useId} from 'react';
import {AbsoluteFill} from 'remotion';
import {PresenterPreview, SceneStage, easing, mix, progress, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {amber, H, ink, page, quiet, W} from './Drawing';
import {chapters, shots, type Chapter, type Shot} from './story';

function Diagram({shot, time}: {shot:Shot; time:number}) {
  const Drawing=shot.view;
  return <Drawing t={Math.max(0,time-(shot.origin ?? shot.at))}/>;
}

// A component opens in place: mark its real outline, expand that outline, then
// settle on its contents. Running the same geometry backwards restores the parent.
function Dive({previous,current,time}: {previous:Shot; current:Shot; time:number}) {
  const elapsed = time - current.at;
  const [x,y,width,height] = current.lens;
  if (elapsed >= 1850 || previous.view === current.view || width === W) {
    return <Diagram shot={current} time={time}/>;
  }
  const inward = current.direction === 'in';
  const position = inward ? elapsed : 1850 - elapsed;
  const zoom = progress(position, 360, 1850, easing.transform);
  const mark = progress(position, 0, 330, easing.transform);
  const parent = inward ? previous : current;
  const child = inward ? current : previous;
  const childOpacity = progress(zoom, 0, 0.26, easing.transform);
  const contextOpacity = 1 - 0.5 * mark;
  const left = mix(x, 0, zoom), top = mix(y, 0, zoom);
  const w = mix(width, W, zoom), h = mix(height, H, zoom);

  return <g>
    <g opacity={contextOpacity}><Diagram shot={parent} time={time}/></g>
    <rect x={left} y={top} width={w} height={h} fill={page} opacity={childOpacity}/>
    <svg x={left} y={top} width={w} height={h} viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid meet" overflow="hidden" opacity={childOpacity}>
      <Diagram shot={child} time={time}/>
    </svg>
    <rect x={left} y={top} width={w} height={h} rx={6} fill="none"
      stroke={amber} strokeWidth={2.8} opacity={mark*(1-zoom)}/>
  </g>;
}

export function EngineChapter({chapter,...preview}: PreviewProps & {chapter:Chapter}) {
  const {timeMs}=useSceneTime(), clipId=useId();
  const part=chapters[chapter], time=part.start+timeMs;
  const upcoming=shots.findIndex(s=>s.at>time);
  const index=upcoming===-1?shots.length-1:Math.max(0,upcoming-1);
  const shot=shots[index], previous=shots[index-1] ?? shot;
  if(!shot || !previous) return null;
  const stem='generated/012-reddit-search/'+part.file;
  const intro=progress(time,chapters.server.start,chapters.server.start+480,easing.transform);
  const outro=1-progress(time,chapters.routing.end-600,chapters.routing.end-34,easing.transform);
  const previousHeading = 1-progress(time,shot.at,shot.at+220,easing.transform);
  const nextHeading = progress(time,shot.at+220,shot.at+600,easing.transform);
  const heading=(s:Shot,opacity:number)=> <g opacity={opacity}>
    <text x={102} y={109} fontSize={34} fontWeight={650} fill={quiet}>{s.trail}</text>
    <text x={96} y={235} fontSize={82} fontWeight={800} fill={ink}>{s.title}</text>
    <text x={102} y={325} fontSize={34} fontWeight={500} fill={quiet}>{s.detail}</text>
  </g>;

  return <AbsoluteFill>
    <PresenterPreview {...preview} media={{photoSrc:stem+'.jpg',audioSrc:stem+'.wav'}}/>
    <SceneStage label={shot.title} opacity={intro*outro}>
      {/* CapCut 1208: actual visible camera bounds at QHD, including its clipped right edge. */}
      <path d="M0 0H1942V408H2560V1440H0Z" fill={page}/>
      <path d="M79 75v42" stroke={amber} strokeWidth={8}/>
      {previous!==shot && previousHeading>0 && heading(previous,previousHeading)}
      {heading(shot,index===0?1:nextHeading)}
      <g transform="translate(85 437) scale(2.13)">
        <defs><clipPath id={clipId}><rect width={W} height={H}/></clipPath></defs>
        <g clipPath={`url(#${clipId})`}><Dive previous={previous} current={shot} time={time}/></g>
      </g>
    </SceneStage>
  </AbsoluteFill>;
}
