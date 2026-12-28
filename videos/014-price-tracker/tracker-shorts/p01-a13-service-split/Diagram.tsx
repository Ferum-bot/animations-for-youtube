import React from 'react';
import {Arrow, Text, Node, Icon, Grid, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  const workers = time >= 19500;
  return (
    <>
      <Text y={66} size={45}>
        {time < 11600 ? 'Две разные нагрузки' : 'Выборка и запрос в сеть'}
      </Text>
      <Node name="db" x={133} y={202} label="Picker" />
      <Arrow time={time} at={1200} x={208} y={202} toX={310} toY={202} />
      <Show time={time} at={2150}>
        <Grid x={334} y={181} cols={4} rows={1} step={45} active={4} time={time} at={2450} />
        <Text y={308} size={34}>
          Очередь
        </Text>
      </Show>
      <Arrow time={time} at={3900} x={524} y={202} toX={611} toY={202} />
      <Show time={time} at={4170}>
        <Node
          name="server"
          x={699}
          y={202}
          label="Fetcher"
          color={!workers && time > 13700 ? ink.red : ink.blue}
        />
      </Show>
      {!workers ? (
        <>
          <Show time={time} at={5300}>
            <Text y={427} color={ink.quiet}>
              Поиск по индексу → запрос к сайту
            </Text>
          </Show>
          <Show time={time} at={12300}>
            <Icon name="clock" x={117} y={554} scale={0.65} color={ink.red} />
            <Text x={485} y={568} color={ink.red}>
              {time > 17100 ? 'Сайт недоступен' : 'Медленный ответ'}
            </Text>
          </Show>
        </>
      ) : (
        <>
          {(
            [
              ['20 мс', 22000],
              ['5 мс', 24300],
              ['200 мс', 28000],
            ] as const
          ).map(([v, at], i) => (
            <Show key={v} time={time} at={at}>
              <Text x={133 + 283 * i} y={393} size={50} color={i === 2 ? ink.red : ink.blue}>
                {v}
              </Text>
            </Show>
          ))}
          <Show time={time} at={29300}>
            <Text y={482} size={36}>
              Добавляем только Fetcher
            </Text>
          </Show>
          {[0, 1, 2, 3, 4].map((i) => (
            <Show time={time} at={29600 + i * 370} key={i}>
              <Icon name="server" x={131 + i * 147} y={578} scale={0.74} color={ink.green} />
            </Show>
          ))}
        </>
      )}
    </>
  );
}
