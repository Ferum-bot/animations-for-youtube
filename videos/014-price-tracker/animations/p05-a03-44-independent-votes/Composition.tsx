import React from 'react';
import {codeTheme as t, mix, presence, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {Worksheet, half, shift} from '../../shared/Sql';

const price = '2 490 ₽';
const reports = [
  {at: 18100, minute: 0, asn: 64496, subnet: '192.0.2.0/24', days: 12},
  {at: 19100, minute: 161, asn: 64497, subnet: '198.51.100.0/24', days: 28},
  {at: 20000, minute: 297, asn: 64498, subnet: '203.0.113.0/24', days: 16},
] as const;
const windowStart = 185;
const windowWidth = 1436;
const axisY = 802;

// All installations see the same listing, price kind and region.
function Browser({ms, index, report}: {ms: number; index: number; report: typeof reports[number]}) {
  const x = half + (index - 1) * 564;
  const seen = shift(ms, report.at, 390);
  const network = shift(ms, 23550 + index * 180);
  const age = shift(ms, 28200 + index * 160);
  const matched = shift(ms, 29500, 450);
  return <g transform={`translate(${x} 251)`} opacity={shift(ms, 570 + 460 * index, 540)} textAnchor="middle">
    <text y={-45} fontSize={42} fontWeight={730}>Установка №{index + 1}</text>
    <rect x={-227} width={454} height={230} fill={t.surface} stroke={t.line} strokeWidth={4}/>
    <rect x={-225} y={2} width={450} height={49} fill={t.gutter}/>
    {[-196, -171, -146].map(cx => <circle key={cx} cx={cx} cy={26} r={6} fill={t.line}/>)}
    <path d="M-225 52 H225" stroke={t.line} strokeWidth={3}/>
    <g transform="translate(-126 143)" stroke={t.line} strokeWidth={4} strokeLinejoin="round">
      <path d="M-24 -54 Q0 -29 24 -54 L69 -27 L49 6 L36 -2 V58 H-36 V-2 L-49 6 L-69 -27Z" fill={t.selection}/>
      <path d="M-26 -54 Q0 -11 26 -54 M-36 45 H36" fill="none"/>
    </g>
    <text x={72} y={156} fontSize={51} fontWeight={770} fill={t.primary}>{price}</text>
    <path d="M-225 227 H225" stroke={t.primary} strokeWidth={9} pathLength={1} strokeDasharray="1 1"
      strokeDashoffset={1 - seen}/>
    <g fontSize={39} fontWeight={650}>
      <text y={301} opacity={network} fill={t.keyword}>AS{report.asn}</text>
      <text y={362} opacity={shift(ms, 26000 + index * 170)} fontFamily={t.fontMono} fontSize={37}>{report.subnet}</text>
      <g opacity={age}>
        <rect x={-225} y={391} width={450} height={80} fill={t.selection}/>
        <text y={446} fill={matched > 0.5 ? t.success : t.primary}>Возраст — {report.days} дней</text>
      </g>
    </g>
  </g>;
}

function Timeline({ms}: {ms: number}) {
  const show = shift(ms, 16900, 690);
  const verified = shift(ms, 29600);
  return <g textAnchor="middle" fontWeight={700}>
    <g opacity={show}>
      <path d={`M${windowStart} ${axisY} h${windowWidth}`} stroke={t.line} strokeWidth={4}
        pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - show}/>
      {Array.from({length: 7}, (_, i) =>
        <g key={i} transform={`translate(${windowStart + i * windowWidth / 6} ${axisY})`} opacity={shift(ms, 16900 + i * 95)}>
          <path d="M0 -13 V13" stroke={t.line} strokeWidth={4}/>
          <text y={77} fill={t.line} fontSize={36}>{12 + i}:00</text>
        </g>)}
    </g>
    {reports.map(({at, minute}, i) => {
      const travel = shift(ms, at + 240, 650);
      const x = mix(half + (i - 1) * 564, windowStart + minute / 360 * windowWidth, travel);
      return <g key={minute} transform={`translate(${x} ${mix(499, axisY, travel)})`} opacity={shift(ms, at + 230, 250)}>
        <circle r={30} fill={verified ? t.success : t.primary} stroke={t.surface} strokeWidth={4}/>
        <text y={12} fontSize={33} fill={t.surface}>{i + 1}</text>
      </g>;
    })}
    <text x={half} y={999} fontSize={48} fill={t.success} opacity={verified}>3 независимых голоса → {price} в историю</text>
  </g>;
}

function SharedNetwork({ms}: {ms: number}) {
  const join = shift(ms, 5470, 670);
  return <g opacity={presence(ms, 5110, 9840, 290)} textAnchor="middle">
    <path d={`M${half - 564} 492 V576 H${half + 564} V492 M${half} 492 V608`}
      stroke={t.line} fill="none" strokeWidth={4} pathLength={1} strokeDasharray="1 1"
      strokeDashoffset={1 - join}/>
    <g opacity={shift(ms, 6000)}>
      <text x={half} y={661} fontSize={42} fill={t.line} fontWeight={680}>Если все три установки в одной сети</text>
      <text x={half} y={758} fontSize={49} fill={t.keyword} fontWeight={750}>Независимость не подтверждена</text>
    </g>
  </g>;
}

const prompts = [
  [2200, 5050, 'Один товар · один регион · один вид цены'],
  [10000, 12800, 'Price Fetcher недоступен · подписчиков нет'],
  [12800, 16700, 'Резкий скачок цены или низкое доверие'],
] as const;

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  const height = 730 + 110 * shift(ms, 4980, 480) + 230 * shift(ms, 16300, 680);
  return <Insert {...props} mediaName="44-independent-votes" label="Три независимых наблюдения одной цены за шесть часов">
    <Worksheet top={720 - height / 2} height={height}>
      <text x={58} y={98} fontSize={55} fontWeight={760}>Голосование независимых установок</text>
      <text x={1748} textAnchor="end" y={98} fontSize={48} fontWeight={750} fill={t.primary}
        opacity={shift(ms, 17700)}>6 часов</text>
      {reports.map((report, index) => <Browser key={report.asn} report={report} index={index} ms={ms}/>)}
      <SharedNetwork ms={ms}/>
      <g textAnchor="middle" fontWeight={720} fontSize={46}>
        {prompts.map(([from, to, label]) => <text key={label} x={half} y={619 + 50 * shift(ms, 4980, 480)}
          fill={t.keyword} opacity={presence(ms, from, to, 260)}>{label}</text>)}
        <text x={half} y={997} fill={t.primary} opacity={presence(ms, 20900, 23500)}>3 сообщения об одной цене</text>
        <text x={half} y={997} fill={t.primary} opacity={presence(ms, 23500, 28200)}>Разные сети провайдеров и подсети IP</text>
        <text x={half} y={997} fill={t.primary} opacity={presence(ms, 28200, 29600)}>Возраст установки больше недели</text>
      </g>
      <Timeline ms={ms}/>
    </Worksheet>
  </Insert>;
};
export default Composition;
