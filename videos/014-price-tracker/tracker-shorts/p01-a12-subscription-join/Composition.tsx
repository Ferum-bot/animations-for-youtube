import React from 'react';
import type {Platform} from '@channel/motion-v2';
import {TrackerShort} from '../../shared/vertical/TrackerShort';
import {Diagram} from './Diagram';
import cuts from './cuts.json';
import story from './story.json';

export function Episode({platform}: {platform: Platform}) {
  return (
    <TrackerShort platform={platform} slug="subscription-join" story={story} cuts={cuts} Diagram={Diagram} />
  );
}

export default function Composition() {
  return <Episode platform="shorts" />;
}
