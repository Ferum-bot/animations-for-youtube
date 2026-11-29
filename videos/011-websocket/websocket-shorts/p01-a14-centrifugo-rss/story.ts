import type {Beat} from '../../shared/vertical/storyboard';

export const beats = [
  {
    at: 0, title: "Centrifugo PRO · условия теста",
    show: {kind: "source", page: "baseline", original: "200,000 idle connections", ru: "Сначала проверили 200 тысяч простаивающих клиентов со штатными настройками.", marks: [0]},
  },
  {
    at: 2920, title: "Память процесса на первом стенде",
    show: {kind: "source", page: "baseline", original: "Memory (RSS) · ~5.4 GB", ru: "При 200 тысячах соединений процесс занял около 5,4 ГБ.", marks: [0, 1]},
  },
  {
    at: 5200, title: "После настройки · миллион клиентов",
    show: {kind: "source", page: "million", original: "Memory (RSS) · ~11.3 GB", ru: "После настройки миллион простаивающих соединений занял около 11,3 ГБ в процессе.", marks: [0, 1]},
  },
  {
    at: 9020, title: "Память узла за пределами RSS",
    show: {kind: "source", page: "million", original: "roughly 4.2 GB", ru: "Оценка авторов для структур сокетов в ядре — ещё около 4,2 ГБ.", marks: [2]},
    tiktok: {kind: "bars", rows: [["Процесс · RSS", 11.3, "11,3 ГБ"], ["Ядро · оценка", 4.2, "≈4,2 ГБ"]], max: 11.3, note: "Около 15,5 ГБ вместе. Клиенты только отвечают на ping."},
  },
  {
    at: 10760, title: "Что добавляет активный трафик?",
    show: {kind: "source", page: "traffic", original: "message fan-out and socket writes", ru: "Рассылка и запись сообщений добавляют нагрузку на CPU и память.", marks: [0]},
    tiktok: {kind: "queue", fill: 6, label: "Пошла рассылка", receiver: "Сервер → подписчики", status: "На активном чате буферы растут."},
  },
] as const satisfies readonly [Beat, ...Beat[]];
