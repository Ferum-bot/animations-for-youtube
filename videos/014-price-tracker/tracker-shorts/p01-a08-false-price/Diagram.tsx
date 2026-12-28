import React from 'react';
import {Arrow, Text, Node, Icon, Trace, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  const verified = time >= 18000;
  const low = time >= 11000;
  return (
    <>
      <Node name="browser" x={153} y={117} label="Расширение" />
      <Arrow x={245} y={117} toX={605} toY={117} time={time} at={4800} color={low ? ink.red : ink.blue} />
      <Show time={time} at={4900}>
        <Node name="server" x={699} y={117} label="API" />
        <Text y={77} color={low ? ink.red : ink.blue} size={43}>
          {low ? '1 ₽' : '2 490 ₽'}
        </Text>
      </Show>
      {time < 4800 ? (
        <Show time={time} at={1800}>
          <Icon name="lock" x={422} y={352} scale={1.25} />
          <Icon name="cross" x={460} y={329} color={ink.red} scale={0.65} />
          <Text y={525}>Ключ виден в клиентском коде</Text>
        </Show>
      ) : (
        <>
          <Show time={time} at={7700}>
            <Text y={332} size={40} color={ink.quiet}>
              {verified ? 'Получено наблюдение' : 'История цены'}
            </Text>
            <path d="M84 411H290V387H466V402H646" stroke={ink.blue} strokeWidth={6} fill="none" />
            {!verified && <Trace time={time} at={11100} d="M646 402H715V532" color={ink.red} />}
            {verified && <Icon name="lock" x={700} y={400} scale={0.59} color={ink.green} />}
          </Show>
          <Show time={time} at={14200}>
            <Text y={606} color={verified ? ink.green : ink.red} size={41}>
              {time >= 23100
                ? 'Observation Validator'
                : verified
                  ? 'На графике только проверенные цены'
                  : 'Верить цене в 1 ₽?'}
            </Text>
          </Show>
        </>
      )}
    </>
  );
}
