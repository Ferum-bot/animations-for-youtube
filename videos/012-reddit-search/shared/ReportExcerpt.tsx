import React, {useId} from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {arrive, easing, getV2Theme, mix, progress,
  PresenterPreview, SceneStage, SourceImage, useSceneTime, type PreviewProps, type SourceRect} from '@channel/motion-v2';
import {SourceWindow, sourceWidth} from './SourceWindow';

type Report = {
  readonly label: string;
  readonly assetName: string;
  readonly width: number;
  readonly height: number;
  readonly darkPage?: boolean;
  readonly scrollFrom: number;
  readonly scrollTo: number;
  readonly passage: SourceRect;
};

// Coordinates are relative to the source image at its declared width and height.
// Q3 shareholder letter, p. 3: https://s203.q4cdn.com/380862485/files/doc_financials/2026/q3/v2/Q3-26-Shareholder-Letter.pdf
// 2024 Form 10-K, printed p. 8: https://s203.q4cdn.com/380862485/files/doc_financials/2024/q4/v2/Reddit-Inc-10-K-2024-as-filed.pdf
export const reports = {
  quarterly: {
    label: 'Reddit, Inc.   /   Q3 2026 Letter to Shareholders',
    assetName: 'quarterly', width: 716, height: 838, scrollFrom: 15, scrollTo: 112,
    passage: {x: 59, y: 333, width: 418, height: 24},
  },
  annual: {
    label: 'Reddit, Inc.   /   2024 Annual Report   /   Form 10-K',
    assetName: 'annual', width: 528, height: 631, scrollFrom: 0, scrollTo: 173,
    passage: {x: 42, y: 334.5, width: 348.5, height: 12},
  },
  // https://www.postgresql.org/docs/19/textsearch-controls.html#TEXTSEARCH-RANKING
  ranking: {
    label: 'PostgreSQL  /  12.3.3. Ranking Search Results', assetName: 'rank-docs',
    width: 737, height: 850, scrollFrom: 84, scrollTo: 278, darkPage: true,
    passage: {x: 11, y: 507, width: 715, height: 73},
  },
} as const satisfies Record<string, Report>;

const fade = Easing.inOut(Easing.sin);
const highlightColor = getV2Theme('signal').primary;

export const ReportExcerpt: React.FC<PreviewProps & {readonly report: Report}> = ({report, ...preview}) => {
  const {timeMs, endMs} = useSceneTime();
  const id = useId();
  const appear = progress(timeMs, 0, 600, fade);
  const disappear = progress(timeMs, endMs - 700, endMs, fade);
  const scroll = progress(timeMs, 600, 2100, easing.transform);
  const focus = arrive(timeMs, 1840, 620);
  const scale = sourceWidth / report.width;
  const scrollY = mix(report.scrollFrom, report.scrollTo, scroll);
  const mark = report.passage;
  const previewBase = `generated/012-reddit-search/${report.assetName}`;
  const page = <SourceImage src={`assets/012-reddit-search/reports/${report.assetName}.webp`}
    x={0} y={0} width={report.width} height={report.height} />;

  return <AbsoluteFill>
    <PresenterPreview {...preview} media={{photoSrc: previewBase + '.jpg', audioSrc: previewBase + '.wav'}} />
    <SceneStage label={report.label} opacity={appear * (1 - disappear)}>
      <defs>
        <filter id={id + '-soft'} x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation={2.8 * focus / scale} />
        </filter>
        <clipPath id={id + '-sharp'}><rect {...mark} /></clipPath>
      </defs>
      <SourceWindow label={report.label}>
        <g transform={`scale(${scale}) translate(0 ${-scrollY})`}>
          <g filter={`url(#${id}-soft)`}>{page}</g>
          <g clipPath={`url(#${id}-sharp)`}>{page}</g>
          <rect {...mark} width={mark.width * focus} fill={highlightColor} opacity={0.45}
            style={{mixBlendMode: report.darkPage ? 'screen' : 'multiply'}} />
        </g>
      </SourceWindow>
    </SceneStage>
  </AbsoluteFill>;
};
