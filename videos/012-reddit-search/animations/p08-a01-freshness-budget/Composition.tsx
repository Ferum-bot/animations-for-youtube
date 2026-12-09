import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  arrive, codeTheme, easing, presence, PresenterPreview, progress, SceneStage,
  useSceneTime, type PreviewProps,
} from '@channel/motion-v2';
import {amber, blue, green, ink, page, quiet} from '../../shared/engine/Drawing';

const media = {
  photoSrc: 'generated/012-reddit-search/freshness-budget.jpg',
  audioSrc: 'generated/012-reddit-search/freshness-budget.wav',
};

// PDF p. 59. The running total below follows only the sort=new column of the budget.
const steps = [
  {label: 'Коммит в Postgres → Debezium прочитал WAL', seconds: 1, at: 5750},
  {label: 'Kafka → индексатор', seconds: 1, at: 10150},
  {label: 'Накопление пачки', seconds: 2, at: 12300},
  {label: 'Запись пачки', seconds: 1, at: 13800},
  {label: 'Обновление видимости', seconds: 5, at: 15100},
  {label: 'Кеш выдачи (sort=new / остальные)', seconds: 30, at: 18450, otherSorts: 60},
] as const;
const totalAt = 20850;
const tableWidth = 1712;
const rowHeight = 65;
const budgetSeconds = 60;
const totalSeconds = steps.reduce((sum, step) => sum + step.seconds, 0);

function BudgetTable({timeMs}: {timeMs: number}) {
  return <g transform="translate(56 109)">
    <rect width={tableWidth} height={57} fill={codeTheme.gutter}/>
    <g fill={quiet} fontSize={30} fontWeight={650}>
      <text x={23} y={39}>Звено</text>
      <text x={1250} y={39}>Время</text>
    </g>
    {steps.map((step, index) => {
      const active = presence(timeMs, step.at, steps[index + 1]?.at ?? totalAt, 240);
      const cache = 'otherSorts' in step;
      const color = cache ? amber : blue;
      return <g key={step.label} transform={`translate(0 ${57 + index * rowHeight})`}>
        <rect width={tableWidth} height={rowHeight} fill={color} opacity={active * 0.11}/>
        <rect width={6} height={rowHeight} fill={color} opacity={active}/>
        <text x={23} y={45} fill={ink} fontSize={36}>{step.label}</text>
        <text x={1250} y={46} fontSize={37} fontWeight={650} fill={ink}>
          ≤ {step.seconds} с{cache && ` / ≤ ${step.otherSorts} с`}
        </text>
        <path d={`M0 ${rowHeight} H${tableWidth}`} stroke={codeTheme.divider} strokeWidth={2}/>
      </g>;
    })}
  </g>;
}

function BudgetScale({timeMs}: {timeMs: number}) {
  const resolved = arrive(timeMs, totalAt, 400);
  const unit = tableWidth / budgetSeconds;
  let elapsed = 0;
  return <g transform="translate(56 585)">
    <text y={38} fontSize={39} fontWeight={700} fill={ink}>Итого для sort=new</text>
    <text x={1250} y={38} fontSize={41} fontWeight={750} fill={green} opacity={resolved}>≤ {totalSeconds} с</text>
    <rect y={65} width={tableWidth} height={26} fill={codeTheme.gutter}/>
    {steps.map(step => {
      const start = elapsed;
      elapsed += step.seconds;
      const fill = progress(timeMs, step.at, step.at + 450, easing.transform);
      return <rect key={step.label} x={start * unit} y={65} width={(step.seconds * unit - 2) * fill}
        height={26} fill={'otherSorts' in step ? amber : blue}/>;
    })}
    <g fontSize={29} fill={quiet}>
      <text y={132}>0 с</text>
      <text x={unit * totalSeconds} y={132} textAnchor="middle" fill={green} opacity={resolved}>{totalSeconds} с</text>
      <text x={tableWidth} y={132} textAnchor="end">Требование · 60 с</text>
    </g>
  </g>;
}

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs, endMs} = useSceneTime();
  const visible = presence(timeMs, 0, endMs, 360);
  return <AbsoluteFill>
    <PresenterPreview {...props} media={media}/>
    <SceneStage label="Бюджет свежести поиска" opacity={visible}>
      <g transform={`translate(368 ${420 + 8 * (1 - visible)})`}>
        <rect width={1824} height={750} rx={10} fill={page} stroke={codeTheme.line} strokeWidth={2.5}/>
        <text x={56} y={77} fill={ink} fontWeight={740} fontSize={55}>Бюджет свежести поиска</text>
        <BudgetTable timeMs={timeMs}/>
        <BudgetScale timeMs={timeMs}/>
      </g>
    </SceneStage>
  </AbsoluteFill>;
};

export default Composition;
