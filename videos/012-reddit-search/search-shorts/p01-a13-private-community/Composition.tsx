import React from 'react';
import type {Platform} from '@channel/motion-v2';
import {SearchShort} from '../../shared/vertical/SearchShort';
import {Diagram} from './Diagram';
import cuts from './cuts.json';
import story from './story.json';

export function Episode({platform}: {platform: Platform}) {
  return <SearchShort platform={platform} slug="private-community" story={story} cuts={cuts} Diagram={Diagram}/>;
}

export default function Composition() {
  return <Episode platform="shorts"/>;
}
