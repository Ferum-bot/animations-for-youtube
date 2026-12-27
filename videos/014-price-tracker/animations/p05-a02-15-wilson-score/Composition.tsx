import React from 'react';
import {codeTheme as t, mix, presence, useSceneTime, type PreviewProps} from '@channel/motion-v2';
import {Header, Table} from '../../shared/Checks';
import {Insert} from '../../shared/Insert';
import {half, SheetTransition, shift, Worksheet} from '../../shared/Sql';

function Reputation({ms}: {ms: number}) {
  const confirm = shift(ms, 12400, 380);
  const height = mix(522, 818, shift(ms, 9440, 660));
  return <Table title="Репутация установки" height={height}>
    <Header columns={[[38, 'install_id'], [599, 'confirmed'], [1214, 'refuted']]}/>
    <g fontWeight={720}>
      <text x={38} y={218} fontSize={54}>№ 42</text>
      {['Подтверждено', 'Опровергнуто'].map((label, i) =>
        <g key={label} transform={`translate(${i ? 1280 : 695} 0)`} opacity={shift(ms, i ? 1650 : 700)}>
          <rect x={-252} width={504} y={97} height={207} fill={t.selection} opacity={i ? presence(ms, 8030, 9510) :
            Math.max(presence(ms, 6050, 8030), presence(ms, 11900, 14500))}/>
          <text y={216} textAnchor="middle" fontSize={97} fill={i ? t.line : t.primary}
            transform={`translate(0 ${!i ? -10 * Math.sin(Math.PI * confirm) : 0})`}>{i ? 1 : confirm < 0.5 ? 3 : 4}</text>
          <text y={278} textAnchor="middle" fontSize={38}>{label}</text>
        </g>)}
    </g>
    <path d="M0 323 H1700" stroke={t.divider} strokeWidth={3}/>
    {['Первое сообщение о новой цене', 'Повтор в те же сутки'].map((label, i) =>
      <g key={label} transform={`translate(0 ${426 + i * 120})`} fontSize={43} fontWeight={650}
        opacity={shift(ms, i ? 13300 : 10200)}>
        <text x={38} fill={t.line}>Товар № 18</text>
        <text x={404}>{label}</text>
        <text x={1650} textAnchor="end" fill={i ? t.line : t.success} opacity={shift(ms, i ? 14100 : 11900)}>
          {i ? 'Без зачёта' : 'Подтверждено  +1'}
        </text>
      </g>)}
  </Table>;
}

// Wilson lower bound at 95% for k = n. Keep both the bar and its label tied to n.
const z = 1.96;
const samples = [1, 3, 10, 100].map(n => ({n, score: n / (n + z * z)}));
const limit = 0.9;
const axis = 765;
const length = 720;

function Formula({ms}: {ms: number}) {
  // Numerator expressed in successes k and trials n, not in percentages.
  return <g transform={`translate(${half} 0)`} textAnchor="middle" fontSize={49} fontWeight={640}>
    <g transform="translate(-565 0)" fill={t.line} fontSize={37} textAnchor="start">
      <text x={-269} y={67}>k — подтверждено</text>
      <text x={-269} y={123}>n — всего проверено</text>
      <text x={-269} y={179}>z = 1,96 для 95%</text>
    </g>
    <g transform="translate(296 0)" fill={t.keyword}>
      <text x={-490} y={137}>L =</text>
      <text x={-215} y={82}>k + z²/2 − z</text>
      <path d="M-58 58 h14 l16 32 l20 -69 H432 M-411 116 H452" stroke={t.keyword} fill="none" strokeWidth={4}/>
      <text x={214} y={82} fontSize={44}>k(n − k)/n + z²/4</text>
      <text x={15} y={176}>n + z²</text>
    </g>
    <g opacity={shift(ms, 30300)} transform="translate(0 233)" fill={t.primary}>
      <text fontSize={39}>Без ошибок (k = n) получаем L = n / (n + 1,96²)</text>
    </g>
  </g>;
}

function Comparison({ms}: {ms: number}) {
  const expand = shift(ms, 22100, 700);
  const formula = shift(ms, 24600, 630);
  const mark = shift(ms, 32100, 500);
  const baseline = 138 + 271 * formula;
  const height = 545 + 236 * expand + 299 * formula;
  return <Worksheet height={height} top={720 - height / 2}>
    <g transform="translate(53 0)">
      <g fontSize={56} fontWeight={760}>
        <text y={93} opacity={1 - shift(ms, 24350, 250)}>Одинаковая доля подтверждений</text>
        <text y={93} opacity={formula}>Нижняя граница Уилсона</text>
      </g>
      <g opacity={formula} transform="translate(-53 118)"><Formula ms={ms}/></g>
      <g transform={`translate(0 ${baseline})`}>
        <Header columns={[[31, 'Подтверждено'], [466, 'Доля'], [axis, 'Доверие к установке']]}/>
        {samples.map(({n, score}, i) => {
          const edge = n === 1 || n === 100;
          const show = edge ? shift(ms, n === 1 ? 17900 : 20000) : shift(ms, 22500);
          const pos = n === 100 ? mix(1, i, expand) : i;
          const reveal = shift(ms, 27000 + 720 * i, 720);
          const color = score >= limit ? t.success : t.primary;
          return <g key={n} transform={`translate(0 ${83 + pos * 118})`} opacity={show} fontWeight={710}>
            <path d="M0 118 H1700" stroke={t.divider} strokeWidth={2}/>
            <text x={31} y={77} fontSize={48}>{n} из {n}</text>
            <text x={466} y={77} fontSize={48}>100%</text>
            <rect x={axis} y={44} width={length} height={34} fill={t.gutter}/>
            <rect x={axis} y={44} width={length * score * reveal} height={34} fill={color}/>
            <text x={1660} y={77} textAnchor="end" fontSize={48} fill={reveal ? color : t.line}>
              {reveal >= 0.5 ? score.toFixed(2).replace('.', ',') : '?'}
            </text>
          </g>;
        })}
        <g opacity={mark} fill={t.success} transform={`translate(${axis + length * limit} 0)`}>
          <path d="M0 83 V569" stroke={t.success} strokeWidth={4} strokeDasharray="12 8"/>
          <text y={625} textAnchor="middle" fontWeight={710} fontSize={39}>Порог доверия 0,90</text>
        </g>
      </g>
    </g>
  </Worksheet>;
}

const Composition: React.FC<PreviewProps> = props => {
  const {timeMs: ms} = useSceneTime();
  return <Insert {...props} mediaName="15-wilson-score" label="Как число проверенных наблюдений влияет на доверие">
    <SheetTransition ms={ms} at={17400} from={818} to={545}/>
    {ms < 17400 && <g opacity={1 - shift(ms, 17160, 240)}><Reputation ms={ms}/></g>}
    {ms >= 17400 && <g opacity={shift(ms, 17400, 240)}><Comparison ms={ms}/></g>}
  </Insert>;
};
export default Composition;
