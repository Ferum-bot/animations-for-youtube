import React from 'react';
import {Arrow, Text, Node, Icon, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  const boundary = time > 11900;
  return (
    <>
      <Text y={65} size={46} color={ink.blue}>
        Price Service
      </Text>
      <rect
        x={121}
        width={604}
        y={108}
        height={boundary ? 355 : 239}
        stroke={ink.blue}
        strokeWidth={4}
        strokeDasharray="12 10"
        fill="none"
      />
      <Node name="db" x={422} y={196} label="История цен" />
      {boundary ? (
        <>
          {['Consumer', 'Producer'].map((s, i) => (
            <Show key={s} at={12800 + i * 1600} time={time}>
              <Icon name="server" scale={0.5} x={253 + i * 340} y={366} />
              <Text size={30} x={253 + i * 340} y={433}>
                {s}
              </Text>
            </Show>
          ))}
          <Show time={time} at={16500}>
            <Text y={532} color={ink.green} size={38}>
              Два процесса, один владелец
            </Text>
          </Show>
          <Show time={time} at={22600}>
            <Text y={619} size={37}>
              Другие сервисы → API
            </Text>
          </Show>
        </>
      ) : (
        <>
          <Show time={time} at={3200}>
            <Node name="server" x={422} y={505} label="Сервис подписок" color={ink.quiet} />
          </Show>
          <Arrow time={time} at={5540} x={422} y={437} toX={422} toY={321} color={ink.red} />
          <Show time={time} at={7040}>
            <Icon x={422} y={382} name="cross" color={ink.red} scale={0.59} />
            <Text x={604} y={409} color={ink.red} size={31}>
              Прямой SQL
            </Text>
          </Show>
        </>
      )}
    </>
  );
}
