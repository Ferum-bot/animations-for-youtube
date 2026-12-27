import type {CodeLine} from '@channel/motion-v2';

// Price Tracker v11, pp. 12–13. One product throughout the example.
const contract = [
  {text: 'GET /products/lookup?url=<ссылка на товар>', field: 'url'},
  {text: 'GET /products/lookup?marketplace=ozon', field: 'external'},
  {text: '                    &external_id=1234567', field: 'external'},
  {text: '→ { product_id: 42, marketplace: "ozon", title, image }', field: 'id'},
  {text: '', field: 'newProduct'},
  {text: 'GET /products/{id}/history?kind=shelf&region=default', field: 'history'},
  {text: '→ { currency: "RUB", in_stock: true,', field: null},
  {text: '    points: [[1797936000, 299000],', field: 'points'},
  {text: '             [1798022400, 279000]],', field: 'points'},
  {text: '    last_checked_at: 1798036000 }', field: 'checked'},
  {text: '', field: null},
  {text: 'POST /subscriptions', field: 'subscribe'},
  {text: '{ product_id, threshold: 250000, channel: "push" }', field: 'subscribe'},
  {text: '→ { sub_id }', field: null},
  {text: 'DELETE /subscriptions/{id}', field: null},
  {text: 'POST /push-addresses  { endpoint, keys }', field: null},
  {text: '', field: null},
  {text: 'POST /observations', field: 'observations'},
  {text: '   { install_id, observations: [{', field: 'source'},
  {text: '       marketplace, external_id, variant, region,', field: null},
  {text: '       price_kind, price_minor, currency, in_stock,', field: null},
  {text: '       observed_at, parser_version }] }', field: null},
  {text: '→ 202 Accepted', field: 'accepted'},
  {text: '', field: 'processing'},
] as const satisfies readonly CodeLine[];

export type Field = Exclude<typeof contract[number]['field'], null>;

// Keep the ID visible as it passes from lookup to the two subsequent requests.
export const contractAt = (ms: number): readonly CodeLine<Field>[] => contract.map(line => {
  if (line.field === 'newProduct' && ms >= 31000 && ms < 37200) {
    return {...line, text: '# Новый товар → каталог → первая проверка'};
  }
  if (line.field === 'processing' && ms >= 61300) {
    return {...line, text: '# Принято в обработку. Цена ещё не подтверждена.'};
  }
  if (line.field === 'history' && ms >= 26900) {
    return {...line, text: line.text.replace('{id}', '42')};
  }
  if (line.field === 'subscribe' && ms >= 29000) {
    return {...line, text: line.text.replace('product_id,', 'product_id: 42,')};
  }
  return line;
});
