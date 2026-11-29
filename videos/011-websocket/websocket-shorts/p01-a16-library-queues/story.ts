import type {Beat} from '../../shared/vertical/storyboard';

const nettyPassage = {kind: "source", page: "netty", original: "Channel.isWritable() will start to return false", ru: "Выше верхнего порога Netty меняет isWritable(). Приложение должно приостановить запись.", marks: [0]} as const;

export const beats = [
  {
    at: 0, title: "Когда ядро больше не успевает",
    show: {kind: "queue", fill: 5, label: "Буфер сокета", receiver: "Ядро → медленный клиент", status: "Очередь ожидает освобождения места."},
  },
  {
    at: 3613, title: "Очередь растёт уже в приложении",
    show: {kind: "queue", fill: 8, label: "Очередь приложения", receiver: "Писатель → сокет", status: "Без ограничения очередь продолжит расти."},
  },
  {
    at: 7133, title: "Как остановить запись?",
    show: nettyPassage,
  },
  {
    at: 10260, title: "Netty и Spring",
    show: nettyPassage,
    tiktok: {kind: "code", title: "Netty · обратная связь", lines: ["channel.isWritable()", "false → приостановить запись", "true  → продолжить"], active: 1, note: "Верхний порог сам по себе не ограничивает производителя."},
  },
  {
    at: 11900, title: "Spring · ограничить буфер сессии",
    show: {kind: "source", page: "spring", original: "buffer-size limit", ru: "В Spring можно обернуть WebSocketSession и задать лимит буфера и времени отправки.", marks: [0]},
  },
] as const satisfies readonly [Beat, ...Beat[]];
