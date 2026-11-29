import type {Beat} from '../../shared/vertical/storyboard';

export const beats = [
  {
    at: 0, title: "Где заканчивается TCP?",
    show: {kind: "tcp", split: true, restart: false},
  },
  {
    at: 1740, title: "L4-прокси завершает TCP",
    show: {kind: "tcp", split: true, restart: false},
    tiktok: {kind: "code", title: "TCP-прокси", lines: ["Клиент ↔ прокси", "Прокси ↔ сервер"], active: 0, note: "Между двумя TCP-сессиями пересылаются байты."},
  },
  {
    at: 9880, title: "Сквозная пересылка пакетов",
    show: {kind: "tcp", split: false, restart: false},
  },
  {
    at: 18173, title: "Перезапуск TCP-прокси",
    show: {kind: "tcp", split: true, restart: true},
  },
  {
    at: 21213, title: "Перезапуск при сквозной пересылке",
    show: {kind: "tcp", split: false, restart: true},
  },
] as const satisfies readonly [Beat, ...Beat[]];
