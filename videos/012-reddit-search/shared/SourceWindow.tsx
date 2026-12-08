import React from 'react';
import {codeTheme, productionCanvas} from '@channel/motion-v2';

const marginY = 40;
const header = 58;
export const sourceWidth = 1840;
export const sourceHeight = productionCanvas.height - 2 * marginY - header;

export const SourceWindow: React.FC<React.PropsWithChildren<{readonly label: string}>> = ({label, children}) =>
  <svg x={80} y={marginY} width={sourceWidth} height={header + sourceHeight} overflow="hidden">
    <rect width={sourceWidth} height={header + sourceHeight} fill="white" />
    <rect width={sourceWidth} height={header} fill={codeTheme.surface} />
    <text x={36} y={39} fill={codeTheme.text} fontSize={27} fontWeight={550}>{label}</text>
    <svg y={header} width={sourceWidth} height={sourceHeight} overflow="hidden">{children}</svg>
  </svg>;
