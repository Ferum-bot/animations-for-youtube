import React from 'react';
import {CodeEditor, easing, progress, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {contractAt, type Field} from './contract';

// Relative to 00:15:04:00 in draft 1227. Let the whole listing settle before the four examples.
const cues: Record<Field, readonly (readonly [number, number])[]> = {
  url: [[10550, 17300]],
  external: [[17000, 24500]],
  id: [[24600, 30800]],
  newProduct: [[31100, 36500]],
  history: [[26800, 29200]],
  subscribe: [[28900, 30800]],
  points: [[36600, 44800], [47400, 50700]],
  checked: [[44700, 50900]],
  observations: [[55800, 60300], [69700, 72500]],
  source: [[69000, 72500]],
  accepted: [[57700, 73100]],
  processing: [[61500, 68700]],
};

const Composition: React.FC<PreviewProps> = (props) => {
  const {timeMs} = useSceneTime();
  const fade = (at: number) => progress(timeMs, at, at + 320, easing.transform);
  const strength = (field: Field) => Math.max(...cues[field].map(
    ([start, end]) => fade(start) * (1 - fade(end)),
  ));

  return <Insert {...props} mediaName="tracker-api" label="API трекера цен">
    <g transform="translate(-272 0)">
      <CodeEditor layout="standard" scale={1.22} language="properties"
        lines={contractAt(timeMs)} fieldStrength={strength} />
    </g>
  </Insert>;
};

export default Composition;
