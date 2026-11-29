import type {Beat} from '../../shared/vertical/storyboard';

const cloudflarePassage = {kind: "source", page: "cloudflare", original: "WAF managed rules, custom rules, rate limiting rules", ru: "Cloudflare применяет проверки к запросу открытия. После установки соединения инспекция WAF заканчивается.", marks: []} as const;
const armorPassage = {kind: "source", page: "armor", original: "doesn’t evaluate any messages after the first request", ru: "Политика Cloud Armor проверяет начальный запрос. Последующие сообщения она не оценивает.", marks: [1]} as const;

export const beats = [
  {
    at: 0, title: "Что проверяет облачный WAF?",
    show: {kind: "exchange", step: "request"},
    tiktok: cloudflarePassage,
  },
  {
    at: 4807, title: "Проверка входящего HTTP-запроса",
    show: cloudflarePassage,
  },
  {
    at: 12327, title: "Два провайдера — две документации",
    show: cloudflarePassage,
    tiktok: armorPassage,
  },
  {
    at: 14693, title: "Проверка при рукопожатии",
    show: armorPassage,
    tiktok: cloudflarePassage,
  },
  {
    at: 18187, title: "Проверка кадров зависит от продукта",
    show: {kind: "code", title: "Обработка сообщений", lines: ["F5 / FortiWeb / Kong", "проверка WebSocket-сообщений"], active: 1, note: "Для этого нужна поддержка и соответствующая настройка продукта."},
  },
  {
    at: 21047, title: "Один запрос на открытие",
    show: armorPassage,
  },
] as const satisfies readonly [Beat, ...Beat[]];
