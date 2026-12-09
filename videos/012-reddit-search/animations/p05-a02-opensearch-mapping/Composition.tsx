import React from 'react';
import {AbsoluteFill, Sequence, useVideoConfig} from 'remotion';
import {PresenterPreview, SceneStage, codeTheme, easing, mix, presence, progress,
  useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {ReportExcerpt} from '../../shared/ReportExcerpt';
import {cues, lines} from './mapping';

const media={photoSrc:'generated/012-reddit-search/opensearch-mapping.jpg',audioSrc:'generated/012-reddit-search/opensearch-mapping.wav'};
// Real Elastic Docs article captured at 756 CSS px. The rectangle follows the first sizing guideline.
// https://www.elastic.co/docs/deploy-manage/production-guidance/optimize-performance/size-shards
const article={
  label:'Elastic Docs   /   Size your Elasticsearch shards', assetName:'elastic-shard-size',
  width:756, height:1251, scrollFrom:0, scrollTo:378,
  passage:{x:34,y:615.6,width:344,height:26},
};
const articleStart=49133, articleEnd=56333;
const width=1820, viewHeight=946, row=39;
const keyOf=(line:string)=>line.match(/^\s*"([^"]+)":/)?.[1] ?? '';
const keys=lines.map(keyOf);

function Code({t}: {t:number}) {
  const cueIndex=cues.reduce((found,cue,i)=>t>=cue.at?i:found,0);
  const current=cues[cueIndex], previous=cues[Math.max(cueIndex-1,0)];
  if(!current || !previous) return null;
  const u=progress(t,current.at,current.at+560,easing.transform);
  // Follow the same document throughout: a field stays in its original line as the camera moves.
  const camera=(fields:readonly string[]|undefined)=>{
    if(!fields) return {zoom:1,top:0};
    const first=keys.findIndex(key=>fields.includes(key));
    const zoom=1.38;
    const top=Math.max(0, Math.min(row*first*zoom-245, row*lines.length*zoom+32-viewHeight));
    return {zoom,top};
  };
  const old=camera(previous.keys),next=camera(current.keys);
  const zoom=mix(old.zoom,next.zoom,u),top=mix(old.top,next.top,u);
  return <g transform="translate(90 70)">
    <rect width={width} height={1272} fill={codeTheme.surface} stroke={codeTheme.line} strokeWidth={4}/>
    <text x={44} y={65} fontSize={44} fill={codeTheme.text} fontWeight={740}>Маппинг OpenSearch</text>
    <text x={width-42} y={62} textAnchor="end" fontFamily={codeTheme.fontMono} fontSize={32} fill={codeTheme.keyword}>PUT posts-v1</text>
    <path d={`M0 94 H${width}`} stroke={codeTheme.divider} strokeWidth={2}/>
    <svg x={3} y={97} width={width-6} height={viewHeight} overflow="hidden">
      <g transform={`translate(0 ${12-top}) scale(${zoom})`}>
        {lines.map((line,i)=>{
          const key=keys[i] ?? '';
          const strength=mix(previous.keys?.includes(key)?1:0,current.keys?.includes(key)?1:0,u);
          const parts=line.split(/("(?:[^"\\]|\\.)*"|\b\d+\b)/g);
          return <g key={i} transform={`translate(0 ${i*row})`} fontFamily={codeTheme.fontMono}>
            <rect width={width/zoom} height={row} fill={codeTheme.selection} opacity={strength}/>
            <rect width={5} height={row} fill={codeTheme.keyword} opacity={strength}/>
            <text x={63} y={29} textAnchor="end" fontSize={20} fill={codeTheme.lineNumber}>{i+1}</text>
            <text x={88} y={29} fontSize={28} xmlSpace="preserve" style={{whiteSpace:'pre'}}>
              {parts.map((part,j)=><tspan key={j} fill={part.startsWith('"')
                ? parts[j+1]?.trimStart().startsWith(':')?codeTheme.keyword:codeTheme.string
                :codeTheme.text}>{part}</tspan>)}
            </text>
          </g>;
        })}
      </g>
    </svg>
    <path d={`M0 1052 H${width}`} stroke={codeTheme.divider} strokeWidth={2}/>
    <g opacity={cueIndex===0?1:progress(t,current.at,current.at+270)}>
      <text x={46} y={1131} fontSize={39} fontWeight={720} fill={codeTheme.text}>{current.note}</text>
      <text x={46} y={1205} fontSize={34} fill={codeTheme.function}>{current.example}</text>
      {current.keys?.includes('post_id') && <text x={770} y={1205} fill={codeTheme.text} fontSize={32}
        opacity={progress(t,77700,78200)}>повторный PUT → тот же документ t3_abc</text>}
    </g>
  </g>;
}

const Composition: React.FC<PreviewProps> = (props)=>{
  const {timeMs,endMs}=useSceneTime(),{fps}=useVideoConfig();
  const articleVisible=presence(timeMs,articleStart,articleEnd,380);
  return <AbsoluteFill>
    <PresenterPreview {...props} media={media}/>
    <SceneStage label="Маппинг индекса posts-v1" opacity={presence(timeMs,0,endMs,400)*(1-articleVisible)}>
      <Code t={timeMs}/>
    </SceneStage>
    <Sequence from={Math.round(articleStart*fps/1000)} durationInFrames={Math.round((articleEnd-articleStart)*fps/1000)}
      name="Elastic Docs · 10–50 ГБ на шард">
      <ReportExcerpt report={article} previewBackground="transparent" withAudio={false}/>
    </Sequence>
  </AbsoluteFill>;
};
export default Composition;
