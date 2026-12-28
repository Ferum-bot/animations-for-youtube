import React from 'react';
import {Arrow, Text, Node, Grid, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  const many = time >= 10600;
  if (time < 14600)
    return (
      <>
        <Text y={71} size={46}>
          {many ? '500 млн товаров' : 'Временные ряды'}
        </Text>
        <Text y={142} color={ink.quiet} size={33}>
          {many ? 'Короткая история на каждый товар' : 'TimescaleDB · InfluxDB'}
        </Text>
        {Array.from({length: many ? 9 : 4}, (_, i) => (
          <Show key={i} time={time} at={many ? 10600 + i * 150 : 420 + i * 380}>
            <Text x={37} align="start" y={229 + i * (many ? 46 : 96)} size={31}>
              {many ? 'Товар' : 'Датчик'} {i + 1}
            </Text>
            <Grid
              time={time}
              at={many ? 10700 + i * 160 : 850 + i * 370}
              x={219}
              y={205 + i * (many ? 46 : 96)}
              cols={many ? 3 + (i % 5) : 22}
              rows={1}
              step={26}
              active={22}
              color={many ? ink.green : ink.blue}
            />
          </Show>
        ))}
        {!many && (
          <Show time={time} at={6900}>
            <Text y={615}>Измерение каждую секунду</Text>
          </Show>
        )}
      </>
    );
  return (
    <>
      <Text y={74} size={52} color={ink.blue}>
        ScyllaDB / Cassandra
      </Text>
      <Show time={time} at={15800}>
        <Text y={167}>Ключ партиции — товар</Text>
      </Show>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Arrow time={time} at={17400 + 490 * i} x={357 + 65 * i} y={213} toX={157 + 265 * i} toY={316} />
          <Show time={time} at={18000 + 490 * i}>
            <Node name="db" x={157 + 265 * i} y={402} label={'Узел ' + (i + 1)} />
          </Show>
          <Show time={time} at={22000 + i * 440}>
            <Grid
              time={time}
              at={22600 + i * 450}
              x={63 + i * 265}
              y={560}
              cols={7}
              rows={1}
              step={28}
              active={7}
              color={ink.green}
            />
          </Show>
        </g>
      ))}
    </>
  );
}
