import React from 'react';
import {Text, Icon, Trace, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  if (time < 11200)
    return (
      <>
        <Text y={80} size={47}>
          Расширение № 42
        </Text>
        <Icon name="browser" x={422} y={200} scale={1.18} />
        {['Подтверждено', 'Опровергнуто'].map((s, i) => (
          <Show key={s} at={1470 + i * 1650} time={time}>
            <Text x={210 + i * 425} y={362} size={37}>
              {s}
            </Text>
            <Text x={210 + i * 425} y={482} size={94} color={i ? ink.red : ink.green}>
              {i ? 1 : time < 6680 ? 3 : 4}
            </Text>
          </Show>
        ))}
        <Show time={time} at={6310}>
          <Text y={605} size={36}>
            Один зачёт на товар за сутки
          </Text>
        </Show>
      </>
    );
  return (
    <>
      <Text y={77} size={50}>
        Оба правы в 100% случаев
      </Text>
      {[1, 100].map((n, i) => {
        const score = n / (n + 1.96 ** 2);
        const y = 170 + i * 193;
        return (
          <g key={n}>
            <Text x={50} align="start" y={y}>
              {n} из {n}
            </Text>
            <path d={'M53 ' + (y + 63) + 'H781'} stroke={ink.line} strokeWidth={33} />
            <Trace
              time={time}
              at={14400 + i * 950}
              d={'M53 ' + (y + 63) + 'h' + 728 * score}
              width={33}
              color={i ? ink.green : ink.blue}
            />
            <Show time={time} at={15000 + i * 950}>
              <Text x={781} align="end" y={y} size={51} color={i ? ink.green : ink.blue}>
                {Math.round(score * 100)}%
              </Text>
            </Show>
          </g>
        );
      })}
      <Show time={time} at={17000}>
        <Text y={542} size={39}>
          Нижняя граница интервала
        </Text>
        <Text y={609} color={ink.blue} size={45}>
          Уилсона · 95%
        </Text>
      </Show>
    </>
  );
}
