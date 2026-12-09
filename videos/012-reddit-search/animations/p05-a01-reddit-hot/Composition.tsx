import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  CodeEditor, PresenterPreview, SceneStage, codeTheme, editorLayout, presence, progress,
  useSceneTime, type PreviewProps,
} from '@channel/motion-v2';

const media = {
  photoSrc: 'generated/012-reddit-search/reddit-hot.jpg',
  audioSrc: 'generated/012-reddit-search/reddit-hot.wav',
};

// The five lines on page 26, with sign written as an equivalent expression.
const formula = [
  {field: 'score', text: 'score   = ups - downs'},
  {field: 'order', text: 'order   = log10(max(abs(score), 1))'},
  {field: 'sign', text: 'sign    = signum(score)'},
  {field: 'seconds', text: 'seconds = created_at_unix - 1134028003'},
  {field: 'hot', text: 'hot     = round(sign * order + seconds / 45000, 7)'},
] as const;
type Field = typeof formula[number]['field'];

// Local milliseconds, starting at CapCut 00:37:07:25.
const cues: readonly (readonly [number, Field])[] = [
  [5480,'score'], [6040,'order'], [6620,'sign'], [7120,'seconds'], [8980,'hot'],
  [10085,'order'], [20925,'sign'], [26965,'seconds'], [34665,'hot'],
];
const scale=1.16;
const width=editorLayout.widths.standard*scale;
const left=140;
const listHeight=(editorLayout.firstBaseline+(formula.length-1)*editorLayout.lineHeight
  +editorLayout.bottomPadding+editorLayout.focusReserve)*scale;
const editorTop=(1440-listHeight)/2-66;
const exampleTop=editorTop+listHeight+2;

function LogExample({t}: {t:number}) {
  const values=[
    {score:'10', order:1, at:11665},
    {score:'100', order:2, at:13400},
    {score:'1 000', order:3, at:14645},
  ];
  return <g>
    <text x={72} y={71} fontSize={34}>Голоса</text>
    <text x={72} y={142} fontSize={34} fontFamily={codeTheme.fontMono}>order</text>
    {values.map(({score,order,at},i)=>{
      const x=465+i*445;
      const show=progress(t,at,at+330);
      return <g key={score} opacity={show}>
        {i>0 && <g stroke={codeTheme.line} fill="none" strokeWidth={3}>
          <path d={`M${x-300} 58 h180 m-11 -7 l11 7 -11 7`}/>
        </g>}
        <text x={x} y={74} textAnchor="middle" fontSize={49} fontWeight={740}>{score}</text>
        <text x={x} y={144} textAnchor="middle" fontFamily={codeTheme.fontMono} fontSize={43}
          fill={codeTheme.function}>{order}</text>
      </g>;
    })}
  </g>;
}

function Examples({t}: {t:number}) {
  const log=presence(t,11665,20925,260);
  const sign=presence(t,20925,26965,260);
  const seconds=presence(t,26965,34665,260);
  const visibility=Math.max(log,sign,seconds);
  if (!visibility) return null;
  return <g transform={`translate(${left} ${exampleTop})`} fill={codeTheme.text}>
    <rect width={width} height={180} fill={codeTheme.surface} stroke={codeTheme.line} strokeWidth={3} opacity={visibility}/>
    <g opacity={log}><LogExample t={t}/></g>
    <g opacity={sign}>
      <text x={72} y={64} fontSize={32}>Вклад голосов при одинаковом времени публикации</text>
      <text x={72} y={137} fontFamily={codeTheme.fontMono} fontSize={46}>score = −100 → −2</text>
      <text x={927} y={137} fontFamily={codeTheme.fontMono} fontSize={46}>score = 0 → 0</text>
    </g>
    <g opacity={seconds}>
      <text x={72} y={69} fontSize={36}>8 декабря 2005</text>
      <path d="M412 56 H785 m-13 -8 l13 8 -13 8" stroke={codeTheme.function} strokeWidth={4} fill="none"/>
      <text x={830} y={69} fontSize={36} fontWeight={700}>Публикация поста</text>
      <text x={72} y={143} fontSize={39} fill={codeTheme.function} opacity={progress(t,32185,32500)}>
        На 12,5 часа позже → +1 к hot
      </text>
    </g>
  </g>;
}

const Composition: React.FC<PreviewProps> = (props) => {
  const {timeMs:t,endMs}=useSceneTime();
  const focus=(field:Field)=>Math.max(0,...cues.map(([start,name],i)=>{
    if (name!==field) return 0;
    const stop=cues[i+1]?.[0] ?? endMs+1;
    return progress(t,start,start+160)*(1-progress(t,stop,stop+160));
  }));
  const opacity=presence(t,0,endMs,340);
  return <AbsoluteFill>
    <PresenterPreview {...props} media={media}/>
    <SceneStage label="Формула Reddit Hot" opacity={opacity}>
      <g transform={`translate(0 ${12*(1-opacity)})`}>
        <rect x={left} y={editorTop-91} width={width} height={91} fill={codeTheme.surface} stroke={codeTheme.line} strokeWidth={3}/>
        <text x={left+44} y={editorTop-27} fontSize={45} fontWeight={750} fill={codeTheme.text}>Сортировка Reddit Hot</text>
        <g transform={`translate(${left-(2560-width)/2} -66)`}>
          <CodeEditor layout="standard" language="properties" lines={formula} scale={scale} fieldStrength={focus}/>
        </g>
        <Examples t={t}/>
      </g>
    </SceneStage>
  </AbsoluteFill>;
};
export default Composition;
