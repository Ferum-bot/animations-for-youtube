import type {Beat} from '../../shared/vertical/storyboard';

export const beats = [
  {
    at: 0, title: "Что бы я спросил про WebSocket?",
    show: {kind: "bars", rows: [["Провёл собеседований", 357, "357"], ["Рассказал обо всём", 1, "1"]], max: 357, note: "Личный опыт автора за три с половиной года."},
    tiktok: {kind: "questions", active: 0},
  },
  {
    at: 6887, title: "Попроси ИИ написать чат",
    show: {kind: "mascot", note: "Проверь реализацию на трёх ситуациях."},
  },
] as const satisfies readonly [Beat, ...Beat[]];
