import React from 'react';
import {codeTheme as t, getV2Theme, mix, presence, progress, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Worksheet, half, shift} from '../../shared/Sql';

// One initial token, then one every six seconds. The fourth request must wait.
const requests = [
  {arrival: 2920, tokenAt: -4000, spend: 4000},
  {arrival: 4820, tokenAt: 2000, spend: 6000},
  {arrival: 7620, tokenAt: 8000, spend: 8850},
  {arrival: 10300, tokenAt: 14000, spend: 14900},
] as const;
const gold = getV2Theme('signal').primary;

function Coin({x, y, opacity}: {x: number; y: number; opacity: number}) {
  return <g transform={`translate(${x} ${y})`} opacity={opacity}>
    <circle r={53} fill={gold} stroke={t.text} strokeWidth={4}/>
    <circle r={43} fill="none" stroke={t.text} strokeWidth={2}/>
    <text textAnchor="middle" y={19} fontSize={53} fontWeight={800}>1</text>
  </g>;
}

function Exchange({ms, item, index}: {ms: number; item: typeof requests[number]; index: number}) {
  const {arrival, tokenAt, spend} = item;
  const slot = index === 1 ? 1 - shift(ms, 4080, 460) : 0;
  const fall = progress(ms, tokenAt - 690, tokenAt);
  const spendProgress = shift(ms, spend, 440);
  const waiting = presence(ms, arrival + 720, spend + 300);
  const out = shift(ms, spend + 440, 1170);
  const x = mix(195, half, shift(ms, arrival, 830)) + (1610 - half) * out;
  return <>
    <g transform={`translate(${x} 690)`} opacity={presence(ms, arrival, spend + 2060, 270)}>
      <rect x={-158} y={-59} width={316} height={118} fill={t.surface} stroke={t.primary} strokeWidth={5}/>
      <rect x={-158} y={-59} width={316} height={118} fill={t.selection} opacity={waiting}/>
      <rect x={-158} y={-59} width={316} height={118} fill={t.success} opacity={0.17 * spendProgress}/>
      <text y={16} fontSize={41} fontWeight={720} textAnchor="middle">Запрос №{index + 1}</text>
    </g>
    <Coin x={half} y={mix(135, 474 - 120 * slot, fall * fall) + spendProgress * (157 + 120 * slot)}
      opacity={presence(ms, tokenAt - 700, spend + 440, 135)}/>
  </>;
}

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  const tokens = requests.filter(r => ms >= r.tokenAt && ms < r.spend).length;
  const wait = presence(ms, 11300, 14200, 290);
  return <Insert {...props} mediaName="11-token-bucket" label="Token Bucket — запрос ждёт пополнения счётчика Redis">
    <Worksheet top={234} height={972}>
      <g textAnchor="middle" fontWeight={700}>
        <text x={352} y={131} fontSize={56}>Token Bucket</text>
        <text x={352} y={204} fontSize={40} fill={t.line}>1 токен = 1 запрос</text>
        <text x={half} y={75} fontSize={37} fill={t.line}>+1 каждые 6 с</text>
        <text x={1449} y={131} fontSize={46} fill={t.line}>Токены в Redis</text>
        <text x={1449} y={266} fontSize={122} fill={tokens ? t.primary : t.line}>{tokens}</text>
        <text x={278} y={577} fontSize={46}>Product Picker</text>
        <text x={1528} y={577} fontSize={46}>Price Fetcher</text>
      </g>
      <g transform={`translate(${half} 0)`} stroke={t.line} strokeWidth={6} fill="none" strokeLinejoin="round">
        <path d="M-254 237 L-172 522 Q0 581 172 522 L254 237" fill={t.selection}/>
        <ellipse cy={237} rx={254} ry={41} fill={t.gutter}/>
        <path d="M-188 211 Q0 106 188 211" strokeWidth={5}/>
        <path d="M-164 547 V564 H164 V547" strokeWidth={4}/>
      </g>
      <path d="M114 690 H1690 M1667 670 L1690 690 L1667 710" fill="none" stroke={t.line} strokeWidth={5}/>
      {requests.map((item, index) => <Exchange key={item.arrival} ms={ms} item={item} index={index}/>)}
      <g textAnchor="middle" fontSize={49} fontWeight={720}>
        <text x={half} y={887} opacity={wait} fill={t.keyword}>Нет токенов — запрос ждёт</text>
        <text x={half} y={887} opacity={shift(ms, 14950)} fill={t.success}>Токен получен — запрос отправлен</text>
      </g>
    </Worksheet>
  </Insert>;
};
export default Composition;
