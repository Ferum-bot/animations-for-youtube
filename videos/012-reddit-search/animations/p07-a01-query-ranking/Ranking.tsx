import React from 'react';
import {codeTheme, progress} from '@channel/motion-v2';
import {amber, blue, ink, quiet} from '../../shared/engine/Drawing';

const mono=codeTheme.fontMono;
const show=(t:number,at:number)=>progress(t,at,at+380);
const ramp=(t:number,at:number,end:number)=>progress(t,at,end);

function Fraction({x,y,width,above,below}: {x:number;y:number;width:number;above:string;below:string}) {
  return <g transform={`translate(${x} ${y})`} fontSize={39} fontFamily={mono} fill={ink} textAnchor="middle">
    <text x={width/2} y={-17}>{above}</text>
    <path d={`M0 0 H${width}`} stroke={ink} strokeWidth={3}/>
    <text x={width/2} y={48}>{below}</text>
  </g>;
}

function FactorExamples({title,items}: {title:string;items:readonly (readonly [string,string,number])[]}) {
  return <g transform="translate(1135 297)">
    <text fill={quiet} fontSize={27}>{title}</text>
    {items.map(([label,value,fraction],i)=><g key={label} transform={`translate(0 ${72+i*78})`}>
      <text fontFamily={mono} fontSize={30} fill={ink}>{label}</text>
      <rect x={155} y={-20} width={280} height={16} rx={6} fill={codeTheme.gutter}/>
      <rect x={155} y={-20} width={Math.max(3,280*fraction)} height={16} rx={6} fill={blue}/>
      <text x={470} fontFamily={mono} fontSize={31} fill={ink}>{value}</text>
    </g>)}
  </g>;
}

export function BM25({t}: {t:number}) {
  const phase=t<43500?'terms':t<50720?'idf':t<57600?'tf':t<67780?'length':'text';
  return <g>
    <text x={54} y={184} fontSize={48} fontWeight={710} fill={ink}>BM25</text>
    <text x={259} y={184} fontSize={44} fill={quiet}>=</text>
    <text x={333} y={184} fontSize={44} fill={ink}>Σ</text>
    <text x={390} y={184} fontSize={40} fill={phase==='idf'?blue:ink}>редкость слова</text>
    <text x={713} y={184} fontSize={40} fill={quiet}>×</text>
    <text x={772} y={184} fontSize={40} fill={phase==='tf'||phase==='length'?blue:ink}>частота с поправкой на длину поля</text>
    <path d="M56 228 H1768" stroke={codeTheme.divider} strokeWidth={2}/>
    {phase==='terms' && <g>
      <text x={60} y={310} fontSize={31} fill={quiet}>Поисковые слова</text>
      {['rust','borrow','checker'].map((term,i)=><g key={term} transform={`translate(${60+i*560} 375)`}>
        <rect width={480} height={96} rx={6} fill={codeTheme.selection}/>
        <text x={240} y={63} textAnchor="middle" fontFamily={mono} fontSize={44} fill={blue}>{term}</text>
        {i<2 && <text x={510} y={60} fill={quiet} fontSize={38}>+</text>}
      </g>)}
      <text x={60} y={586} fontSize={36} fill={ink} opacity={show(t,37700)}>Складываем вклад каждого совпавшего слова.</text>
    </g>}
    {phase==='idf' && <g opacity={show(t,43500)}>
      <text x={60} y={314} fontSize={34} fontWeight={680} fill={blue}>Редкость · IDF</text>
      <text x={60} y={440} fontSize={47} fontFamily={mono} fill={ink}>ln(1 +</text>
      <Fraction x={256} y={419} width={366} above="N − n + 0,5" below="n + 0,5"/>
      <text x={653} y={440} fontSize={47} fontFamily={mono} fill={ink}>)</text>
      <text x={60} y={555} fontSize={31} fill={quiet}>N — документов с полем</text>
      <text x={60} y={610} fontSize={31} fill={quiet}>n — документов со словом</text>
      <FactorExamples title="Пример из 2,5 млрд документов" items={[['rust','7,1',1],['the','0,04',0.04/7.1]]}/>
    </g>}
    {(phase==='tf'||phase==='length') && <g opacity={show(t,50720)}>
      <text x={60} y={309} fontWeight={680} fontSize={34} fill={blue}>
        {phase==='tf'?'Частота с насыщением':'Поправка на длину поля'}
      </text>
      <Fraction x={67} y={419} width={915} above="tf" below="tf + k₁ · (1 − b + b · dl / avgdl)"/>
      <text x={60} y={548} fontSize={30} fill={quiet}>{phase==='tf'?'tf — число вхождений слова в поле':'dl — длина поля, avgdl — средняя длина'}</text>
      <g fontSize={32} fontFamily={mono} fill={blue}>
        <text x={60} y={627} opacity={show(t,60080)}>k₁ = 1,2</text><text x={390} y={627} opacity={show(t,63900)}>b = 0,75</text>
      </g>
      {phase==='tf'
        ?<FactorExamples title="Поле средней длины" items={[['tf = 1','0,45',0.45],['tf = 2','0,63',0.63],['tf = 10','0,89',0.89]]}/>
        :<FactorExamples title="Одно вхождение · длина поля" items={[['1 × ср.','0,45',0.45],['4 × ср.','0,20',0.20]]}/>}
    </g>}
    {phase==='text' && <g opacity={show(t,67780)}>
      <text x={60} y={346} fontSize={43} fill={ink}>Оценка текста уже посчитана.</text>
      <text x={60} y={422} fontSize={36} fill={quiet}>Голоса и возраст поста в BM25 не входят.</text>
      <text x={60} y={568} fontSize={39} fontFamily={mono} fill={blue} opacity={show(t,73060)}>bool.should → rank_feature</text>
    </g>}
  </g>;
}

