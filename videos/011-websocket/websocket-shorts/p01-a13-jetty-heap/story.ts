import type {Beat} from '../../shared/vertical/storyboard';

const requestPassage = {kind: "source", page: "request", original: "the biggest memory consumer is the baseRequest", ru: "В heap dump сохранилась ссылка на исходный запрос рукопожатия.", marks: [0]} as const;

export const beats = [
  {
    at: 0, title: "Jetty 10.0.6 · отчёт #6696",
    show: requestPassage,
    tiktok: {kind: "source", page: "results", original: "Xmx1G · 10k connections", ru: "В тесте пытались открыть 10 тысяч соединений с кучей 1 ГБ.", marks: [0]},
  },
  {
    at: 2140, title: "Что удерживало память?",
    show: requestPassage,
  },
  {
    at: 5540, title: "Куча закончилась около 9000",
    show: {kind: "source", page: "results", original: "out of memory error after reaching ~9k connections", ru: "В тесте Jetty 10 с кучей 1 ГБ сервер упал примерно на 9000 соединений.", marks: [1]},
    tiktok: {kind: "bars", rows: [["До падения", 9, "≈9 тыс."], ["Цель теста", 10, "10 тыс."]], max: 10, note: "Jetty 10.0.6 · куча 1 ГБ"},
  },
  {
    at: 9440, title: "Тот же тест на Jetty 9",
    show: {kind: "source", page: "results", original: "the memory usage does not increase much", ru: "При тех же условиях в Jetty 9 память почти не росла.", marks: [2]},
  },
] as const satisfies readonly [Beat, ...Beat[]];
