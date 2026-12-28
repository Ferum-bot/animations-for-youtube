import React from 'react';
import {Arrow, Text, Node, Icon, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  if (time < 8100)
    return (
      <>
        <Node name="db" x={422} y={90} label="Подписка № 17" />
        {[152, 692].map((x, i) => (
          <g key={x}>
            <Arrow
              x={345 + i * 154}
              y={134}
              toX={x}
              toY={255}
              time={time}
              at={1100 + i * 950}
              color={ink.red}
            />
            <Show time={time} at={1390 + i * 950}>
              <Node name="server" x={x} y={329} label={'Процесс ' + (i + 1)} />
            </Show>
            <Show time={time} at={5360 + i * 450}>
              <Icon name="mail" x={x} y={550} color={ink.red} />
            </Show>
          </g>
        ))}
        <Show time={time} at={6500}>
          <Text y={563} size={49} color={ink.red}>
            Дубль
          </Text>
        </Show>
      </>
    );
  const steps = [
    [8180, 'SELECT … LIMIT 1000', 'Берём пакет подписок'],
    [13000, 'FOR UPDATE', 'Блокируем выбранные строки'],
    [16600, 'UPDATE', 'armed → fired'],
    [20100, 'INSERT … ON CONFLICT', 'Одна запись на (подписку, событие)'],
  ] as const;
  return (
    <>
      {steps.map(([at, sql, description], i) => (
        <Show time={time} at={at} key={sql}>
          <Text x={39} align="start" y={66 + i * 129} size={39} color={ink.blue}>
            {sql}
          </Text>
          <Text x={39} align="start" y={115 + i * 129} size={34}>
            {description}
          </Text>
        </Show>
      ))}
      <Show time={time} at={23600}>
        <Icon name="check" x={76} y={590} scale={0.55} color={ink.green} />
        <Text x={135} align="start" y={605} size={39} color={ink.green}>
          {time < 29200 ? 'Дубль не записан' : 'Завершили → отмечаем в Kafka'}
        </Text>
      </Show>
    </>
  );
}
