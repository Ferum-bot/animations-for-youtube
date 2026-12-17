import type {SourceRegion} from '../Source';

// PDF point coordinates or CSS pixels in the original capture.
const asset = (name: string) => 'assets/013-ai-factcheck/scaling/' + name + '.webp';

export const pages = {
  // https://arxiv.org/pdf/2203.15556#page=1
  ch: {src: asset('ch'), bounds: [22, 32, 552, 414]},
  // https://arxiv.org/pdf/2203.15556#page=6
  iso: {src: asset('iso'), bounds: [24, 46, 548, 328]},
  // https://arxiv.org/pdf/2203.15556#page=6
  eq: {src: asset('eq'), bounds: [30, 398, 536, 350]},
  // https://arxiv.org/pdf/2203.15556#page=25
  fit: {src: asset('fit'), bounds: [30, 312, 536, 350]},
  // https://sites.socsci.uci.edu/~rfutrell/teaching/itl-davis/readings/shannon1951prediction.pdf#page=1
  sh: {src: asset('sh'), bounds: [0, 14, 378, 516]},
  // https://sites.socsci.uci.edu/~rfutrell/teaching/itl-davis/readings/shannon1951prediction.pdf#page=5
  letters: {src: asset('letters'), bounds: [0, 90, 378, 474]},
  // https://sites.socsci.uci.edu/~rfutrell/teaching/itl-davis/readings/shannon1951prediction.pdf#page=7
  guess: {src: asset('guess'), bounds: [0, 24, 378, 340]},
  // https://aclanthology.org/2022.acl-long.229.pdf#page=1
  truth: {src: asset('truth'), bounds: [32, 38, 530, 532]},
  // https://aclanthology.org/2022.acl-long.229.pdf#page=2
  fiction: {src: asset('fiction'), bounds: [40, 52, 510, 388]},
  // https://proceedings.mlr.press/v202/kandpal23a/kandpal23a.pdf#page=1
  plot: {src: asset('plot'), bounds: [14, 46, 580, 420]},
  // https://proceedings.mlr.press/v202/kandpal23a/kandpal23a.pdf#page=2
  dante: {src: asset('dante'), bounds: [16, 30, 580, 440]},
  // https://arxiv.org/pdf/2401.14196#page=1
  base: {src: asset('base'), bounds: [28, 66, 540, 470]},
  // https://arxiv.org/pdf/2401.14196#page=2
  train: {src: asset('train'), bounds: [42, 174, 512, 300]},
  // https://arxiv.org/pdf/2401.14196#page=9
  instruct: {src: asset('instruct'), bounds: [44, 456, 512, 344]},
  // https://arxiv.org/pdf/2401.14196#page=11
  result: {src: asset('result'), bounds: [60, 264, 478, 286]},
  // https://arxiv.org/pdf/2308.12950#page=3
  llama: {src: asset('llama'), bounds: [24, 0, 564, 354]},
  // https://www.deeplearningbook.org/contents/prob.html
  chapter: {src: asset('chapter'), bounds: [254, 24, 592, 582]},
  // https://www.deeplearningbook.org/contents/prob.html
  book: {src: asset('book'), bounds: [254, 214, 592, 486]},
  // https://www.penguinrandomhouse.com/books/657340/deep-learning-by-ian-goodfellow-yoshua-bengio-and-aaron-courville/
  cover: {src: asset('cover'), bounds: [0, 0, 331, 438]},
} as const satisfies Record<string, SourceRegion>;
