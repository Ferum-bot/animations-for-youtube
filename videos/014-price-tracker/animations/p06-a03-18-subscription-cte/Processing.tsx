import React from 'react';
import {codeTheme as t, mix} from '@channel/motion-v2';
import {Node, Route} from '../../shared/Flow';
import {half, shift, Worksheet} from '../../shared/Sql';

export function Race({ms}: {ms: number}) {
  const duplicate = shift(ms, 7430, 420);
  return <Worksheet height={800} top={320}>
    <text x={57} y={94} fontSize={55} fontWeight={760}>Если чтение и запись разделены</text>
    <Node x={324} y={405} width={496} title="Подписка № 17" caption="armed · порог 2 500 ₽"/>
    {[0, 1].map(i => {
      const start = 2430 + i * 890;
      const y = 266 + i * 279;
      return <g key={i} opacity={shift(ms, start)}>
        <Route d={`M573 ${375 + i * 60} H677 V${y} H778`} amount={shift(ms, start, 620)}/>
        <Node x={979} y={y} width={383} title={`Процесс ${i + 1}`} caption="прочитал armed" tone="existing"/>
        <Route d={`M1173 ${y} H1363`} amount={shift(ms, 5360 + 420 * i, 610)}/>
        <g transform={`translate(1372 ${y - 71})`} opacity={shift(ms, 6070 + i * 632)}>
          <rect width={348} height={142} fill={t.surface} stroke={t.line} strokeWidth={3}/>
          <rect width={348} height={142} fill={t.warningSelection} opacity={i * duplicate}/>
          <text x={174} y={58} textAnchor="middle" fontSize={36} fontWeight={620}>Письмо</text>
          <text x={174} y={113} textAnchor="middle" fontSize={43} fill={t.keyword} fontWeight={730}>2 490 ₽</text>
        </g>
      </g>;
    })}
    <text x={half} y={736} textAnchor="middle" fontWeight={730} fontSize={46} opacity={duplicate}>
      Одно снижение цены — два письма
    </text>
  </Worksheet>;
}

export function Batch({ms}: {ms: number}) {
  const large = shift(ms, 46100, 380);
  const acknowledged = shift(ms, 43900, 520);
  return <Worksheet top={306} height={828}>
    <text x={54} y={100} fontWeight={750} fontSize={55}>Событие № 81</text>
    <g fontSize={44} textAnchor="end" fontWeight={710} fill={t.line}>
      <text x={1741} y={100} opacity={1 - large}>2 500 подписок</text>
      <text x={1741} y={100} opacity={large}>1 000 000 подписок</text>
    </g>
    <g opacity={1 - large}>
      {[1000, 1000, 500].map((size, i) => {
        const amount = shift(ms, 39900 + i * 925, 700);
        return <g key={i} transform={`translate(${62 + i * 566} 205)`}>
          <text y={10} fontSize={38} fontWeight={650}>Транзакция {i + 1}</text>
          <rect y={56} width={517 * size / 1000} height={111} fill={t.gutter}/>
          <rect y={56} width={517 * size / 1000 * amount} height={111} fill={t.primary}/>
          <text y={129} x={36} fontSize={48} fontWeight={740} opacity={amount} fill={t.surface}>{size}</text>
          <text y={238} fontSize={42} fill={t.success} fontWeight={740} opacity={amount}>COMMIT</text>
        </g>;
      })}
      <path d="M66 489 V534 H1742 V489 M904 534 V603" fill="none" stroke={t.line} strokeWidth={4}
        pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - shift(ms, 42600, 860)}/>
      <text x={half} y={707} fontSize={49} textAnchor="middle" fontWeight={710} fill={t.primary}
        opacity={acknowledged}>Kafka · подтверждаем обработку события</text>
    </g>
    <g opacity={large}>
      <text x={half} y={236} textAnchor="middle" fontSize={49} fontWeight={740}>1 000 транзакций по 1 000 подписок</text>
      {Array.from({length: 10}, (_, row) => {
        const progress = shift(ms, 46900 + row * 104, 920);
        return <g key={row} transform={`translate(103 ${311 + row * 32})`} strokeWidth={22} strokeDasharray="12 4">
          <path d="M0 0 H1600" stroke={t.gutter}/>
          <path d={`M0 0 H${mix(0, 1600, progress)}`} stroke={t.primary}/>
        </g>;
      })}
      <text x={half} y={740} fontSize={43} fill={t.keyword} textAnchor="middle" fontWeight={670}>
        После каждого COMMIT блокировки снимаются
      </text>
    </g>
  </Worksheet>;
}
