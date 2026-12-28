import React from 'react';
import {Arrow, Text, Icon, Trace, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  const people = [
    {x: 146, at: 800, why: 'Без входа', price: '3 000 ₽'},
    {x: 423, at: 5440, why: 'Скидка 10%', price: '2 700 ₽'},
    {x: 695, at: 11700, why: 'По карте', price: '2 500 ₽'},
  ];
  return (
    <>
      <Icon name="shirt" x={422} y={121} scale={1.56} fill={ink.tint} />
      {people.map(({x, at, why, price}, i) => (
        <Show time={time} at={at} key={why}>
          <Arrow x={371 + i * 51} y={226} toX={x} toY={323} time={time} at={at} />
          <Icon name="user" x={x} y={405} color={i === 0 ? ink.blue : ink.quiet} />
          <Text x={x} y={524} size={34}>
            {why}
          </Text>
          <Show time={time} at={at + 610}>
            <Text x={x} y={598} size={48} color={i === 0 ? ink.blue : ink.green}>
              {price}
            </Text>
          </Show>
        </Show>
      ))}
      <Trace time={time} at={2900} d="M53 619q89 -7 185 0" />
      <Show time={time} at={14200}>
        <Text x={624} align="start" y={92} size={30} color={ink.quiet}>
          Ещё влияют
        </Text>
        <Text x={624} align="start" y={136} size={30}>
          регион и
        </Text>
        <Text x={624} align="start" y={180} size={30}>
          доставка
        </Text>
      </Show>
    </>
  );
}
