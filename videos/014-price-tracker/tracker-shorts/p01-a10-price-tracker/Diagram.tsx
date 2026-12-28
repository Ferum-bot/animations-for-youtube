import React from 'react';
import {Arrow, Text, Node, Trace, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  if (time < 19800)
    return (
      <>
        <Node name="browser" x={143} y={131} label="Сайт" />
        <Show time={time} at={1700}>
          <Text x={510} y={145} color={ink.blue} size={40}>
            shop.ru/product/42
          </Text>
        </Show>
        <Trace time={time} at={4600} d="M313 171h147 M650 171h82" />
        <Show time={time} at={5700}>
          <Text x={386} y={239} size={31}>
            Площадка
          </Text>
          <Text x={692} y={239} size={31}>
            Товар
          </Text>
        </Show>
        <Show time={time} at={8010}>
          <Text y={359} size={51}>
            product_id = 42
          </Text>
        </Show>
        <Show time={time} at={11200}>
          <Text y={463} color={ink.green}>
            История и подписка
          </Text>
        </Show>
        <Show time={time} at={14600}>
          <Text y={561} color={ink.quiet} size={35}>
            Если товар новый
          </Text>
          <Text y={624}>Каталог → очередь проверки</Text>
        </Show>
      </>
    );
  return (
    <>
      <Node name="server" x={163} y={92} label="Price Fetcher" />
      <Show time={time} at={23600}>
        <Node name="browser" x={677} y={92} label="Магазин" />
      </Show>
      <Arrow time={time} at={22800} x={254} y={68} toX={586} toY={68} />
      <Arrow time={time} at={24500} x={586} y={132} toX={254} toY={132} color={ink.green} />
      <Show time={time} at={25100}>
        <Text y={202} color={ink.green} size={35}>
          2 490 ₽
        </Text>
      </Show>
      <Show time={time} at={26200}>
        <Text y={296} color={ink.blue}>
          Price Service
        </Text>
      </Show>
      {['Current Prices', 'Price History'].map((s, i) => (
        <Show key={s} time={time} at={29100 + i * 2700}>
          <Node name="db" x={214 + 418 * i} y={409} label={s} scale={0.8} />
        </Show>
      ))}
      <Show time={time} at={30600}>
        <Text x={214} y={596} size={43}>
          2 490 ₽
        </Text>
      </Show>
      <Trace time={time} at={33600} d="M472 567H578V604H675V570H790" color={ink.green} ms={1450} />
    </>
  );
}
