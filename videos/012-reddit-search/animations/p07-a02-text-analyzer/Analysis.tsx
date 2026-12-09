import React from 'react';
import {arrive, codeTheme, mix, presence} from '@channel/motion-v2';
import {blue, green, ink, page, quiet} from '../../shared/engine/Drawing';

const mono = codeTheme.fontMono;
const words = ['Why', 'the', 'Borrow', 'Checker', 'HATES', 'me'] as const;

export function TitleTokens({t}: {t: number}) {
  const split = arrive(t, 5900, 680);
  const lower = t >= 8950;
  const stem = t >= 12150;
  const query = arrive(t, 16750);
  let letters = 0;
  return <g>
    <text x={60} y={205} fontSize={34} fill={quiet}>Заголовок поста</text>
    {words.map((word, i) => {
      const indent = letters;
      letters += word.length + 1;
      const x = mix(62 + indent * 29, 68 + indent * 29 + i * 57, split);
      const changed = i === 4 && stem;
      const term = changed ? 'hate' : lower ? word.toLowerCase() : word;
      return <g key={word} transform={`translate(${x} 278)`}>
        <rect x={-10} y={-54} width={term.length * 29 + 20} height={73} rx={5}
          fill={changed ? green : blue} fillOpacity={split * 0.11}/>
        <text fontFamily={mono} fontSize={48} fill={changed ? green : ink}>{term}</text>
        {(i === 2 || i === 5) && <text x={word.length * 29} fontFamily={mono} fontSize={48}
          fill={ink} opacity={1-split}>{i === 2 ? '-' : '!'}</text>}
      </g>;
    })}
    <path d="M60 346 H1762" stroke={codeTheme.divider} strokeWidth={2}/>
    <g opacity={split}>
      <text x={60} y={423} fontSize={39} fill={ink}>
        {t < 8950 ? 'Токенизация' : t < 11500 ? 'Нижний регистр' : t < 14050 ? 'Приведение к основе' : 'Термы в индексе'}
      </text>
      <text x={60} y={513} fontSize={43} fill={blue} fontFamily={mono}>
        {t < 8950 ? 'Borrow-Checker → Borrow · Checker' : t < 11500 ? 'HATES → hates' : t < 14050 ? 'hates → hate' : 'why · the · borrow · checker · hate · me'}
      </text>
    </g>
    <text x={60} y={633} fontSize={37} opacity={query} fill={green}>
      Запрос «hates» → тот же анализатор → найден терм «hate»
    </text>
  </g>;
}

// Elastic: elastic.co/blog/multilingual-search-using-language-identification-in-elasticsearch
// fastText: fasttext.cc/docs/en/language-identification.html (lid.176).
export function LanguageFields({t}: {t: number}) {
  const route = arrive(t, 26550, 650);
  const search = presence(t, 33750, 36900, 300);
  const model = arrive(t, 37600);
  const replay = arrive(t, 42550, 700);
  const enPath = 'M902 329 H989 Q1004 329 1004 314 V260 Q1004 245 1019 245 H1114';
  const dePath = 'M902 329 H989 Q1004 329 1004 344 V397 Q1004 412 1019 412 H1114';
  return <g>
    <text x={62} y={196} fontSize={33} fill={quiet}>{search > 0.5 ? 'При поиске' : 'При записи'}</text>
    <text x={62} y={282} fontSize={43} fill={ink} fontWeight={650}>{search > 0.5 ? 'Search Service' : 'Индексатор'}</text>
    <text x={62} y={350} fontSize={31} fontFamily={mono} fill={quiet}>{search > 0.5 ? 'multi_match' : 'Why the Borrow-Checker…'}</text>
    <path d="M560 329 H631" stroke={blue} strokeWidth={4}/>
    <rect x={632} y={277} width={268} height={104} rx={5} fill={page} stroke={blue} strokeWidth={2.5}/>
    <text x={766} y={342} textAnchor="middle" fontSize={35} fontWeight={650} fill={blue}>
      {search > 0.5 ? 'Поиск' : model > 0.5 ? 'fastText · en' : 'Язык · en'}
    </text>
    {[{name:'title.en', y:245, path:enPath}, {name:'title.de', y:412, path:dePath}].map(({name,y,path}, i) => {
      const active = i === 0 ? route : search;
      return <g key={name}>
        <path d={path} fill="none" stroke={codeTheme.divider} strokeWidth={4}/>
        <path d={path} fill="none" stroke={blue} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1-active}/>
        <path d={path} fill="none" stroke={green} strokeWidth={5} pathLength={1} strokeDasharray={1}
          strokeDashoffset={1-replay} opacity={i === 0 ? replay : 0}/>
        <rect x={1115} y={y-47} width={473} height={94} rx={4} fill={codeTheme.gutter}/>
        <text x={1146} y={y+14} fontSize={43} fontFamily={mono} fill={ink}>{name}</text>
      </g>;
    })}
    <path d="M60 500 H1762" stroke={codeTheme.divider} strokeWidth={2}/>
    <g opacity={arrive(t, 23900)}>
      <text x={62} y={574} fontSize={34} fill={quiet}>{model > 0.5 ? 'fastText · Language identification' : 'Elastic · Multilingual search using language identification'}</text>
      <text x={62} y={641} fontSize={39} fill={ink}>{model > 0.5 ? 'Модель lid.176 распознаёт 176 языков' : 'Отдельное поле и свой анализатор для каждого языка'}</text>
    </g>
  </g>;
}
