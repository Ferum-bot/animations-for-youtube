import React from 'react';
import {arrive} from '@channel/motion-v2';
import {Text, Icon, Grid, Trace, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  if (time < 6400)
    return (
      <>
        <Text y={78}>Проверяем цену каждый час</Text>
        <path d="M66 159V434H779" stroke={ink.line} strokeWidth={4} fill="none" />
        <Trace time={time} at={350} d="M67 198H318V355H576V273H771" ms={2300} />
        {Array.from({length: 12}, (_, i) => (
          <circle
            key={i}
            cx={68 + 62 * i}
            cy={i < 5 ? 198 : i < 9 ? 355 : 273}
            r={12 * arrive(time, 380 + i * 180)}
            fill={i === 0 || i === 5 || i === 9 ? ink.green : ink.blue}
            opacity={i === 0 || i === 5 || i === 9 ? 1 : 1 - arrive(time, 4500, 620)}
          />
        ))}
        <Text y={541} color={ink.green} size={49}>
          {time < 4650 ? '12 проверок' : 'Всего 3 записи'}
        </Text>
      </>
    );
  if (time < 20800)
    return (
      <>
        <Text y={80} size={46}>
          25 изменений за год
        </Text>
        {[0, 1, 2, 3, 4].map((i) => (
          <Show key={i} time={time} at={i === 0 ? 6500 : 9330 + 260 * i}>
            <Grid
              time={time}
              at={i === 0 ? 6500 : 9330 + 260 * i}
              x={48 + i * 154}
              y={135}
              cols={5}
              rows={5}
              step={28}
              active={25}
            />
          </Show>
        ))}
        <Show time={time} at={10500}>
          <Text y={342}>5 лет × 25 = 125 точек</Text>
        </Show>
        <Show time={time} at={12300}>
          <Text y={422}>× 500 млн товаров</Text>
        </Show>
        <Show time={time} at={14700}>
          <Text y={537} size={65} color={ink.blue}>
            62,5 млрд точек
          </Text>
        </Show>
        <Show time={time} at={19000}>
          <Text y={614}>× 8 байт</Text>
        </Show>
      </>
    );
  return (
    <>
      <Icon name="drive" x={422} y={124} scale={1.42} />
      <Show time={time} at={21500}>
        <Text y={324} size={94} color={ink.green}>
          500 ГБ
        </Text>
        <Text y={393} size={35}>
          Только изменения · без индексов
        </Text>
      </Show>
      <Trace time={time} at={24000} d="M62 453H783" color={ink.line} width={3} />
      <Show time={time} at={24900}>
        <Text y={539} size={48}>
          Каждый час — 175 ТБ
        </Text>
        <Text y={604} color={ink.quiet} size={31}>
          Та же модель за пять лет
        </Text>
      </Show>
    </>
  );
}