// Equal horizontal distances here represent a tenfold increase in votes.
const graph={x:156,y:611,w:1450,h:264};
const xOf=(score:number)=>graph.x+Math.log10(score)/4*graph.w;
const yOf=(bonus:number)=>graph.y-bonus*graph.h;
const bonus=(score:number)=>score/(score+50);
const curve=Array.from({length:161},(_,i)=>{
  const score=10**(i/40);
  return `${i?'L':'M'}${xOf(score).toFixed(2)} ${yOf(bonus(score)).toFixed(2)}`;
}).join(' ');
const examples=[
  {score:50,at:91500,label:'50 → 0,50'},
  {score:500,at:94680,label:'500 → 0,91'},
  {score:5000,at:95900,label:'5 000 → 0,99'},
] as const;

export function Votes({t}: {t:number}) {
  const graphIn=show(t,87300);
  return <g>
    <text x={60} y={185} fontFamily={mono} fontSize={40} fill={blue}>should → rank_feature</text>
    <text x={650} y={185} fontFamily={mono} fontSize={36} fill={ink}>score_rf</text>
    {t<87300 && <g>
      <text x={60} y={339} fontSize={51} fontWeight={650} fill={ink}>Прибавка за голоса</text>
      <text x={60} y={440} fontSize={36} fill={quiet} opacity={show(t,82020)}>score_rf хранит сигнал популярности поста.</text>
      <text x={60} y={555} fontSize={43} fill={blue} opacity={show(t,84120)}>Итоговая оценка = BM25 + прибавка</text>
    </g>}
    <g opacity={graphIn}>
      <text x={60} y={268} fontSize={40} fontFamily={mono} fill={ink}>score / (score + pivot)</text>
      <text x={widthForPivot} y={268} fontSize={34} fill={quiet} opacity={show(t,91240)}>pivot = 50</text>
      <g fill={quiet} fontSize={28} textAnchor="end">
        {[0,0.5,1].map(value=><g key={value}><path d={`M${graph.x} ${yOf(value)} h${graph.w}`} stroke={codeTheme.divider}
          strokeDasharray={value===0?undefined:'8 7'} strokeWidth={2}/><text x={graph.x-24} y={yOf(value)+9}>{String(value).replace('.',',')}</text></g>)}
      </g>
      <path d={curve} pathLength={1} strokeDasharray={1} strokeDashoffset={1-ramp(t,88300,91370)} fill="none" stroke={blue} strokeWidth={5}/>
      {[1,10,100,1000,10000].map(score=><text key={score} x={xOf(score)} y={654} textAnchor="middle" fill={quiet} fontFamily={mono} fontSize={25}>{score.toLocaleString('ru-RU')}</text>)}
      <text x={graph.x+graph.w} y={700} fontSize={26} textAnchor="end" fill={quiet}>Голоса · логарифмическая шкала</text>
      {examples.map(({score,at,label})=><g key={score} opacity={show(t,at)}>
        <circle cx={xOf(score)} cy={yOf(bonus(score))} r={8} fill={amber} stroke={ink} strokeWidth={2}/>
        <text x={xOf(score)} y={yOf(bonus(score))-21} textAnchor="middle" fontFamily={mono} fontSize={29}
          fontWeight={700} fill={ink}>{label}</text>
      </g>)}
    </g>
  </g>;
}
const widthForPivot=1270;
