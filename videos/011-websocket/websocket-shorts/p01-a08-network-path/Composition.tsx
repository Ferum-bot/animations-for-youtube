import React from 'react';
import {VerticalStory} from '../../shared/vertical/VerticalStory';
import type {Platform} from '../../shared/vertical/EpisodeLink';
import edit from './edit.json';
import {beats} from './story';

export function Film({platform}: {platform: Platform}) {
  return <VerticalStory edit={edit} beats={beats} platform={platform}/>;
}

export default function Composition() { return <Film platform="shorts"/>; }
