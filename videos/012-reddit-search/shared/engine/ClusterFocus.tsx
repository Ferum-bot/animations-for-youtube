import React, {createContext, useContext, useId} from 'react';
import {presence} from '@channel/motion-v2';

type TargetName = 'cluster' | 'map' | 'index' | 'shards' | 'segments' | 'disk'
  | 'manager-1' | 'manager-2' | 'manager-3' | 'node-1' | 'node-6'
  | 'zone-0' | 'zone-2' | 'P5' | 'R5';
type Cue = readonly [from: number, until: number, ...targets: TargetName[]];

// Times are relative to each shot and follow the edited narration.
export const hierarchyFocus: readonly Cue[] = [
  [8000,16000,'cluster'], [16350,21000,'map'], [21750,28600,'node-6'],
  [29250,38200,'index'], [38900,49800,'shards'],
  [51100,53600,'P5'], [53600,55100,'R5'], [55100,58600,'P5','R5'],
  [59700,72000,'segments'], [72800,80800,'index'],
  [88300,92400,'index'], [92400,94000,'shards'], [94000,96600,'P5','R5'],
  [97300,101500,'cluster'],
];
export const rolesFocus: readonly Cue[] = [
  [4020,18500,'manager-1'], [18800,21600,'manager-1','manager-2','manager-3'],
  [21600,26900,'manager-1'], [27600,50500,'node-6'],
  [51000,53900,'node-6'], [53900,57000,'node-1'],
];
export const placementFocus: readonly Cue[] = [
  [1100,3000,'P5','R5'], [3080,7500,'manager-1'],
  [8580,11200,'P5'], [11200,14400,'R5'], [14600,18800,'zone-0','zone-2'],
  [19400,22200,'node-6'], [22860,23880,'manager-1'], [23880,34000,'disk'],
];

const FocusContext = createContext<{prefix:string; targets:readonly TargetName[]; strength:number} | null>(null);

export function FocusTarget({name, children}: React.PropsWithChildren<{name:string}>) {
  const focus=useContext(FocusContext);
  if (!focus) return <>{children}</>;
  const selected=focus.targets.some(target=>target===name);
  return <g opacity={selected?1-focus.strength:1}>
    <g id={focus.prefix+name}>{children}</g>
  </g>;
}

export function ClusterFocus({t,cues,children}: React.PropsWithChildren<{t:number; cues:readonly Cue[]}>) {
  const prefix=useId();
  const cue=cues.find(([from,until])=>t>=from && t<until);
  const [from,until,...targets]=cue ?? [0,1];
  const strength=cue?presence(t,from,until,260):0;
  // Long shallow breath. The context and all labels outside the target stay still.
  const wave=(1-Math.cos(2*Math.PI*(t-from)/2900))/2;
  const lift=strength*(0.5+0.5*wave);
  return <FocusContext.Provider value={{prefix,targets,strength}}>
    <g opacity={1-0.44*strength}>{children}</g>
    {targets.map(name=>{
      const broad=name==='cluster';
      const scale=1+(broad?0.010:0.048)*lift;
      return <g key={name} opacity={strength} style={{
        transformBox:'fill-box',transformOrigin:'center',
        transform:`translateY(${-2.8*lift}px) scale(${scale})`,
        filter:`drop-shadow(0px ${2+3*lift}px ${1+2*lift}px rgba(24,36,58,0.28))`,
      }}><use href={'#'+prefix+name}/></g>;
    })}
  </FocusContext.Provider>;
}
