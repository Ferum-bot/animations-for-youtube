import React from 'react';
import {Arrow, Text, Node, Icon, Grid, Trace, Show, ink, type Moment} from '../../shared/vertical/Drawing';

export function Diagram({time}: Moment) {
  const clean = time > 19900;
  const edit = time > 11900 && !clean;
  return (
    <>
      <Node name="server" x={160} y={127} label="Цены" color={edit ? ink.red : ink.blue} />
      <Node name="mail" x={669} y={127} label="Уведомления" color={edit ? ink.red : ink.blue} />
      {clean ? (
        <>
          <Arrow time={time} at={20000} x={245} y={127} toX={332} toY={127} />
          <Grid time={time} at={20300} cols={4} rows={1} x={353} y={110} step={36} active={4} />
          <Arrow time={time} at={20750} x={509} y={127} toX={586} toY={127} />
          <Text y={75} size={32}>
            Kafka
          </Text>
          <Arrow time={time} at={28700} x={422} y={171} toX={422} toY={316} color={ink.green} />
          <Show time={time} at={29100}>
            <Node name="browser" x={422} y={397} label="Аналитика" color={ink.green} />
          </Show>
          <Show time={time} at={21600}>
            <Text y={608} color={ink.green}>
              Код старых сервисов не менялся
            </Text>
          </Show>
        </>
      ) : (
        <>
          <Arrow time={time} at={300} x={251} y={127} toX={576} toY={127} />
          <Show time={time} at={2750}>
            <Node name="browser" x={422} y={385} label="Новая функция" color={edit ? ink.red : ink.green} />
          </Show>
          <Trace
            time={time}
            at={11300}
            d="M355 343Q151 354 151 254M490 343Q673 354 673 254"
            color={ink.red}
          />
          {edit &&
            [160, 669].map((x) => (
              <Show time={time} at={13900} key={x}>
                <Icon name="cross" x={x + 71} y={82} scale={0.6} color={ink.red} />
              </Show>
            ))}
          <Show time={time} at={5100}>
            <Text y={608} color={edit ? ink.red : ink.green}>
              {edit ? 'Правки затронули оба сервиса' : 'Как добавить её отдельно?'}
            </Text>
          </Show>
        </>
      )}
    </>
  );
}
