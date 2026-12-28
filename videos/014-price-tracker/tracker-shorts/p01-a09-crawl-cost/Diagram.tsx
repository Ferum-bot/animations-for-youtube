import React from 'react';
import {Text, Icon, Trace, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  const rates = [
    ['Amazon API', 'Не хватит квоты', 6400],
    ['Keepa', '≈ 385 тыс. €', 8500],
    ['Сервис сбора', '0,9–22,5 млн $', 9640],
    ['Свой краулер', '4–16 млн $', 10600],
  ] as const;
  if (time < 12200)
    return (
      <>
        <Text y={80} size={48}>
          500 млн товаров каждый день
        </Text>
        <Text y={152} color={ink.blue} size={51}>
          15 млрд запросов за 30 дней
        </Text>
        <Trace time={time} at={3100} d="M33 207H812" color={ink.line} width={3} />
        <Show time={time} at={3690}>
          <Text x={37} align="start" y={261} color={ink.quiet} size={34}>
            Способ
          </Text>
          <Text x={807} align="end" y={261} color={ink.quiet} size={34}>
            Оценка за месяц
          </Text>
        </Show>
        {rates.map(([title, cost, at], i) => (
          <Show key={title} time={time} at={at - 650}>
            <Text x={37} y={333 + i * 74} align="start">
              {title}
            </Text>
            <Text x={807} y={333 + i * 74} align="end" color={ink.blue}>
              {cost}
            </Text>
          </Show>
        ))}
        <Show time={time} at={9500}>
          <Text y={629} size={30} color={ink.quiet}>
            Для своего краулера учитываем только трафик
          </Text>
        </Show>
      </>
    );
  return (
    <>
      <Text y={68} color={ink.blue} size={47}>
        Один запрос к категории
      </Text>
      <path d="M57 117H787V537H57ZM57 178H787" fill={ink.white} stroke={ink.quiet} strokeWidth={4} />
      <Text y={159} size={31}>
        Футболки
      </Text>
      {Array.from({length: 10}, (_, i) => (
        <Show key={i} time={time} at={12900 + i * 375}>
          <Icon
            x={133 + 145 * (i % 5)}
            y={251 + 165 * Math.floor(i / 5)}
            name="shirt"
            scale={0.61}
            fill={i % 3 === 0 ? ink.tint : ink.white}
          />
          <Text x={133 + 145 * (i % 5)} y={329 + 165 * Math.floor(i / 5)} size={27}>
            {990 + 100 * i} ₽
          </Text>
        </Show>
      ))}
      <Show time={time} at={20750}>
        <Text y={622} color={ink.green} size={46}>
          Сразу десятки цен
        </Text>
      </Show>
    </>
  );
}
