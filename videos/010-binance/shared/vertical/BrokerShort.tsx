import React from 'react';
import {PresenterShort, type PresenterShortProps, type VerticalStory} from '@channel/motion-v2';
export type {Platform, BoardProps} from '@channel/motion-v2';

type BrokerProps = Pick<PresenterShortProps, 'platform' | 'cuts' | 'Board'> & {
  story: VerticalStory & {readonly slug: string};
};

export function BrokerShort(props: BrokerProps) {
  return <PresenterShort {...props} presenter={`generated/010-binance/${props.story.slug}/presenter.mp4`}
    cover={{image: 'assets/010-binance/vertical/binance-youtube.png', title: 'Проектируем свой Binance',
      imageStyle: {position:'absolute',width:'106.19%',left:'-4.05%',top:'-3.39%'}}}/>;
}
