import React from 'react';
import {PresenterShort, type PresenterShortProps} from '@channel/motion-v2';

type Props = Omit<PresenterShortProps, 'camera' | 'presenter' | 'cover'> & {slug: string};

export function RedditPresenter({slug, ...props}: Props) {
  return <PresenterShort {...props} camera={{width: props.platform === 'shorts' ? 780 : 740, top: 40}}
    presenter={`generated/012-reddit-search/${slug}/presenter.mp4`}
    cover={{image: 'assets/012-reddit-search/vertical/reddit-cover.jpg', title: 'Поиск в Reddit'}}/>;
}
