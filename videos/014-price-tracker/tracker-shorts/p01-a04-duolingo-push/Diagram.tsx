import React from 'react';
import {arrive, progress, easing, SourceImage} from '@channel/motion-v2';
import {Arrow, Text, Node, Grid, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  if (time < 19300)
    return (
      <>
        <Text y={65} size={53} color={ink.blue}>
          1 млн подписчиков
        </Text>
        <Grid time={time} at={600} cols={20} rows={5} x={125} y={114} step={30} active={100} />
        <Show time={time} at={4350}>
          <Text y={329}>{time < 12400 ? '1 000 пакетов по 1 000' : 'Kafka · топик для пушей'}</Text>
        </Show>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Arrow time={time} at={8800 + i * 320} x={169 + i * 253} y={366} toX={169 + i * 253} toY={437} />
            {[0, 1, 2].map((batch) => {
              const at = 12400 + i * 400 + batch * 1200;
              if (time < at || time > at + 1050) return null;
              const u = progress(time, at, at + 1050, easing.transform);
              return (
                <rect
                  key={batch}
                  x={157 + i * 253}
                  y={347 + 86 * u}
                  width={24}
                  height={21}
                  fill={ink.blue}
                  stroke={ink.white}
                  strokeWidth={3}
                />
              );
            })}
            <Show time={time} at={10600 + i * 500}>
              <Node
                name="server"
                x={169 + i * 253}
                y={517}
                label={'Воркер ' + (i + 1)}
                color={time > 15700 ? ink.green : ink.blue}
              />
            </Show>
          </g>
        ))}
      </>
    );
  return (
    <>
      <Text y={50} size={33} color={ink.quiet}>
        Duolingo · Super Bowl · InfoQ
      </Text>
      <svg x={22} y={82} width={801} height={204} viewBox="0 0 1416 360" overflow="hidden">
        <SourceImage
          src="assets/014-price-tracker/duolingo-headline.webp"
          x={0}
          y={0}
          width={1416}
          height={872}
        />
        <rect x={683} y={80} width={220 * arrive(time, 22100)} height={42} fill={ink.blue} opacity={0.22} />
      </svg>
      <Show time={time} at={21800}>
        <Text y={367} size={65}>
          4 млн пушей
        </Text>
      </Show>
      <Show time={time} at={24000}>
        <Text y={455} size={54} color={ink.green}>
          95% за 3,9 секунды
        </Text>
        <Text y={513} size={34}>
          переданы Apple и Google
        </Text>
      </Show>
      <Show time={time} at={28700}>
        <Text y={619} size={45} color={ink.blue}>
          5 000 обработчиков
        </Text>
      </Show>
    </>
  );
}
