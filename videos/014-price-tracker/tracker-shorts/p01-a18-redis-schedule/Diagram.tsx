import React from 'react';
import {progress, easing} from '@channel/motion-v2';
import {Arrow, Text, Node, Grid, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  if (time < 9600)
    return (
      <>
        <Node x={178} y={123} name="server" label="Product Picker" />
        <Arrow x={262} y={123} toX={573} toY={123} time={time} at={700} />
        <Text y={84} color={ink.blue} size={32}>
          SELECT
        </Text>
        <Node x={660} y={123} name="db" label="Товары" />
        <Grid x={89} y={292} cols={24} rows={6} step={28} active={144} time={time} at={2090} />
        <Text y={542} size={44}>
          500 млн строк
        </Text>
        <Show time={time} at={4900}>
          <Text y={615} color={ink.quiet}>
            Запрос каждую минуту
          </Text>
        </Show>
      </>
    );
  // Hide the reserved job before the remaining rows shift up, then reinsert by score.
  const shift = progress(time, 26300, 26900, easing.transform);
  const visibility = 1 - progress(time, 25800, 26250) + progress(time, 27000, 27500);
  const again = time > 33600;
  return (
    <>
      <Text y={67} color={ink.blue} size={46}>
        Redis · Sorted Set
      </Text>
      <Text x={78} y={146} align="start" color={ink.quiet} size={32}>
        Товар
      </Text>
      <Text x={766} y={146} align="end" color={ink.quiet} size={32}>
        Следующая проверка
      </Text>
      {[42, 57, 84].map((id, i) => {
        const y = 219 + 90 * i + (i === 0 ? (time < 26600 ? 0 : 180) : -90 * shift);
        const active = i === 0 && time >= 19200;
        return (
          <Show at={10000 + 680 * i} time={time} key={id}>
            <g opacity={i === 0 ? visibility : 1}>
              {active && <rect x={56} y={y - 54} width={732} height={75} fill={ink.tint} />}
              <Text x={78} y={y} align="start" color={active ? ink.blue : ink.text}>
                № {id}
              </Text>
              <Text x={766} y={y} align="end">
                {i === 0 ? (time >= 26600 ? '12:02:00' : '12:00:00') : i === 1 ? '12:00:30' : '12:01:00'}
              </Text>
            </g>
          </Show>
        );
      })}
      <Show time={time} at={16600}>
        <Text y={518} color={ink.quiet} size={37}>
          {again
            ? '12:02 · срок снова наступил'
            : time > 30100
              ? 'Нет подтверждения'
              : time > 25800
                ? 'Сдвиг срока на 2 минуты'
                : 'Бюджет запросов доступен'}
        </Text>
      </Show>
      <Show time={time} at={20700}>
        <Text y={608} size={44} color={again ? ink.green : ink.blue}>
          {again ? '№ 42 можно забрать снова' : time > 30100 ? 'Обработчик упал' : 'Берём товар № 42'}
        </Text>
      </Show>
    </>
  );
}
