import React from 'react';
import {progress, easing} from '@channel/motion-v2';
import {Arrow, Text, Node, Icon, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  const n = Math.round(17520 * progress(time, 1600, 4390, easing.transform));
  if (time < 7770)
    return (
      <>
        <Node x={157} y={105} name="user" label="1 подписчик" />
        <Arrow x={264} y={108} toX={575} toY={108} time={time} at={560} />
        <Text y={72} size={33}>
          Каждые 30 мин
        </Text>
        <Node x={680} y={105} name="browser" label="1 товар" />
        <Text y={315} color={ink.quiet}>
          48 проверок × 365 дней
        </Text>
        <Text y={426} size={80} color={ink.blue}>
          {n.toLocaleString('ru-RU')}
        </Text>
        <Text y={497}>загрузок за год</Text>
        <Show time={time} at={5570}>
          <Text y={596} size={51} color={ink.red}>
            ≈ $20 на прокси
          </Text>
        </Show>
      </>
    );
  return (
    <>
      <Text y={83}>Уровень А · полгода без входа</Text>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Show key={i} time={time} at={7910 + 190 * i}>
          <path
            d={'M' + (52 + i * 127) + ' 141h104v95H' + (52 + i * 127) + 'Z m0 24h104'}
            fill={ink.white}
            stroke={ink.quiet}
            strokeWidth={4}
          />
          <Text x={104 + i * 127} y={218}>
            {i + 1}
          </Text>
        </Show>
      ))}
      <Show time={time} at={10500}>
        <Icon name="mail" x={422} y={349} />
        <Text y={464}>Ещё следить за ценой?</Text>
      </Show>
      <Show time={time} at={12300}>
        <Text y={552} color={ink.quiet}>
          14 дней без ответа
        </Text>
        <Text y={618} color={ink.green}>
          Снимаем подписку
        </Text>
      </Show>
    </>
  );
}
