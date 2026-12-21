import React from 'react';
import type {Platform} from '@channel/motion-v2';
import {FactShort} from '../../shared/vertical/FactShort';
import {Diagram} from './Diagram';
import cuts from './cuts.json';
import story from './story.json';

export function Episode({platform}: {platform: Platform}) {
  return <FactShort platform={platform} slug="mathematician" story={story} cuts={cuts} Diagram={Diagram}/>;
}

export default function Composition() {
  return <Episode platform="shorts"/>;
}
