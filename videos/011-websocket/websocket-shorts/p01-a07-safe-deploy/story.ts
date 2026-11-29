import type {Beat} from '../../shared/vertical/storyboard';

export const beats = [
  {
    at: 0, title: "Три уровня защиты",
    show: {kind: "levels", level: "intro", note: "Разрыв связи у клиентов"},
    tiktok: {kind: "levels", level: "retry", note: "Отложенные попытки"},
  },
  {
    at: 4047, title: "Клиент · разнести попытки",
    show: {kind: "levels", level: "retry", note: "Случайная пауза и растущий интервал"},
    tiktok: {kind: "code", title: "Клиент", lines: ["первый обрыв → пауза", "повтор → backoff + jitter"], active: 1, note: "Клиенты возвращаются в разные моменты."},
  },
  {
    at: 13247, title: "Сервер · закрывать партиями",
    show: {kind: "levels", level: "batch", note: "Постепенное закрытие сокетов"},
    tiktok: {kind: "queue", fill: 3, label: "Партия соединений", receiver: "Деплой → небольшая группа", status: "Остальные клиенты продолжают работать."},
  },
  {
    at: 21907, title: "Архитектура · отделить сокеты",
    show: {kind: "levels", level: "deploy", note: "Обновляется только прикладная логика"},
    tiktok: {kind: "code", title: "Выкладка", lines: ["Процесс сокетов    работает", "Бизнес-логика      v1 → v2"], active: 1, note: "Открытые соединения остаются у прежнего процесса."},
  },
] as const satisfies readonly [Beat, ...Beat[]];
