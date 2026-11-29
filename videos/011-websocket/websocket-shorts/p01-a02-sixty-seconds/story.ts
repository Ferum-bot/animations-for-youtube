import type {Beat} from '../../shared/vertical/storyboard';

const idlePassage = {kind: "source", page: "idle", original: "does not transmit any data within 60 seconds", ru: "По умолчанию NGINX закрывает соединение после 60 секунд тишины со стороны upstream.", marks: [0]} as const;

export const beats = [
  {
    at: 0, title: "Два разных таймера",
    show: {kind: "timer", clock: "idle", reset: false},
    tiktok: idlePassage,
  },
  {
    at: 3420, title: "Сколько прошло без данных?",
    show: idlePassage,
    tiktok: {kind: "timer", clock: "idle", reset: false},
  },
  {
    at: 5740, title: "Данные сбрасывают таймер простоя",
    show: {kind: "timer", clock: "idle", reset: true},
  },
  {
    at: 7960, title: "Сколько живёт соединение?",
    show: {kind: "timer", clock: "lifetime", reset: false},
  },
  {
    at: 17413, title: "Что измерить при обрыве",
    show: {kind: "code", title: "Диагностика", lines: ["последние данные → обрыв", "открытие сокета → обрыв"], active: 0, note: "Сравните оба интервала на каждом участке."},
    tiktok: idlePassage,
  },
] as const satisfies readonly [Beat, ...Beat[]];
