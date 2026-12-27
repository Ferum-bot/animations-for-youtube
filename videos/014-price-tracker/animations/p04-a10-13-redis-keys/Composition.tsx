import React from 'react';
import {CodeEditor, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Insert} from '../../shared/Insert';
import {shift} from '../../shared/Sql';

const keys = [
  {text: '# Очередь уровня A · время следующей проверки', field: null},
  {text: 'due:wb:A                 product_id → next_check_at', field: 'due'},
  {text: '', field: null},
  {text: '# Бюджет запросов · доступные токены', field: null},
  {text: 'tokens:wb:proxy_group    available_tokens', field: 'tokens'},
  {text: 'tokens:wb                available_tokens', field: 'tokens'},
] as const;

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  const focus = (field: 'due' | 'tokens') => field === 'due'
    ? shift(ms, 1200) - shift(ms, 3700) : shift(ms, 3700) - shift(ms, 6880);
  return <Insert {...props} mediaName="13-redis-keys" label="Redis — сроки проверки и бюджет запросов">
    <g transform="translate(-272 0)">
      <CodeEditor layout="standard" language="properties" scale={1.22} lines={keys} fieldStrength={focus}/>
    </g>
  </Insert>;
};
export default Composition;
