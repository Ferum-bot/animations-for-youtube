import React from 'react';
import {Text, Icon, Grid, Trace, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  const split = time >= 10800;
  const tiers = [
    ['Есть подписка', '30 мин', 10900],
    ['Часто открывают', '6 часов', 14000],
    ['Есть спрос', 'Сутки', 15500],
    ['Остальной каталог', 'Неделя', 17200],
  ] as const;
  if (!split)
    return (
      <>
        <Text y={76}>500 млн товаров × 48 проверок</Text>
        <Grid time={time} at={350} x={65} y={128} cols={24} rows={2} step={30} active={48} color={ink.red} />
        <Text y={247} color={ink.quiet} size={34}>
          Каждые 30 минут
        </Text>
        <Show time={time} at={1050}>
          <Text y={395} size={85} color={ink.red}>
            24 млрд в сутки
          </Text>
          <Trace time={time} at={2400} d="M92 427Q375 413 750 421" color={ink.red} />
        </Show>
        <Show time={time} at={5750}>
          <Text y={557} size={65}>
            ≈ 278 000 RPS
          </Text>
        </Show>
      </>
    );
  return (
    <>
      {tiers.map(([name, delay, at], i) => (
        <Show key={name} time={time} at={at}>
          <Icon x={80} y={64 + i * 90} name="clock" scale={0.49} />
          <Text x={144} y={78 + i * 90} align="start" size={38}>
            {name}
          </Text>
          <Text x={790} y={78 + i * 90} align="end" color={ink.blue}>
            {delay}
          </Text>
        </Show>
      ))}
      <Trace time={time} at={19100} d="M42 402H800" color={ink.line} width={3} />
      <Show time={time} at={19900}>
        <Text y={493} size={59} color={ink.green}>
          ≈ 610 млн в сутки
        </Text>
      </Show>
      <Show time={time} at={23300}>
        <Text y={594} size={55}>
          ≈ 7 000 RPS
        </Text>
      </Show>
    </>
  );
}
