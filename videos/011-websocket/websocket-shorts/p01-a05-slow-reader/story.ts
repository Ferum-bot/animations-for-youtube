import type {Beat} from '../../shared/vertical/storyboard';

export const beats = [
  {
    at: 0, title: "Началась рассылка",
    show: {kind: "network", clock: 5700, note: "Сервер отправляет обновление всем."},
    tiktok: {kind: "queue", fill: 1, label: "Рассылка началась", receiver: "Сервер → телефон", status: "Сначала клиенты успевают читать."},
  },
  {
    at: 5533, title: "Телефон отстаёт",
    show: {kind: "network", clock: 11150, note: "Медленный телефон ещё читает прошлое сообщение."},
    tiktok: {kind: "queue", fill: 3, label: "Телефон в метро", receiver: "Получатель читает медленнее", status: "Новые сообщения продолжают приходить."},
  },
  {
    at: 11433, title: "Сначала заполняется буфер сокета",
    show: {kind: "queue", fill: 6, label: "Буфер ядра", receiver: "Сервер → медленный клиент", status: "Новые данные ещё ждут отправки."},
  },
  {
    at: 15013, title: "Затем растёт очередь приложения",
    show: {kind: "queue", fill: 8, label: "Очередь на запись", receiver: "Библиотека → сокет", status: "При отсутствии лимита память продолжает расти."},
  },
  {
    at: 22333, title: "Падение затрагивает быстрых клиентов",
    show: {kind: "network", clock: 27920, note: "Процесс упал по памяти. Все его сокеты закрыты."},
    tiktok: {kind: "network", clock: 27920, note: "Быстрый ноутбук тоже потерял соединение."},
  },
  {
    at: 27353, title: "Клиенты переходят к соседям",
    show: {kind: "network", clock: 32940, note: "Поток переподключений получает соседний сервер."},
  },
  {
    at: 32373, title: "Self-DDoS",
    show: {kind: "network", clock: 37960, note: "Соседи перегружаются вслед за первым сервером."},
    tiktok: {kind: "queue", fill: 8, label: "Self-DDoS", receiver: "Теперь очередь растёт у соседей", status: "Клиенты снова переподключаются."},
  },
] as const satisfies readonly [Beat, ...Beat[]];
