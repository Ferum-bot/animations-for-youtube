import React from 'react';
import {arrive, codeTheme, mix} from '@channel/motion-v2';
import {amber, blue, green, ink, quiet} from '../../shared/engine/Drawing';

const mono = codeTheme.fontMono;

export function PhraseFields({t}: {t: number}) {
  const compared = arrive(t, 53650);
  const example = t >= 60250;
  const stemmed = t >= 63450;
  const generalMatch = arrive(t, 65300);
  const exactMatch = arrive(t, 67300);
  return <g>
    <text x={60} y={191} fontSize={33} fill={quiet}>{example ? 'Запрос в кавычках' : 'Исходное слово'}</text>
    <text x={60} y={268} fontFamily={mono} fontSize={55} fontWeight={650} fill={ink}>
      {example ? '"running shoes"' : 'checkers'}
    </text>
    <g opacity={example ? 1 : 0}>
      <text x={918} y={191} fontSize={33} fill={quiet}>Текст документа</text>
      <text x={918} y={268} fontFamily={mono} fontSize={52} fill={ink}>run shoe store</text>
    </g>
    <path d="M60 315 H1762" stroke={codeTheme.divider} strokeWidth={2}/>
    {[{name:'Обычный поиск', field:'post_text', y:397}, {name:'Точная фраза', field:'post_exact', y:566}].map(({name,field,y}, index) => {
      const exact = index === 1;
      const analyzed = exact || !stemmed ? 'running shoes' : 'run shoe';
      const value = example ? analyzed : exact || t < 50640 ? 'checkers' : 'checker';
      const match = exact ? exactMatch : generalMatch;
      return <g key={field} opacity={exact ? compared : 1}>
        <text x={60} y={y} fontSize={37} fontWeight={670} fill={ink}>{name}</text>
        <text x={60} y={y+54} fontSize={31} fontFamily={mono} fill={quiet}>{field}</text>
        <text x={565} y={y+24} fontFamily={mono} fontSize={47} fill={exact ? ink : blue}>{value}</text>
        <g opacity={match}>
          <path d={`M1090 ${y+7} H1185 l-13 -10 M1185 ${y+7} l-13 10`}
            fill="none" stroke={exact ? quiet : green} strokeWidth={4}/>
          <text x={1220} y={y+22} fontSize={38} fontWeight={660} fill={exact ? quiet : green}>
            {exact ? 'Нет совпадения' : 'Совпадение'}
          </text>
        </g>
      </g>;
    })}
    <path d="M60 488 H1762" stroke={codeTheme.divider} strokeWidth={2} opacity={compared}/>
  </g>;
}

const quote = ['to', 'be', 'or', 'not', 'to', 'be'] as const;

export function StopWords({t}: {t: number}) {
  const eraseThe = arrive(t, 74550, 520);
  const second = arrive(t, 76250, 300);
  const vanish = arrive(t, 78340, 340);
  return <g>
    <text x={60} y={192} fontSize={34} fill={quiet}>Что теряется при удалении стоп-слов</text>
    <text x={60} y={297} fontSize={57} fontFamily={mono} fill={ink}>“The Who”</text>
    <g opacity={arrive(t, 73100)}>
      <text x={650} y={296} fontSize={56} fill={quiet}>→</text>
      <text x={827} y={296} fontSize={57} fontFamily={mono} fill={amber} opacity={1-eraseThe}>the</text>
      <text x={mix(973,827,eraseThe)} y={296} fontSize={57} fontFamily={mono} fill={blue}>who</text>
    </g>
    <path d="M60 370 H1762" stroke={codeTheme.divider} strokeWidth={2}/>
    <g opacity={second}>
      <text x={60} y={455} fontSize={42} fontFamily={mono} fill={ink}>“to be or not to be”</text>
      <g transform="translate(60 543)">
        {quote.map((word, i) => <g key={i} opacity={1-arrive(t, 77550+i*115, 380)}>
          <rect x={i*146} y={-45} width={124} height={59} rx={4} fill={amber} fillOpacity={0.14}/>
          <text x={i*146+62} textAnchor="middle" fontSize={40} fontFamily={mono} fill={ink}>{word}</text>
        </g>)}
        <text y={2} fontSize={45} fill={quiet} opacity={vanish}>0 токенов</text>
      </g>
    </g>
    <text x={60} y={644} fontSize={37} fontWeight={670} fill={blue} opacity={vanish}>Для точных фраз сохраняем стоп-слова</text>
  </g>;
}
