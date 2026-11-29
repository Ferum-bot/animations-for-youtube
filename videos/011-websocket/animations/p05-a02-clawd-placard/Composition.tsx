import React from 'react';
import {mix, progress, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Clawd, type ClawdPose} from '../../shared/clawd/Clawd';
import {ClawdStage} from '../../shared/clawd/ClawdStage';
import {Ground} from './Ground';
import {Placard} from './Placard';

const smoothStep = (t: number) => t * t * (3 - 2 * t);
const home = -1.18;
const pole = -0.19;

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs} = useSceneTime();
  const phase = (from: number, to: number) => progress(timeMs, from, to, smoothStep);
  const enter = phase(0, 1340);
  const plant = phase(1430, 2050);
  const orbit = phase(2150, 6250);
  const pickup = phase(9790, 10400);
  const run = phase(10170, 12020);
  const travel = mix(-5.55, home, enter) - 5.45 * run;
  const angle = 2 * Math.PI * orbit;
  const arc = 1.25 * (1 - Math.cos(angle));
  const walking = Math.sin(Math.PI * enter) + Math.sin(Math.PI * orbit) + Math.sin(Math.PI * run);
  const stride = 2 * Math.PI * (2.4 * enter + 5.9 * orbit + 4.2 * run);
  const step = walking * (0.05 - 0.04 * Math.cos(2 * stride));
  // A hop across the far side of the stake; a second, pointing hop on «не ошибаться».
  const hop = (from: number, to: number) => {
    const t = progress(timeMs, from, to, v => v);
    return 4 * t * (1 - t);
  };
  const jump = 0.54 * hop(4040, 4740) + 0.34 * hop(6510, 7240);
  const pointing = phase(5980, 6410) * (1 - phase(9360, 9760));
  const carried = 1 - plant + pickup;
  const pose: ClawdPose = {
    x: 0, bounce: 0, roll: 0.04 * walking * Math.sin(stride),
    yaw: 0.39 * Math.sin(angle) + 0.15 * (1-enter) - 0.27 * run,
    lift: 0.58 * carried, wag: 0, walking, stride,
  };
  return <ClawdStage {...props} audio="clawd-placard">
    <group position={[0,-1.42,0]} rotation={[0.19,0,0]}>
      <Ground amount={phase(160, 1030) * (1 - phase(11010, 12010))}/>
      <group position={[travel + arc, 1.15 + step + jump, -1.04 * Math.sin(angle)]} scale={0.8}>
        <Clawd pose={pose} point={pointing}/>
      </group>
      <group position={[pole + travel - home, 0.47 * carried + step * carried, 0.09]}
        rotation={[0, 0, carried * (0.045 + 0.036 * walking * Math.sin(stride))]}>
        <Placard/>
      </group>
    </group>
  </ClawdStage>;
};

export default Composition;
