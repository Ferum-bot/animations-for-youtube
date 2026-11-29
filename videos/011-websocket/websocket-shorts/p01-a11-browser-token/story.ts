import type {Beat} from '../../shared/vertical/storyboard';

const queryPassage = {kind: "source", page: "query", original: "they can leak into access logs", ru: "Токен в query-параметре может оказаться в журналах прокси.", marks: []} as const;
const ticketPassage = {kind: "source", page: "ticket", original: "it contacts the HTTP server", ru: "Клиент получает по HTTP короткоживущий разовый билет.", marks: []} as const;

export const beats = [
  {
    at: 0, title: "Что принимает конструктор?",
    show: {kind: "source", page: "constructor", original: "constructor(USVString url, optional … protocols = [])", ru: "В конструкторе браузерного WebSocket есть URL и подпротоколы.", marks: []},
    tiktok: {kind: "code", title: "JavaScript", lines: ["new WebSocket(url, protocols)"], active: 0, note: "Произвольный Authorization сюда передать нельзя."},
  },
  {
    at: 6933, title: "Токен в URL",
    show: {kind: "code", title: "Адрес запроса", lines: ["wss://chat.example/ws", "  ?token=…"], active: 1, note: "URL может сохраниться в журналах."},
    tiktok: queryPassage,
  },
  {
    at: 9573, title: "Копия секрета в access log",
    show: queryPassage,
  },
  {
    at: 13680, title: "Первое сообщение соединения",
    show: {kind: "code", title: "Клиент → сервер", lines: ["socket.onopen = () =>", "  socket.send(ticket)"], active: 1, note: "До проверки билета подписки закрыты."},
  },
  {
    at: 17140, title: "Короткоживущий билет",
    show: ticketPassage,
  },
  {
    at: 21020, title: "Сервер проверяет и погашает билет",
    show: {kind: "code", title: "Порядок проверки", lines: ["Получить билет по HTTP", "Открыть WebSocket", "Предъявить билет один раз"], active: 2, note: "Теперь сервер может разрешить подписку."},
    tiktok: ticketPassage,
  },
] as const satisfies readonly [Beat, ...Beat[]];
