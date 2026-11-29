import type {Beat} from '../../shared/vertical/storyboard';

const route = [["browser", "Браузер"], ["router", "Роутер"], ["carrier", "Оператор"], ["cdn", "CDN"], ["balancer", "Балансировщик"], ["ingress", "Ingress"], ["server", "Приложение"]] as const;

export const beats = [
  {
    at: 0, title: "Пример пути от вкладки до пода",
    show: {kind: "route", stops: route, active: 0, note: "Старт в браузере"},
  },
  {
    at: 2300, title: "Домашний роутер",
    show: {kind: "route", stops: route, active: 1, note: "NAT домашней сети"},
  },
  {
    at: 6220, title: "Дальше — сеть оператора",
    show: {kind: "route", stops: route, active: 2, note: "На пути может быть ещё один NAT"},
  },
  {
    at: 9580, title: "Следующая остановка — CDN",
    show: {kind: "route", stops: route, active: 3, note: "Вход на край сети"},
  },
  {
    at: 15900, title: "Вход в облако",
    show: {kind: "route", stops: route, active: 4, note: "Распределение соединений"},
  },
  {
    at: 20493, title: "Вход в Kubernetes",
    show: {kind: "route", stops: route, active: 5, note: "Ingress принимает трафик"},
  },
  {
    at: 25247, title: "Приложение",
    show: {kind: "route", stops: route, active: 6, note: "Соединение дошло до сервера"},
  },
  {
    at: 28647, title: "Где расходуются ресурсы",
    show: {kind: "code", title: "На маршруте", lines: ["Прокси     состояние соединения", "Ядро       запись conntrack", "Процесс    дескриптор сокета"], active: 0, note: "У разных звеньев свой расход ресурсов."},
  },
  {
    at: 34807, title: "Ядро помнит поток",
    show: {kind: "code", title: "На маршруте", lines: ["Прокси     состояние соединения", "Ядро       запись conntrack", "Процесс    дескриптор сокета"], active: 1, note: "Одна сессия приложения требует состояния на пути."},
  },
  {
    at: 37687, title: "Приложение держит дескриптор",
    show: {kind: "code", title: "На маршруте", lines: ["Прокси     состояние соединения", "Ядро       запись conntrack", "Процесс    дескриптор сокета"], active: 2, note: "Открытый сокет занимает файловый дескриптор."},
  },
] as const satisfies readonly [Beat, ...Beat[]];
