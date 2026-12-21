import React from 'react';
import {Ink, Label, Reveal, Paper} from '../../shared/vertical/Sketch';

export function Diagram({time}: {time:number}) {
  if (time < 15500) return <>
    <Paper time={time} page="report" view={[204,2959,748]} credit="Anthropic  ·  август 2026" marks={[
      [370,1120,590,3022,76,23],[2150,2650,671,3022,172,23],
      [6450,7080,777,3047,130,23],[7080,7330,227,3072,82,23],[10100,10600,397,3098,210,23],
    ]}/>
    {time < 6350 ? <>
      <Label y={555} size={78}>650 идей</Label>
      <Reveal time={time} at={2200}><Label x={433} y={555} size={68} color={Ink.red}>→ 0</Label></Reveal>
      <Reveal time={time} at={4200}><Label y={628} color={Ink.blue}>Самнер просит ещё попытку</Label></Reveal>
    </> : <>
      <Label y={539} size={53} color={Ink.blue}>≈ 60 агентов · 1,5 дня</Label>
      <Label y={618} size={40}>{time < 10100 ? 'Взаимная проверка' : time < 12600 ? 'Скрипты и контрпримеры' : 'Появился новый результат'}</Label>
    </>}
  </>;
  if (time < 21750) return <>
    <Paper page="august" time={time} view={[110,178,392]} credit="Август  ·  arXiv 2608.13637v1" marks={[[16700,17400,370,265,26.5,10]]}/>
    <Label y={538} size={70} color={Ink.blue}>≥ 67,25 %</Label>
    <Label y={612} size={37}>Нижняя оценка доли нулей на прямой</Label>
  </>;
  return <>
    <Paper page="remark" time={time} view={[116,20,380]} credit="20 ноября  ·  записка Левента Альпёге"
      marks={[[21900,22600,148,96.5,172,12],[23200,24200,320,96.5,158,12],[24200,24500,133,109,57,11]]}/>
    <Label y={521} size={43}>По заявлению Альпёге</Label>
    <Label y={599} size={43} color={Ink.blue}>Все нетривиальные нули</Label>
  </>;
}
