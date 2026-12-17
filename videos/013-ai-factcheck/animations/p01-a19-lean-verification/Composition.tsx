import {articleSequence, type Shot} from '../../shared/ArticleSequence';
import {Statements} from './Statements';
import {Xena, Community, Article, FinalRemark} from './Formalisation';
import {Postmortem, FirstFix, SecondFix, Checks, Theorems} from './Verification';
import {Association, Declaration, Methods} from './Mathematics';
import {Prize, Rules} from './Clay';

// Times relative to 07:36:00 in CapCut 1215. The second take begins at +114300 ms.
// A page stays opaque until the following page has covered it.
const shots: readonly Shot[] = [
  {from: 2640, until: 28860, scene: Statements, fadeOut: 430},
  {from: 29240, until: 32920, scene: Xena},
  {from: 32560, until: 37260, scene: Community},
  {from: 36900, until: 56720, scene: Article},
  {from: 56360, until: 61260, scene: FinalRemark, fadeOut: 470},
  {from: 64120, until: 69860, scene: Postmortem, fadeOut: 390},
  {from: 69900, until: 82660, scene: FirstFix},
  {from: 82300, until: 88700, scene: SecondFix, fadeOut: 490},
  {from: 93180, until: 103260, scene: Checks},
  {from: 102900, until: 113700, scene: Theorems, fadeOut: 460},
  {from: 114720, until: 132990, scene: Association, fadeOut: 430},
  {from: 133350, until: 158260, scene: Declaration, fadeOut: 470},
  {from: 158620, until: 181220, scene: Methods, fadeOut: 470},
  {from: 182080, until: 191290, scene: Prize},
  // Leave the closing line to the presenter, starting with the pause at 11:06:00.
  {from: 190930, until: 210000, scene: Rules, fadeOut: 500},
];

export default articleSequence('Проверка Lean, позиции математиков и правила премии Клэя', 'lean-verification', shots, 'presenter');
