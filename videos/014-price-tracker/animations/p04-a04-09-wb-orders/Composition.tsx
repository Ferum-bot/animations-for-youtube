import React from 'react';
import type {PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Research} from '../../shared/Research';

// The lead includes the sample boundary, unlike the shortened figures in the voiceover.
const Composition: React.FC<PreviewProps> = props => (
  <Insert {...props} mediaName="09-wb-orders" label="Карточки с заказами в топ-500 ниш Wildberries">
    <Research source="SelSup   /   Wildberries   /   22.05.2026"
      image="selsup-wb" width={826} height={1800}
      passage={[
        {x: 17, y: 681, width: 754, height: 24},
        {x: 17, y: 712, width: 664, height: 24},
      ]}
      passageY={695} summaryAt={4840} conclusion="2,09 млн из 198,3 млн ≈ 1,05%"
      detail="Доля карточек с заказами в 500 крупнейших нишах Wildberries"/>
  </Insert>
);
export default Composition;
