import React from 'react';
import {arrive, mix} from '@channel/motion-v2';
import {pages} from '../../shared/scaling/pages';
import {Ink, Label, Reveal, Underline, Paper} from '../../shared/vertical/Sketch';

export function Diagram({time}: {time:number}) {
  const limit = arrive(time,24400,1540);
  const reduce = arrive(time,26500,870);
  const grow = time >= 16700;
  return <>
    <Label y={66} size={35} color={Ink.quiet}>Hoffmann et al. · модель потерь</Label>
    <g fontSize={74} fontWeight={620} textAnchor="middle">
      <text x={132} y={253}>L ≈</text>
      <text x={288} y={253} fill={Ink.blue}>E</text>
      {['N','D'].map((symbol,i)=>{
        const x=464+i*236;
        const focus=time >= (i ? 9650 : 6200);
        return <g key={symbol} opacity={1-reduce}>
          <text x={x-85} y={254}>+</text>
          <g opacity={1-limit} fill={focus ? Ink.blue : Ink.text}>
            <text x={x+46} y={194}>{i ? 'B' : 'A'}</text>
            <path d={`M${x-25} 226h142`} stroke={focus ? Ink.blue : Ink.text} strokeWidth={4}/>
            <text x={x+46} y={306}>{symbol}<tspan dy={-32} fontSize={38}>{i ? 'β' : 'α'}</tspan></text>
          </g>
          <text opacity={limit} x={x+46} y={254}>0</text>
        </g>;
      })}
    </g>
    {time < 26500 ? <>
      {time < 6200 ? <Paper page={pages.eq} time={time} view={[134,474,325]} y={355} height={233}
        marks={[[1440,2330,241,516,110,26]]} credit="Chinchilla · 2022"/> :
        ['параметры модели','обучающие данные'].map((name,i)=>
          <Reveal key={name} time={time} at={i ? 9650 : 6200}>
            <Label y={442+i*123} size={46} color={Ink.blue}>{i ? 'D' : 'N'}{grow ? ' → ∞' : ''}</Label>
            <Label x={mix(116,246,arrive(time,16700))} y={442+i*123} size={43}>{name}</Label>
          </Reveal>)}
    </> : <>
      <Underline time={time} at={26700} y={285} x={250} width={80}/>
      <Label y={432} size={51} color={Ink.blue}>E остаётся в формуле</Label>
      <Reveal time={time} at={31500}>
        <Label y={523} size={40}>Потери не стремятся к нулю</Label>
        <Reveal time={time} at={39300}><Label y={609} size={40}>Причина — энтропия текста</Label></Reveal>
      </Reveal>
    </>}
  </>;
}
