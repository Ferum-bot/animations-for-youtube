import React from 'react';
import {codeTheme, easing, mix, progress} from '@channel/motion-v2';
import {blue, ink, quiet} from '../../shared/engine/Drawing';

const clauses=[
  {name:'must',at:11260,caption:'Поиск по словам',detail:'Совпадение обязательно и влияет на оценку.'},
  {name:'filter',at:16080,caption:'Фильтры выдачи',detail:'Видимость, возрастное ограничение и дата.'},
  {name:'should',at:20960,caption:'Прибавка за голоса',detail:'Совпадение повышает оценку.'},
  {name:'must_not',at:26780,caption:'Скрытые сабреддиты',detail:'Совпадение исключает пост из выдачи.'},
] as const;

// The request on PDF p. 50. Add the separate must_not example when it is narrated.
function listing(exclude:boolean) {
  return [
    '{','  "track_total_hits": false,','  "timeout": "300ms",','  "size": 25,',
    '  "query": {','    "bool": {','      "must": {','        "multi_match": {',
    '          "query": "rust borrow checker",','          "fields": ["title^3", "body"],',
    '          "minimum_should_match": "2<75%"','        }','      },',
    '      "filter": [','        {"term": {"visibility": "public"}},','        {"term": {"over_18": false}},',
    '        {"range": {"created_at": {"gte": "now-1y/d"}}}','      ],','      "should": [',
    '        {"rank_feature": {','          "field": "score_rf",','          "saturation": {"pivot": 50}',
    '        }}', exclude?'      ],':'      ]',
    ...(exclude?['      "must_not": [','        {"terms": {"subreddit_id": ["t5_hidden"]}}','      ]']:[]),
    '    }','  },','  "rescore": {','    "window_size": 200,','    "query": {','      "rescore_query": {',
    '        "match_phrase": {"title": {','          "query": "rust borrow checker", "slop": 2','        }}',
    '      },','      "rescore_query_weight": 2.0','    }','  }','}',
  ];
}

const original=listing(false), withExclusion=listing(true);
const sections=clauses.map(({name})=>withExclusion.findIndex(line=>line.trimStart().startsWith('"'+name+'":')));
const beats=[{at:0,top:0},{at:6640,top:3},...clauses.map((c,i)=>({at:c.at,top:(sections[i] ?? 0)-1}))];

export function Query({t}: {t:number}) {
  const idx=beats.reduce((index,b,i)=>t>=b.at?i:index,0);
  const target=beats[idx] ?? beats[0],prev=beats[Math.max(0,idx-1)] ?? target;
  if (!target || !prev) return null;
  const top=mix(prev.top,target.top,progress(t,target.at,target.at+590,easing.transform));
  const selected=clauses.reduce((index,c,i)=>t>=c.at?i:index,-1);
  const focus=clauses[selected];
  const lines=selected===3?withExclusion:original;
  const start=sections[selected] ?? -1, stop=sections[selected+1] ?? start+3;
  return <g>
    <svg x={24} y={115} width={1108} height={564} overflow="hidden">
      <g transform={`translate(0 ${12-37*top})`} fontFamily={codeTheme.fontMono}>
        {lines.map((line,i)=>{
          const on=!!focus && i>=start && i<stop;
          const tokens=line.split(/("(?:[^"\\]|\\.)*"|\b\d+\b)/g);
          return <g key={i} transform={`translate(0 ${i*37})`}>
            {on && <rect width={1105} height={37} fill={codeTheme.selection}/>}
            <text x={42} y={28} textAnchor="end" fill={codeTheme.lineNumber} fontSize={20}>{i+1}</text>
            <text x={70} y={28} fontSize={28} xmlSpace="preserve" style={{whiteSpace:'pre'}}>
              {tokens.map((token,j)=><tspan key={j} fill={token.startsWith('"')
                ? tokens[j+1]?.trimStart().startsWith(':')?codeTheme.keyword:codeTheme.string
                :ink}>{token}</tspan>)}
            </text>
          </g>;
        })}
      </g>
    </svg>
    <path d="M1160 130 V664" stroke={codeTheme.divider} strokeWidth={2}/>
    <g transform="translate(1210 176)">
      <text fontSize={32} fill={quiet}>Условия bool</text>
      {clauses.map((clause,i)=><g key={clause.name} transform={`translate(0 ${62+i*79})`}>
        <rect x={0} y={-37} width={544} height={60} rx={5} fill={codeTheme.selection} opacity={selected===i?1:0}/>
        <text x={16} y={7} fontSize={36} fontFamily={codeTheme.fontMono} fill={selected===i?blue:ink}
          fontWeight={selected===i?700:450}>{clause.name}</text>
      </g>)}
      {focus && <g opacity={progress(t,focus.at,focus.at+240)}>
        <text y={435} fill={ink} fontWeight={700} fontSize={34}>{focus.caption}</text>
        <text y={485} fill={quiet} fontSize={25}>{focus.detail}</text>
      </g>}
    </g>
  </g>;
}
