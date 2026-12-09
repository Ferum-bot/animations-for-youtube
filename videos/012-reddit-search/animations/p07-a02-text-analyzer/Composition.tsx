import React from 'react';
import {AbsoluteFill} from 'remotion';
import {arrive, codeTheme, presence, PresenterPreview, SceneStage, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {ink, page} from '../../shared/engine/Drawing';
import {LanguageFields, TitleTokens} from './Analysis';
import {PhraseFields, StopWords} from './Phrases';

const media = {
  photoSrc: 'generated/012-reddit-search/text-analyzer.jpg',
  audioSrc: 'generated/012-reddit-search/text-analyzer.wav',
};

// Relative to CapCut 00:51:19:00, on the edited audio track.
const sections = [
  {at: 0, title: 'Как анализатор разбирает текст', Content: TitleTokens},
  {at: 20900, title: 'Поиск на нескольких языках', Content: LanguageFields},
  {at: 47200, title: 'Стемминг и точные фразы', Content: PhraseFields},
  {at: 70300, title: 'Стоп-слова в точных фразах', Content: StopWords},
] as const;

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs, endMs} = useSceneTime();
  const visible = presence(timeMs, 0, endMs, 360);
  return <AbsoluteFill>
    <PresenterPreview {...props} media={media}/>
    <SceneStage label="Разбор текста, языковые поля и поиск точных фраз" opacity={visible}>
      <g transform={`translate(368 ${420+8*(1-visible)})`}>
        <rect width={1824} height={710} rx={10} fill={page} stroke={codeTheme.line} strokeWidth={2.5}/>
        <path d="M60 115 H1762" stroke={codeTheme.divider} strokeWidth={2}/>
        {sections.map(({at,title,Content}, i) => {
          const until = sections[i+1]?.at ?? Infinity;
          if (timeMs < at || timeMs >= until) return null;
          const enter = i === 0 ? 1 : arrive(timeMs, at, 220);
          const leave = Number.isFinite(until) ? 1-arrive(timeMs, until-180, 180) : 1;
          return <g key={at} opacity={enter*leave}>
            <text x={60} y={81} fontSize={54} fontWeight={735} fill={ink}>{title}</text>
            <Content t={timeMs}/>
          </g>;
        })}
      </g>
    </SceneStage>
  </AbsoluteFill>;
};
export default Composition;
