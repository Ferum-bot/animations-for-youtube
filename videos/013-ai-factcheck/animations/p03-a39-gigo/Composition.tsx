import {articleSequence} from '../../shared/ArticleSequence';
import {Original, Gospel} from './Acronym';
import {Babbage, Hoos, Passage} from './Documents';

// Local time starts at 17:34:20 in the 30 fps CapCut timeline.
// The pause between the two authors belongs to the presenter.
export default articleSequence('GIGO — Бэббидж и Ида Хус', 'gigo', [
  {from: 0, until: 11480, scene: Original, fadeOut: 340},
  {from: 11500, until: 35470, scene: Babbage, fadeOut: 440},
  {from: 53400, until: 59300, scene: Hoos, fadeOut: 240},
  {from: 59200, until: 61660, scene: Passage, fadeOut: 200},
  {from: 61600, until: 68800, scene: Gospel, fadeOut: 460},
], 'finale-host');
