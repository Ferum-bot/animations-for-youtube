import {captures as benchmarks} from '../../animations/p04-a05-million-connections/captures';
import {publications as benchPubs} from '../../animations/p04-a05-million-connections/story';
import {captures as jetty} from '../../animations/p04-a04-memory-publications/captures';
import {publications as memoryPubs} from '../../animations/p04-a04-memory-publications/story';
import {captures as browser} from '../../animations/p04-a06-browser-backpressure/captures';
import {pages as browserDocs} from '../../animations/p04-a06-browser-backpressure/story';
import {captures as streams} from '../../animations/p04-a07-websocket-stream/captures';
import {pages as streamDocs} from '../../animations/p04-a07-websocket-stream/story';

type Bounds = {width:number;height:number;marks:readonly (readonly (readonly [number,number,number,number])[])[]};
type Publisher = {publisher:string;url:string;date?:string};
export type Page = Bounds & Publisher & {asset:string};
function page(asset:string, pub:Publisher, capture:Bounds): Page { return {...capture,...pub,asset}; }
function crop(asset:string,publisher:string,url:string,width:number,height:number,marks:Bounds['marks']=[],date?:string): Page {
  return page(asset,{publisher,url,date},{width,height,marks});
}
const nginx='https://nginx.org/en/docs/http/websocket.html';
const spec='https://websockets.spec.whatwg.org/#the-websocket-interface';
const heroku='https://devcenter.heroku.com/articles/websocket-security#authentication-authorization';
export const sources = {
  upgrade:crop('vertical/nginx-upgrade.webp','NGINX · WebSocket proxying',nginx,756,330,[[[46,125,117,18]]]),
  idle:crop('vertical/nginx-idle.webp','NGINX · WebSocket proxying',nginx,756,330,[[[469,125,35,18],[24,147,311,18]]]),
  gitlab:crop('vertical/gitlab-revoke.webp','GitLab · Patch Release 17.8.2','https://docs.gitlab.com/releases/patches/patch-release-gitlab-17-8-2-released/#actioncable-does-not-invalidate-tokens-after-revocation',756,330,[[[684,125,58,20],[16,151,454,20]]]),
  capacity:page('memory/benchmarks/capacity.webp',benchPubs.phoenix,benchmarks.capacity),
  clients:page('memory/benchmarks/clients.webp',benchPubs.phoenix,benchmarks.clients),
  broadcast:page('memory/benchmarks/broadcast.webp',benchPubs.phoenix,benchmarks.broadcast),
  baseline:page('memory/benchmarks/baseline.webp',benchPubs.centrifugo,benchmarks.baseline),
  million:page('memory/benchmarks/million.webp',benchPubs.centrifugo,benchmarks.million),
  traffic:page('memory/benchmarks/traffic.webp',benchPubs.centrifugo,benchmarks.traffic),
  cloudflare:crop('access/waf/cloudflare.webp','Cloudflare · WebSockets','https://developers.cloudflare.com/network/websockets/#compatibility-notes',960,461,[],'14.08.2026'),
  armor:crop('access/waf/google-passage.webp','Google Cloud Armor','https://docs.cloud.google.com/armor/docs/security-policy-overview#websocket',716,187,[[[518,80,165,19],[12,104,223,19]],[[136,152,375,19]]],'18.11.2026'),
  constructor:crop('access/browser/spec.webp','WHATWG · WebSockets Standard',spec,700,107,[],'12.11.2026'),
  query:crop('access/browser/query.webp','OWASP · WebSocket Security Cheat Sheet','https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html',752,68),
  ticket:crop('access/browser/ticket.webp','Heroku · WebSocket Security',heroku,722,70),
  score:crop('memory/evil-martians-scoreboard.png','Evil Martians · Martian Chronicles','https://evilmartians.com/chronicles/choose-your-fighter-benchmarking-5-websocket-servers-for-nodejs#the-scoreboard',1440,585,[[[1057,167,301,40]],[[1057,260,301,40]]],'24.06.2026'),
  request:page('memory/publications/request.webp',{...memoryPubs.jetty,publisher:memoryPubs.jetty.source},jetty.request),
  results:page('memory/publications/results.webp',{...memoryPubs.jetty,publisher:memoryPubs.jetty.source},jetty.results),
  send:page('memory/backpressure/send.webp',browserDocs.send,browser.send),
  buffer:page('memory/backpressure/buffer.webp',browserDocs.buffer,browser.buffer),
  incoming:page('memory/backpressure/incoming.webp',browserDocs.incoming,browser.incoming),
  stream:page('memory/websocket-stream/chrome.webp',streamDocs.chrome,streams.chrome),
  experimental:page('memory/websocket-stream/mdn.webp',streamDocs.mdn,streams.mdn),
  netty:crop('vertical/netty-mark.webp','Netty · WriteBufferWaterMark','https://netty.io/4.1/api/io/netty/channel/WriteBufferWaterMark.html',756,330,[[[181,125,135,16]]]),
  spring:crop('vertical/spring-limit.webp','Spring · WebSocketSession','https://docs.spring.io/spring-framework/docs/current/javadoc-api/org/springframework/web/socket/handler/ConcurrentWebSocketSessionDecorator.html',756,330,[[[681,125,49,16],[12,147,66,16]]]),
} as const;
export type SourceId = keyof typeof sources;
