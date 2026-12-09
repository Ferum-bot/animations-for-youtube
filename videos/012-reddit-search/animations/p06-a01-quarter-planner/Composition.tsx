import React from 'react';
import {AbsoluteFill} from 'remotion';
import {PresenterPreview, SceneStage, SourceImage, codeTheme, easing, getV2Theme, mix,
  presence, progress, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {amber, blue, ink, page, quiet} from '../../shared/engine/Drawing';

const media={
  photoSrc:'generated/012-reddit-search/quarter-planner.jpg',
  audioSrc:'generated/012-reddit-search/quarter-planner.wav',
};
const mono=codeTheme.fontMono;
const accent=getV2Theme('signal').primary;
const width=1824, height=610;
const move=(t:number,at:number,duration:number)=>progress(t,at,at+duration,easing.transform);

function Quarter({x, index, subtitle, color, strength}: {
  x:number; index:string; subtitle:string; color:string; strength:number;
}) {
  return <g transform={`translate(${x} 171)`}>
    <rect width={680} height={134} rx={10} fill={page} stroke={codeTheme.divider} strokeWidth={2}/>
    <rect width={680} height={134} rx={10} fill={color} fillOpacity={0.065*strength}
      stroke={color} strokeWidth={3} strokeOpacity={strength}/>
    <text x={36} y={57} fontFamily={mono} fontWeight={650} fontSize={39} fill={ink}>{index}</text>
    <text x={36} y={106} fontSize={30} fill={quiet}>{subtitle}</text>
  </g>;
}

// One slot is one returned post. In the second example the first ten stay in place.
function Planner({t}: {t:number}) {
  const quarters=move(t,480,520);
  const latest=move(t,3980,530);
  const fill=move(t,8680,1200);
  const alternative=move(t,18100,730);
  const next=move(t,20500,600);
  const older=15*move(t,21200,1100);
  const recent=mix(25*fill,10,alternative);
  const total=Math.round(recent+older);
  const rail=move(t,1100,520);
  const complete=presence(t,14980,18100,300)+move(t,22300,270);
  return <g>
    <text x={57} y={85} fontSize={55} fontWeight={750} fill={ink}>Поиск по кварталам</text>
    <text x={width-58} y={83} fontFamily={mono} textAnchor="end" fontSize={41} fill={blue}>
      <tspan>rust</tspan><tspan dx={36} fill={quiet}>sort=new</tspan>
    </text>
    <path d={`M54 120 H${width-54}`} stroke={codeTheme.divider} strokeWidth={2}/>
    <g opacity={quarters}>
      <Quarter x={60} index="posts-2026-q4" color={blue} strength={latest}
        subtitle={t<8680?'Последний квартал':`Найдено: ${Math.round(recent)}`}/>
      <g opacity={0.46+0.54*next}>
        <Quarter x={1084} index="posts-2026-q3" color={amber} strength={next}
          subtitle={t<20500?'Предыдущий квартал':`Добираем: ${Math.round(older)}`}/>
      </g>
      <path d="M759 238 H1066" pathLength={1} stroke={amber} strokeWidth={5} fill="none"
        strokeDasharray={1} strokeDashoffset={1-next} opacity={next}/>
      <path d="M1047 226 L1066 238 L1047 250" fill="none" stroke={amber} strokeWidth={5} opacity={move(t,20960,160)}/>
    </g>
    <g opacity={rail}>
      <text x={60} y={410} fontSize={38} fontWeight={680} fill={ink}>Первая страница</text>
      <text x={width-60} y={410} textAnchor="end" fontFamily={mono} fontSize={39} fill={ink}>{total} / 25</text>
      {Array.from({length:25},(_,i)=>{
        const blueFill=Math.max(0,Math.min(1,recent-i));
        const goldFill=i>=10?Math.max(0,Math.min(1,older-(i-10))):0;
        const x=60+i*68.5;
        return <g key={i}>
          <rect x={x} y={443} width={58} height={47} rx={4} fill={codeTheme.gutter}/>
          <rect x={x} y={443} width={58*blueFill} height={47} rx={4} fill={blue}/>
          <rect x={x} y={443} width={58*goldFill} height={47} rx={4} fill={amber}/>
        </g>;
      })}
      <text x={60} y={560} fontSize={34} fill={ink} opacity={complete}>
        {t<18100?'Страница готова · обращение только к Q4':'Страница готова · 10 из Q4 + 15 из Q3'}
      </text>
    </g>
  </g>;
}

// Joined at the page break: original table, pp. 37–38, with the repeated header removed.
function RoutingTable({t}: {t:number}) {
  const x=18,y=24,w=1788,h=w*775/2453;
  const header=h*168/775;
  const columns=[{x:0,w:0.304,at:26680},{x:0.304,w:0.513,at:27740},{x:0.817,w:0.183,at:29100}];
  const worst=move(t,31230,370);
  return <g>
    <SourceImage src="assets/012-reddit-search/reports/quarter-routes.webp" x={x} y={y} width={w} height={h}/>
    {columns.map(({x:part,w:span,at},i)=>{
      const strength=presence(t,at,columns[i+1]?.at ?? 31190,160);
      return <rect key={at} x={x+part*w} y={y+header-7} width={span*w*strength} height={6}
        fill={blue} opacity={strength}/>;
    })}
    <rect x={x} y={y+h*610/775} width={w*worst} height={h*165/775} fill={accent}
      opacity={0.22*worst} style={{mixBlendMode:'multiply'}}/>
    <rect x={x} y={y+h*610/775} width={6} height={h*165/775} fill={amber} opacity={worst}/>
  </g>;
}

const Composition: React.FC<PreviewProps>=(props)=>{
  const {timeMs:t,endMs}=useSceneTime();
  const table=move(t,23965,530);
  const visible=presence(t,0,endMs,380);
  return <AbsoluteFill>
    <PresenterPreview {...props} media={media}/>
    <SceneStage label="Планировщик поиска по квартальным индексам" opacity={visible}>
      <g transform={`translate(${(2560-width)/2} ${(1440-height)/2+9*(1-visible)})`}>
        <rect width={width} height={height} rx={12} fill={page} stroke={codeTheme.line} strokeWidth={2.5}/>
        {table<1 && <g opacity={1-table}><Planner t={t}/></g>}
        {table>0 && <g opacity={table}><RoutingTable t={t}/></g>}
      </g>
    </SceneStage>
  </AbsoluteFill>;
};
export default Composition;
