import React from 'react';
import {Arrow, Text, Trace, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  const brief = time >= 17500;
  return (
    <>
      <Text y={75} size={48}>
        {brief ? 'Проверка каждые 30 минут' : 'Уведомить за час'}
      </Text>
      <path d="M92 138V453H763" stroke={ink.line} strokeWidth={4} fill="none" />
      {brief ? (
        <>
          <Trace time={time} at={17550} d="M92 198H206V366H648V198H763" ms={5500} />
          <Show time={time} at={21000}>
            <Text y={322} size={41} color={ink.green}>
              Скидка 20 минут
            </Text>
          </Show>
          {[92, 763].map((x, i) => (
            <Show time={time} at={22500 + 900 * i} key={x}>
              <circle cx={x} cy={198} r={13} fill={ink.red} />
              <Text x={x} y={509} size={33}>
                {i ? '12:30' : '12:00'}
              </Text>
            </Show>
          ))}
          <Trace time={time} at={24500} d="M95 198H761" color={ink.red} width={4} />
          <Show time={time} at={25100}>
            <Text y={617} color={ink.red} size={47}>
              Трекер не увидел скидку
            </Text>
          </Show>
        </>
      ) : (
        <>
          <Trace time={time} at={800} d="M92 191H422V365H763" ms={2900} />
          <Show time={time} at={3800}>
            <Text x={568} y={248} size={34}>
              Цена упала
            </Text>
            <Text x={568} y={301} color={ink.red} size={39}>
              −30%
            </Text>
          </Show>
          <Show time={time} at={9000}>
            <Text x={99} y={510} size={33}>
              00:00
            </Text>
            <Text x={741} y={510} size={33}>
              24:00
            </Text>
            <Text y={510} size={33}>
              12:00
            </Text>
          </Show>
          <Arrow time={time} at={11000} x={422} y={412} toX={756} toY={412} color={ink.red} />
          <Show time={time} at={11900}>
            <Text y={616} size={41} color={ink.red}>
              Ждать в среднем 12 часов
            </Text>
          </Show>
        </>
      )}
    </>
  );
}
