import {Opening} from './Opening';
import {Analyzer, Requests, ReturnToService} from './Server';
import {Dictionary, Files, Mapping, Runtime, Segments, Truth} from './Storage';
import {Allocation, Hierarchy, Placement, Roles, SearchPath, WritePath} from './Cluster';
import type {ShotProps} from './Server';

type Lens = readonly [number, number, number, number]; // x, y, width, height in the parent drawing
export type Shot = {
  at: number; title: string; trail: string; detail: string; view: React.ComponentType<ShotProps>;
  origin?: number; lens: Lens; direction: 'in' | 'out';
};
// Cut points are absolute on the edited CapCut clock, rounded to the nearest 30 fps frame.
export const chapters = {
  server: {start:1247500, end:1405733, file:'engine-server'},
  lookup: {start:1405733, end:1515867, file:'engine-lookup'},
  segment: {start:1515867, end:1712367, file:'engine-segment'},
  cluster: {start:1712367, end:1915333, file:'engine-cluster'},
  routing: {start:1915333, end:2084367, file:'engine-routing'},
} as const;
export type Chapter = keyof typeof chapters;
const server = 'Поисковый сервер';
const shard = 'Поисковый сервер  /  Копия шарда';
const cluster = 'Поисковый сервер  /  Кластер';

export const shots: readonly Shot[] = [
  {at:chapters.server.start,view:Opening,origin:chapters.server.start,trail:'Поиск в Reddit',title:'Наш сервис и OpenSearch',detail:'Search Service отправляет запрос в поисковый движок.',lens:[0,0,1120,448],direction:'in'},
  {at:1270633,view:Opening,origin:chapters.server.start,trail:server,title:'Две ветки одного движка',detail:'Elasticsearch и OpenSearch развиваются отдельно.',lens:[310,12,785,421],direction:'in'},
  {at:1293693,view:Opening,origin:chapters.server.start,trail:server,title:'Снаружи — один HTTP-сервис',detail:'Клиент отправляет JSON. Движок хранит индекс и возвращает результаты.',lens:[310,12,785,421],direction:'out'},
  {at:1305973,view:Opening,origin:chapters.server.start,trail:server,title:'Три слоя поискового сервера',detail:'От сетевого контракта до локального поиска в одной копии шарда.',lens:[310,12,785,421],direction:'in'},
  {at:chapters.lookup.start,view:Requests,trail:server+'  /  HTTP API',title:'Записать пост. Найти пост.',detail:'Один документ t3_abc проходит весь путь от PUT до результата GET.',lens:[350,68,702,77],direction:'in'},
  {at:1434733,view:Analyzer,trail:shard+'  /  Анализатор',title:'Почему checkers находит checker',detail:'Для поля title в примере выбран английский анализатор.',lens:[26,259,505,150],direction:'in'},
  {at:1444040,view:Dictionary,trail:shard+'  /  Сегмент',title:'Инвертированный индекс',detail:'Словарь ведёт от терма прямо к номерам документов.',lens:[758,144,335,149],direction:'in'},
  {at:1484220,view:Files,trail:shard+'  /  Сегмент',title:'Что ещё хранит Lucene',detail:'У каждой структуры своё направление поиска.',lens:[42,65,328,137],direction:'out'},
  {at:chapters.segment.start,view:Mapping,trail:shard+'  /  Документ 17',title:'Один пост в нескольких структурах',detail:'Маппинг задаёт тип поля и способ его хранения.',lens:[42,65,328,137],direction:'in'},
  {at:1601300,view:Segments,trail:shard,title:'Каждый сегмент — отдельный индекс',detail:'У сегментов свои словари, файлы и локальные номера документов.',lens:[47,84,250,253],direction:'out'},
  {at:1665820,view:Runtime,trail:cluster+'  /  Узел 6',title:'Память машины',detail:'Lucene работает в JVM и читает файлы с помощью операционной системы.',lens:[604,109,421,193],direction:'out'},
  {at:1692000,view:Truth,trail:'Поиск в Reddit',title:'Где находится источник истины',detail:'Поисковый документ строится из данных основной базы.',lens:[613,126,435,168],direction:'out'},
  {at:chapters.cluster.start,view:Hierarchy,trail:cluster,title:'От кластера до сегмента',detail:'Индекс логический. Файлы его шардов лежат на конкретных узлах.',lens:[613,126,435,168],direction:'in'},
  {at:1823000,view:Roles,trail:cluster+'  /  Узлы',title:'Кто за что отвечает',detail:'Менеджер размещает копии, узлы данных выполняют работу, координатор собирает ответ.',lens:[770,244,318,83],direction:'out'},
  {at:1880860,view:Placement,trail:cluster+'  /  Размещение',title:'Две копии в разных зонах',detail:'Для настоящей отказоустойчивости важны и узел, и зона его размещения.',lens:[0,0,1120,448],direction:'in'},
  {at:chapters.routing.start,view:Allocation,trail:cluster+'  /  Индекс posts',title:'Восемь шардов на шести узлах',detail:'P — основная копия, R — реплика. Число узлов и число шардов различаются.',lens:[0,0,1120,448],direction:'in'},
  {at:1964880,view:WritePath,trail:cluster+'  /  Шард 5',title:'Путь записи',detail:'Индексатор отправляет один пост. Он попадает только в свой шард.',lens:[784,279,78,34],direction:'in'},
  {at:2020160,view:SearchPath,trail:cluster+'  /  Координатор',title:'Путь поиска',detail:'Сначала выбираются лучшие ID. Тексты загружаются только для победителей.',lens:[15,153,219,103],direction:'out'},
  {at:2080200,view:ReturnToService,trail:'Поиск в Reddit',title:'Ответ снова у Search Service',detail:'HTTP API, распределение и локальный поиск Lucene отработали вместе.',lens:[568,150,184,86],direction:'out'},
];
