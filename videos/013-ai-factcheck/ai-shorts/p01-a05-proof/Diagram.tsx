import React from 'react';
import {pages} from '../../animations/p01-a16-lean-proof/pages';
import {Ink, Label, Reveal, Steps, Paper} from '../../shared/vertical/Sketch';

export function Diagram({time}: {time:number}) {
  if (time < 16600) return <>
    <Paper page={pages.first} time={time} height={390} credit="Левент Альпёге  ·  alpo.ge/remark.pdf"
      view={time < 11200 ? [112,12,390] : [110,556,394]} marks={[
        [5250,5780,148,96,72,12],[5930,6400,220,96,100,12],[6860,7430,320,96,158,12],
        [7460,7690,133,109,57,11],[11700,12200,262,668,29,11],[13400,14100,420,668,28,11],
      ]}/>
    <Label y={549} size={51} color={Ink.blue}>{time < 9100 ? '20 ноября · 4 страницы' : 'Сноска на первой странице'}</Label>
    <Reveal time={time} at={13300}><Label y={629} size={47}>14 частей архива</Label></Reveal>
  </>;
  if (time < 24300) return <>
    <Paper page={pages.mit} time={time} view={[92,112,895]} credit="Эндрю Сазерленд  ·  MIT"
      marks={[[19300,19800,346,303,94,22],[21400,22000,473,303,122,22]]}/>
    <Label y={514} size={48}>Исходный код на Lean</Label>
    <Reveal time={time} at={19100}><Label y={605} size={41} color={Ink.blue}>175 187 файлов · 17 374 215 строк</Label></Reveal>
  </>;
  return <Steps time={time} gap={207} rows={[
    [24300,'Lean','Язык и система проверки'],
    [25900,'Формальное доказательство','Проверить логические шаги'],
    [28800,'Работа математиков','Осмыслить доказательство'],
  ]}/>;
}
