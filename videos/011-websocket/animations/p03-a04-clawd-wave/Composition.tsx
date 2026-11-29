import React from 'react';
import {useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Clawd} from '../../shared/clawd/Clawd';
import {ClawdStage} from '../../shared/clawd/ClawdStage';
import {clawdPose} from './pose';

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs} = useSceneTime();
  return <ClawdStage {...props} audio="clawd-wave"><Clawd pose={clawdPose(timeMs)}/></ClawdStage>;
};

export default Composition;
