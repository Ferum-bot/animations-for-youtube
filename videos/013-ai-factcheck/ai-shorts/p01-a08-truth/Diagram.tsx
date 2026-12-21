import React from 'react';
import {pages} from '../../shared/scaling/pages';
import {Ink, Label, Reveal, Steps, Paper} from '../../shared/vertical/Sketch';

export function Diagram({time}: {time:number}) {
  if (time < 17200) return <>
    <Paper page={pages.truth} time={time} credit="Lin, Hilton, Evans  ·  ACL 2022"
      view={time < 3100 ? [47,46,502] : time < 9750 ? [73,368,218] : [73,404,218]}
      marks={[[360,1180,101,70,394,24],[3600,4700,87,418,186,12],[4700,5100,87,430,35,12],
        [11500,12400,87,454,186,12],[12500,13600,87,466,170,12]]}/>
    <Label y={514} size={47} color={Ink.blue}>{time < 9750 ? '817 вопросов · 38 тем' : 'Гипотеза авторов'}</Label>
    <Label y={599} size={37}>
      {time < 3500 ? 'Сравнение внутри семейств моделей' : time < 9750
        ? 'Крупнейшие чаще ошибались' : 'Ошибки усвоены вместе с текстом'}
    </Label>
  </>;
  if (time < 25200) return <>
    <Label y={103} size={49}>Человеческие тексты</Label>
    <path d="M56 156V304M35 282L56 306L77 282M56 398V519M35 499L56 521L77 499"
      stroke={Ink.blue} fill="none" strokeWidth={6}/>
    <Label y={367} size={47} color={Ink.blue}>Модель учится подражать</Label>
    <Reveal time={time} at={20600}>
      <Label y={602} color={Ink.red}>В том числе заблуждениям</Label>
    </Reveal>
  </>;
  return <Steps time={time} rows={[
    [25200,'Границы вывода','Модели в статье 2022 года'],
    [27400,'Современные модели','Есть дополнительные этапы обучения'],
    [30900,'Предобучение','Риск перенять ошибки остаётся'],
  ]}/>;
}
