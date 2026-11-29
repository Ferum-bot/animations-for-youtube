import React from 'react';
import {OffthreadVideo,staticFile} from 'remotion';

// Top 85% of the 1080 × 960 source portrait, in the 1080 × 1920 layout.
export const cameraHeight = 816;

export function PresenterBand({slug,opacity=1}:{slug:string;opacity?:number}) {
  return <OffthreadVideo src={staticFile(`generated/011-websocket/${slug}/presenter-portrait.mp4`)}
    style={{position:'absolute',top:0,left:0,width:'100%',height:cameraHeight,
      objectFit:'cover',objectPosition:'center top',opacity}}/>;
}
