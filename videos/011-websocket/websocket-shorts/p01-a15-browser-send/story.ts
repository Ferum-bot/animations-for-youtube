import type {Beat} from '../../shared/vertical/storyboard';

export const beats = [
  {
    at: 0, title: "Что произошло после send()?",
    show: {kind: "source", page: "send", original: "enqueues the specified data", ru: "На открытом соединении send() ставит данные в очередь на отправку.", marks: [0]},
    tiktok: {kind: "code", title: "Браузер · открытый сокет", lines: ["socket.send(message);", "socket.bufferedAmount"], active: 0, note: "У приложения пока нет подтверждения доставки."},
  },
  {
    at: 1667, title: "Сколько байтов ещё в очереди?",
    show: {kind: "source", page: "buffer", original: "number of bytes of application data", ru: "bufferedAmount показывает байты приложения, ещё ожидающие отправки в сеть.", marks: [0, 1]},
  },
  {
    at: 4133, title: "Входящие сообщения",
    show: {kind: "source", page: "incoming", original: "queue a task", ru: "Получив сообщение, браузер ставит задачу для обработчика события message.", marks: [1]},
    tiktok: {kind: "queue", fill: 4, label: "Очередь событий", receiver: "Браузер → обработчик message", status: "Приложение может не успевать обработать события."},
  },
  {
    at: 8427, title: "API для потокового чтения и записи",
    show: {kind: "source", page: "stream", original: "the pipeline is ready", ru: "WebSocketStream поддерживает backpressure при чтении и записи.", marks: [0, 1, 2]},
  },
  {
    at: 12900, title: "WebSocketStream · статус API",
    show: {kind: "source", page: "experimental", original: "Experimental · Non-standard", ru: "MDN отмечает API как экспериментальный и нестандартный.", marks: [0, 1]},
  },
] as const satisfies readonly [Beat, ...Beat[]];
