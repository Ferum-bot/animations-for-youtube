import type {Beat} from '../../shared/vertical/storyboard';

const proxiedUpgrade = {kind: "code", title: "HTTP/1.1 · запрос к приложению", lines: ["GET /chat HTTP/1.1", "Upgrade: websocket", "Connection: Upgrade"], active: 1, note: "Прокси явно запрашивает переход на своём участке."} as const;
const ordinaryGet = {kind: "code", title: "HTTP/1.1 · запрос к приложению", lines: ["GET /chat HTTP/1.1", "Host: chat.example"], active: 0, note: "Заголовок Upgrade пропал на прокси."} as const;

export const beats = [
  {
    at: 0, title: "Рукопожатие в HTTP/1.1",
    show: {kind: "exchange", step: "request"},
    tiktok: proxiedUpgrade,
  },
  {
    at: 7020, title: "Запрос дошёл до прокси",
    show: {kind: "exchange", step: "strip"},
    tiktok: ordinaryGet,
  },
  {
    at: 8260, title: "Что говорит документация NGINX",
    show: {kind: "source", page: "upgrade", original: "passed explicitly", ru: "Прокси должен явно передать заголовки Upgrade и Connection следующему HTTP-узлу.", marks: [0]},
  },
  {
    at: 14260, title: "До сервера дошёл обычный GET",
    show: ordinaryGet,
    tiktok: {kind: "exchange", step: "strip"},
  },
  {
    at: 19500, title: "200 OK не переключает протокол",
    show: {kind: "exchange", step: "fail"},
    tiktok: {kind: "code", title: "Ответ приложения", lines: ["HTTP/1.1 200 OK", "Content-Type: text/html"], active: 0, note: "Браузер ожидал переключения протокола."},
  },
  {
    at: 25960, title: "Прокси запрашивает Upgrade заново",
    show: proxiedUpgrade,
    tiktok: {kind: "exchange", step: "forward"},
  },
  {
    at: 31340, title: "Сервер подтвердил переключение",
    show: {kind: "exchange", step: "switch"},
  },
  {
    at: 33940, title: "Туннель открыт",
    show: {kind: "exchange", step: "tunnel"},
  },
] as const satisfies readonly [Beat, ...Beat[]];
