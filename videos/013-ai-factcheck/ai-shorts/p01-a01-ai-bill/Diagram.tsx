import React from 'react';
import {Ink, Label, Reveal, Underline, Steps} from '../../shared/vertical/Sketch';

export function Diagram({time}: {time:number}) {
  if (time < 6300) return <>
    <path d="M75 38H756V549l-40-18-40 18-40-18-40 18-40-18-40 18-40-18-40 18-40-18-40 18-40-18-40 18-40-18-40 18-40-18-40 18-40-18Z"
      stroke={Ink.quiet} strokeWidth={4} fill="white"/>
    <Label center y={158} size={39}>Подписки на ИИ</Label>
    <path d="M138 210H696M138 385H696" stroke={Ink.line} strokeWidth={4} strokeDasharray="9 12"/>
    <Reveal time={time} at={1100}>
      <Label center y={337} size={90} color={Ink.blue}>&gt; 50 000 ₽</Label>
      <Label center y={467} size={40}>за один месяц</Label>
    </Reveal>
  </>;
  if (time < 18767) return <Steps time={time} rows={[
    [6300,'Специалист','Понимает задачу и ограничения'],
    [9000,'Модель','Ускоряет работу над решением'],
    [13100,'Ответственность','Проверить сгенерированный код'],
  ]}/>;
  return <>
    <Label y={78} color={Ink.blue}>Что видно на ревью</Label>
    <path d="M45 160V380Q45 411 82 411H138M45 215H138" stroke={Ink.quiet} strokeWidth={5} fill="none"/>
    <Label x={162} y={230} size={48}>Готовый код</Label>
    <Reveal time={time} at={24200}>
      <Label x={162} y={426} size={45} color={Ink.red}>Кто его проверил?</Label>
      <Underline time={time} at={25800} x={164} y={450} width={442} color={Ink.red}/>
    </Reveal>
    <Reveal time={time} at={27800}>
      <Label y={546} size={39}>Разобрались в задаче?</Label>
      <Reveal time={time} at={31400}><Label y={617} size={39}>Что получит пользователь?</Label></Reveal>
    </Reveal>
  </>;
}
