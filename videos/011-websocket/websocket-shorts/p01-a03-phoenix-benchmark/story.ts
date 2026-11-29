import type {Beat} from '../../shared/vertical/storyboard';

const capacityPassage = {kind: "source", page: "capacity", original: "around 450k connections · the 16GB box", ru: "На 16 ГБ тест дошёл до 450 тысяч. Финальные два миллиона — на машине со 128 ГБ.", marks: [0, 1]} as const;
const clientsPassage = {kind: "source", page: "clients", original: "sleeps for 30000 seconds", ru: "Клиент входил в общий канал и ждал 30 000 секунд.", marks: [0]} as const;
const broadcastPassage = {kind: "source", page: "broadcast", original: "1.3M subscribers · over 5s", ru: "До оптимизации общая рассылка 1,3 млн подписчиков занимала больше пяти секунд.", marks: [0, 1]} as const;

export const beats = [
  {
    at: 0, title: "Что измерял Phoenix в 2015 году?",
    show: capacityPassage,
    tiktok: clientsPassage,
  },
  {
    at: 2300, title: "Граница первой машины",
    show: capacityPassage,
  },
  {
    at: 6420, title: "Сценарий клиента",
    show: clientsPassage,
    tiktok: {kind: "code", title: "Нагрузочный клиент", lines: ["Открыть WebSocket", "Войти в rooms:lobby", "Ждать 30 000 секунд"], active: 2, note: "Так измеряли число открытых соединений."},
  },
  {
    at: 8480, title: "Когда чат всё-таки пишет",
    show: broadcastPassage,
  },
  {
    at: 10760, title: "Рассылка всем подписчикам",
    show: broadcastPassage,
    tiktok: {kind: "bars", rows: [["До оптимизации", 5, "> 5 с"], ["После разделения работы", 1.5, "1–2 с"]], max: 5, note: "Phoenix · отдельный замер на 1,3 млн подписчиков."},
  },
] as const satisfies readonly [Beat, ...Beat[]];
