import React from 'react';
import {pages} from '../../shared/scaling/pages';
import {Ink, Label, Reveal, Paper} from '../../shared/vertical/Sketch';

export function Diagram({time}: {time:number}) {
  if (time >= 27000) return <>
    <Paper time={time} page={pages.result} view={[62,380,206]} height={410}
      credit="DeepSeek-Coder 6.7B · HumanEval / Python"
      marks={[[28900,29600,73,394,158,11],[30600,31500,73,467,158,11]]}/>
    <Label y={571} size={65} color={Ink.green}>49,4 % → 78,6 %</Label>
    <Label y={640} size={37}>Результат после дообучения</Label>
  </>;
  const llama = time >= 15500;
  const followup = time >= (llama ? 20500 : 7100);
  return <>
    <Label y={67} color={Ink.blue} size={48}>{llama ? 'Code Llama' : 'DeepSeek-Coder'}</Label>
    <Paper y={105} time={time} height={234}
      page={llama ? pages.llama : followup ? pages.instruct : pages.train}
      credit={llama ? 'Code Llama · стр. 1' : followup ? 'Инструкционное дообучение' : 'Предобучение'}
      view={llama ? (followup ? [348,86,188] : [71,86,185]) : followup ? [243,608,227] : [63,256,191]}
      marks={llama ? [[18400,19100,191,106,18,12],[22800,23500,391,100,11,12]] :
        followup ? [[9700,10500,320,631,89,14]] : [[4100,4920,120,281,77,14]]}/>
    <Label y={494} size={53}>{llama ? '500 млрд' : '2 трлн'}
      {followup && <tspan fill={Ink.blue}>{llama ? ' → 5 млрд' : ' → 2 млрд'}</tspan>}
    </Label>
    <Reveal time={time} at={llama ? 24900 : 12600}>
      <Label y={607} size={47} color={Ink.blue}>В {llama ? '100' : '1 000'} раз меньше токенов</Label>
    </Reveal>
  </>;
}
