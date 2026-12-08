import React from 'react';
import type {PreviewProps} from '@channel/motion-v2';
import {ReportExcerpt, reports} from '../../shared/ReportExcerpt';

const Composition: React.FC<PreviewProps> = (props) => <ReportExcerpt {...props} report={reports.quarterly} />;

export default Composition;
