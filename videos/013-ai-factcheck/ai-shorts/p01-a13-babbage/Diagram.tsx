import React from 'react';
import {Ink, Label, Reveal, Underline, Paper} from '../../shared/vertical/Sketch';

const book = {src:'assets/013-ai-factcheck/gigo/book.webp', bounds:[0,0,1920,3010]} as const;

export function Diagram({time}: {time:number}) {
  if (time < 11500 || time >= 35900) {
    const blunt = time >= 9100 && time < 11500;
    return <>
      <Label center y={195} size={147} color={Ink.blue}>{blunt ? 'SISO' : 'GIGO'}</Label>
      <Label center y={318} size={54}>{blunt ? 'Shit in, shit out' : 'Garbage in, garbage out'}</Label>
      <Underline time={time} at={1050} x={blunt ? 215 : 107} width={blunt ? 414 : 630} y={348}/>
      {time < 11500 ?
        <Reveal time={time} at={2410}>
          <Label center y={490} size={45}>Мусор на входе</Label>
          <Label center y={566} size={45}>Мусор на выходе</Label>
        </Reveal> :
        <Label center y={522} size={56} color={Ink.red}>Прошло больше 160 лет</Label>}
    </>;
  }
  return <>
    <Paper time={time} page={book} view={[160,945,1470]} height={371}
      credit="Чарльз Бэббидж  ·  автобиография, 1864" marks={[
        [17600,18800,300,1111,773,61,20600],[21000,21800,1104,1111,451,61,28800],
        [22400,23800,252,1177,1306,62,28800],[24400,24900,251,1244,480,61,28800],
        [30300,31500,484,1379,1073,61],[32100,33900,247,1445,1146,61],
      ]}/>
    <Label y={533} size={44}>{time < 28200 ? 'Неправильные числа на входе' : '«Какого рода путаница в мыслях'}</Label>
    <Label y={608} size={42} color={Ink.blue}>{time < 28200 ? 'Правильный ответ на выходе?' : 'могла породить подобный вопрос?»'}</Label>
  </>;
}
