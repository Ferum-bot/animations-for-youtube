import React from 'react';
import {SourceImage, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';

// Original channel screenshot used in Reddit Search. https://www.youtube.com/watch?v=FqFJEeGVe74
const Composition: React.FC<PreviewProps> = props => (
  <Insert {...props} mediaName="22-cassandra-episode" label="Cassandra и ScyllaDB — как устроены и когда их выбирать">
    <g transform="translate(154 270)">
      <rect width={1152} height={916} fill="white"/>
      <SourceImage src="assets/012-reddit-search/channel/FqFJEeGVe74.webp"
        x={26} y={25} width={1100} height={866}/>
    </g>
  </Insert>
);
export default Composition;
