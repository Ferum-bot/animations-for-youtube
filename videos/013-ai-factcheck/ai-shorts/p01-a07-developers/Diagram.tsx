import React from 'react';
import {Ink, Label, Reveal, Underline, Steps} from '../../shared/vertical/Sketch';

export function Diagram({time}: {time:number}) {
  if (time < 2600) return <>
    <Label y={130} size={55}>«Есть инженеры, которые</Label>
    <Label y={212} size={55}>вообще не пишут код»</Label>
    <Underline time={time} at={1100} y={237} width={604}/>
    <Label y={356} color={Ink.blue}>Дарио Амодеи</Label>
    <Label y={415} size={36}>Anthropic</Label>
  </>;
  if (time < 15500) return <>
    <Label y={85} size={37} color={Ink.quiet}>Что нам предсказывают</Label>
    {['Нет работы','Конец IT','Разработчики не нужны'].map((line,i)=>
      <Reveal key={line} time={time} at={[2700,7200,8700][i] ?? 0}>
        <Label y={219+i*132} size={53}>{line}</Label>
        <Underline time={time} at={13200+i*150} y={204+i*132} width={[315,242,656][i] ?? 0} color={Ink.red}/>
      </Reveal>)}
    <Reveal time={time} at={13900}><Label y={622} color={Ink.red}>Мой ответ — полная чушь</Label></Reveal>
  </>;
  return <Steps time={time} rows={[
    [15500,'Расти как специалист','Осваивать новые инструменты'],
    [20400,'Копать глубже','Понимать причину проблемы'],
    [22000,'Брать ответственность','Отвечать за результат'],
  ]}/>;
}
