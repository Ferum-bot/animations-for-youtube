import type {Beat} from '../../shared/vertical/storyboard';

const gitlabPassage = {kind: "source", page: "gitlab", original: "revoked Personal Access Tokens access to streaming results", ru: "В GitLab отозванный токен мог сохранять доступ к потоку в уже открытом соединении.", marks: [0]} as const;

export const beats = [
  {
    at: 0, title: "Доступ отозван. Сокет ещё открыт",
    show: {kind: "access", step: "revoked", note: "Участник уже исключён из канала."},
    tiktok: gitlabPassage,
  },
  {
    at: 3160, title: "Пример GitLab Action Cable",
    show: gitlabPassage,
  },
  {
    at: 9027, title: "Три проверки прав",
    show: {kind: "access", step: "identity", note: "Кто открыл это соединение?"},
  },
  {
    at: 16707, title: "Подписка на канал",
    show: {kind: "access", step: "subscription", note: "Разрешено ли читать этот канал?"},
  },
  {
    at: 22567, title: "Права могут измениться",
    show: {kind: "access", step: "action", note: "Проверить права сейчас. При отзыве — прекратить доставку."},
    tiktok: {kind: "code", title: "Открытая подписка", lines: ["Права отозваны", "Остановить доставку", "Удалить подписку"], active: 1, note: "Следующее событие этому клиенту уже не отправляем."},
  },
] as const satisfies readonly [Beat, ...Beat[]];
