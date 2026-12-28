import React from 'react';
import {arrive, SourceImage} from '@channel/motion-v2';
import {Text, Icon, Grid, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  const wb = time >= 5680;
  const start = wb ? 5680 : 0;
  const image = wb ? 'selsup-wb' : 'amazon-demand';
  const y = wb ? 695 : 803;
  const lines = wb
    ? ([
        [17, 681, 754],
        [17, 712, 664],
      ] as const)
    : ([
        [652, 775, 173],
        [14, 807, 752],
      ] as const);
  if (time < 13000)
    return (
      <>
        <Text y={60} size={32} color={ink.quiet}>
          {wb ? 'SelSup  ·  500 крупнейших ниш WB' : 'Marketplace Pulse  ·  Amazon'}
        </Text>
        <svg x={22} y={95} width={801} height={201} viewBox={'0 ' + (y - 96) + ' 826 205'} overflow="hidden">
          <SourceImage
            src={'assets/014-price-tracker/' + image + '.webp'}
            x={0}
            y={0}
            width={wb ? 826 : 840}
            height={wb ? 1800 : 1650}
          />
          {lines.map(([x, top, w], i) => (
            <rect
              key={i}
              x={x}
              y={top}
              width={w * arrive(time, start + 450 + i * 450, 590)}
              height={26}
              fill={ink.blue}
              opacity={0.22}
            />
          ))}
        </svg>
        {wb ? (
          <Grid
            time={time}
            at={9930}
            x={62}
            y={333}
            cols={10}
            rows={10}
            step={30}
            active={1}
            color={ink.green}
          />
        ) : (
          <Icon x={201} y={461} name="shirt" scale={1.85} fill={ink.tint} />
        )}
        <Text x={589} y={382} size={39}>
          {wb ? '198,3 млн карточек' : '50 млн футболок'}
        </Text>
        <Show time={time} at={wb ? 8860 : 2010}>
          <Text x={589} y={480} color={ink.blue} size={58}>
            {wb ? '2,09 млн' : '5 тысяч'}
          </Text>
          <Text x={589} y={544} size={35}>
            {wb ? 'с заказами' : 'дают больше'}
          </Text>
          <Text x={589} y={602} size={wb ? 48 : 34} color={ink.green}>
            {wb ? '≈ 1%' : 'половины продаж'}
          </Text>
        </Show>
      </>
    );
  return (
    <>
      <Grid
        time={time}
        at={11800}
        x={225}
        y={20}
        cols={10}
        rows={10}
        step={40}
        active={1}
        color={ink.green}
      />
      <Text y={497} size={48}>
        Где есть спрос?
      </Text>
      <Show time={time} at={17500}>
        <Text y={589} color={ink.blue}>
          Остальное проверяем реже
        </Text>
      </Show>
    </>
  );
}
