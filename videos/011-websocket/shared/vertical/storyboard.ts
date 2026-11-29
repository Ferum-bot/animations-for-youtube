import type {SourceId} from './sources';
import type {StationId} from '../../animations/p02-a01-network-route/route';
import type {BeatKind} from '../../animations/p01-a02-reconnect-treatment/beats';

export type Station = readonly [StationId, string];
export type Reading = {kind:'source'; page:SourceId; marks?:readonly number[]; original:string; ru:string};
export type Illustration =
  | Reading
  | {kind:'timer'; clock:'idle'|'lifetime'; reset?:boolean}
  | {kind:'route'; stops:readonly Station[]; active:number; note:string}
  | {kind:'tcp'; split:boolean; restart?:boolean}
  | {kind:'exchange'; step:'request'|'strip'|'fail'|'forward'|'switch'|'tunnel'}
  | {kind:'levels'; level:BeatKind; note:string}
  | {kind:'access'; step:'revoked'|'identity'|'subscription'|'action'; note:string}
  | {kind:'network'; clock:number; note:string}
  | {kind:'queue'; fill:number; label:string; receiver:string; status:string}
  | {kind:'bars'; rows:readonly (readonly [string,number,string])[]; max:number; note:string}
  | {kind:'code'; title:string; lines:readonly string[]; active:number; note:string}
  | {kind:'questions'; active:number}
  | {kind:'mascot'; note:string};
export type Beat = {at:number; title:string; show:Illustration; tiktok?:Illustration};
export type Edit = {slug:string; title:string; hook:string; speechMs:number; holdMs:number; captions:readonly {at:number;text:string}[]};
