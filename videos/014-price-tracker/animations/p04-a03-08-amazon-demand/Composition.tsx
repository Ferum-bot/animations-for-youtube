import React from 'react';
import type {PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Research} from '../../shared/Research';

// https://www.marketplacepulse.com/articles/the-number-of-products-on-amazon-is-infinite
const Composition: React.FC<PreviewProps> = props => (
  <Insert {...props} mediaName="08-amazon-demand" label="Концентрация продаж футболок на Amazon">
    <Research source="Marketplace Pulse   /   Amazon   /   17.07.2020"
      image="amazon-demand" width={840} height={1650}
      passage={[
        {x: 652, y: 775, width: 173, height: 26},
        {x: 14, y: 807, width: 752, height: 26},
      ]}
      summaryAt={5190} conclusion="0,01% от 50 млн ≈ 5 000"
      detail="Эти футболки продаются лучше всех остальных вместе."/>
  </Insert>
);
export default Composition;
