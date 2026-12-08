import React from 'react';
import type {PreviewProps} from '@channel/motion-v2';
import {EngineChapter} from '../../shared/engine/EngineChapter';

const Composition: React.FC<PreviewProps> = (props) => <EngineChapter {...props} chapter="cluster"/>;

export default Composition;
