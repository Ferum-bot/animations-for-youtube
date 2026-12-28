import React from 'react';
import {Arrow, Text, Node, Grid, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  const fast = time >= 23200;
  if (fast)
    return (
      <>
        <Text y={92} size={49}>
          Изменилась цена
        </Text>
        <Text y={186} color={ink.blue}>
          Товар № 42 · 2 490 ₽
        </Text>
        <Arrow time={time} at={23600} x={422} y={218} toX={422} toY={296} />
        <Show time={time} at={24000}>
          <Node name="db" x={422} y={380} label="Индекс по товару и порогу" />
        </Show>
        <Show time={time} at={25200}>
          <Text y={611} color={ink.green} size={41}>
            Только нужные подписки
          </Text>
        </Show>
      </>
    );
  return (
    <>
      <Node name="db" x={169} y={101} label="Подписки" />
      <Show time={time} at={1950}>
        <Node name="db" x={680} y={101} label="Цены" />
        <Text y={112} color={ink.blue}>
          JOIN
        </Text>
      </Show>
      <Grid
        x={56}
        y={268}
        cols={25}
        rows={4}
        step={30}
        active={time < 12200 ? 100 : 2}
        color={time < 12200 ? ink.blue : ink.green}
        time={time}
        at={2740}
      />
      <Text y={457} size={39}>
        {time < 12200 ? '50 млн подписок' : '2% изменившихся товаров'}
      </Text>
      <Show time={time} at={7500}>
        <Text y={534} size={41} color={ink.green}>
          {time < 12200 ? '400 × 300 с = 120 000 изменений' : '120 000 × 2% ≈ 2 400 товаров'}
        </Text>
      </Show>
      <Show time={time} at={16600}>
        <Text y={622} color={ink.red} size={41}>
          А cron проверяет все 50 млн
        </Text>
      </Show>
    </>
  );
}
