import type {Beat} from '../../shared/vertical/storyboard';

const idleMemory = {kind: "bars", rows: [["uWebSockets.js", 5, "5 КБ"], ["Socket.IO", 52, "≈52 КБ"]], max: 52, note: "Один простаивающий клиент · тест Evil Martians."} as const;

export const beats = [
  {
    at: 0, title: "Сколько стоит молчащий сокет?",
    show: {kind: "code", title: "Память соединения", lines: ["Структуры ядра", "TLS-сессия", "Стек и буферы библиотеки"], active: 0, note: "Даже при пустом чате соединение занимает память."},
    tiktok: idleMemory,
  },
  {
    at: 3473, title: "Память уходит на несколько слоёв",
    show: {kind: "code", title: "На одну сессию", lines: ["Ядро и сокет", "TLS", "Стек и буферы библиотеки"], active: 2, note: "Стоимость меняется вместе со стеком."},
  },
  {
    at: 7613, title: "Пять реализаций для Node.js",
    show: {kind: "source", page: "score", original: "Footprint", ru: "Evil Martians сравнили пять вариантов при одном профиле нагрузки.", marks: []},
  },
  {
    at: 12773, title: "Разница между крайними строками",
    show: {kind: "source", page: "score", original: "Footprint per idle connection", ru: "В этом тесте uWebSockets.js — около 5 КБ, Socket.IO — около 52 КБ на молчащее соединение.", marks: [0, 1]},
    tiktok: idleMemory,
  },
] as const satisfies readonly [Beat, ...Beat[]];
