import React from 'react';
import {pages} from '../../animations/p01-a19-lean-verification/pages';
import {Ink, Label, Reveal, Paper} from '../../shared/vertical/Sketch';

export function Diagram({time}: {time:number}) {
  if (time < 8400) return <>
    <Paper page={pages.postmortem} time={time} view={[45,12,990]} credit="Леонарду де Моура  ·  август 2026"
      marks={[[1900,2920,244,164,503,29]]}/>
    <Label y={502} size={43}>Кто проверяет код,</Label>
    <Label y={572} size={43} color={Ink.blue}>который проверяет доказательства?</Label>
  </>;
  if (time < 27900) {
    const second = time >= 20000;
    return <>
      <Paper page={second ? pages.july28 : pages.july22} time={time} view={[277,83,836]}
        credit={second ? 'Lean 4.32.2  ·  28 июля 2026' : 'Lean 4.32.1  ·  22 июля 2026'}
        marks={second ? [[21000,21600,310,203,361,23],[24100,25200,310,282,527,22]] :
          [[12100,12700,504,153,205,25],[14100,14900,310,203,361,23],[16100,17500,471,282,517,22]]}/>
      <Label y={523} size={46}>{second ? 'Ещё шесть дней спустя' : 'Ошибка ядра Lean'}</Label>
      <Reveal time={time} at={second ? 24000 : 15700}>
        <Label y={605} size={40} color={Ink.red}>{second ? 'Исправили вторую ошибку' : 'Можно было доказать False'}</Label>
      </Reveal>
    </>;
  }
  return <>
    <Paper page={pages.mit} time={time} view={[80,293,920]} credit="Ноябрьская работа  ·  проверка MIT"
      marks={[[31900,32600,691,392,203,22],[32800,33900,124,418,466,22],[34300,35100,331,631,168,20]]}/>
    <Label y={510} size={41}>Обе ошибки уже исправлены</Label>
    <Reveal time={time} at={33000}>
      <Label y={602} color={Ink.green}>Проверка на Lean 4.33.1</Label>
    </Reveal>
  </>;
}
