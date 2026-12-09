// Initial index from pp. 28–29 of the episode script.
const properties = {
  post_id: {type:'keyword'},
  title: {type:'text', analyzer:'standard'},
  body: {type:'text', analyzer:'standard'},
  subreddit_id: {type:'keyword'},
  author_id: {type:'keyword'},
  visibility: {type:'keyword'},
  over_18: {type:'boolean'},
  created_at: {type:'date'},
  score: {type:'integer'},
  hot: {type:'double'},
  num_comments: {type:'integer'},
} as const;

export const lines = [
  '{',
  '  "settings": {',
  '    "number_of_shards": 8,',
  '    "number_of_replicas": 1,',
  '    "refresh_interval": "1s"',
  '  },',
  '  "mappings": {',
  '    "dynamic": "strict",',
  '    "properties": {',
  ...Object.entries(properties).map(([field, value], i, fields) => {
    const attributes=Object.entries(value).map(([key,v])=>`"${key}": "${v}"`).join(', ');
    return `      ${('"'+field+'":').padEnd(16)}{ ${attributes} }${i<fields.length-1?',':''}`;
  }),
  '    }', '  }', '}',
];

type Cue = {at:number; keys?:readonly string[]; note:string; example?:string};
// Milliseconds on the isolated narration, relative to CapCut 00:38:22:02.
export const cues: readonly Cue[] = [
  {at:0, note:'settings — настройки индекса', example:'mappings.properties — типы полей одного поста'},
  {at:9220,keys:['title','body'],note:'text  ·  поиск по словам',example:'Rust Borrow Checker → rust · borrow · checker'},
  {at:15430,keys:['subreddit_id','author_id','visibility'],note:'keyword  ·  точный фильтр',example:'subreddit_id = "t5_2s7lj"'},
  {at:23970,keys:['title','body'],note:'У поля text по умолчанию нет doc values.',example:'Для сортировки по числу голосов есть поле score.'},
  {at:29890,keys:['subreddit_id','author_id','visibility'],note:'keyword сохраняет значение целиком.',example:'visibility = "public"'},
  {at:32750,keys:['number_of_shards'],note:'8 основных шардов',example:'Число основных шардов задаём при создании индекса.'},
  {at:43950,keys:['number_of_shards'],note:'Сколько данных приходится на шард?',example:'1–2 ТБ ÷ 8 = 125–250 ГБ на шард'},
  {at:56900,keys:['number_of_shards'],note:'Большой шард дольше восстанавливается после сбоя.'},
  {at:60370,keys:['number_of_replicas'],note:'1 реплика на каждый шард',example:'Основная копия + реплика на другом узле'},
  {at:63250,keys:['refresh_interval'],note:'refresh_interval = 1s',example:'Новый пост → refresh → пост виден в поиске'},
  {at:70990,keys:['dynamic'],note:'Неизвестное поле в документе',example:'"unexpected_field": true → HTTP 400'},
  {at:75410,keys:['post_id'],note:'_id = post_id',example:'PUT posts-v1/_doc/t3_abc'},
  {at:83650,keys:['visibility','over_18'],note:'Фильтры выдачи',example:'visibility = "public"  ·  over_18 = false'},
  {at:86370,keys:['title','body'],note:'standard  ·  токенизация и нижний регистр',example:'Borrow Checkers → borrow · checkers'},
  {at:92370,keys:['number_of_shards','number_of_replicas'],note:'Стартовая конфигурация',example:'Один индекс posts-v1 · 8 основных шардов · по одной реплике'},
];
