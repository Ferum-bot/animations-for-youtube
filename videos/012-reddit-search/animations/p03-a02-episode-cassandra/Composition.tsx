import React from 'react';
import type {PreviewProps} from '@channel/motion-v2';
import {ChannelEpisode} from '../../shared/ChannelEpisode';

const Composition: React.FC<PreviewProps> = (props) => <ChannelEpisode {...props} episode="cassandra" />;

export default Composition;
