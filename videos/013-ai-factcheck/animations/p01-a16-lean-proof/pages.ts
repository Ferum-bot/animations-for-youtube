import type {SourceRegion} from '../../shared/Source';

export const imagePath = (name: string) => `assets/013-ai-factcheck/lean-proof/${name}.webp`;

// PDF positions are in points (8 px/pt). Browser positions are CSS pixels (3x).
export const pages = {
  // https://alpo.ge/remark.pdf — pages 1 and 2, plus thumbnails of all four pages.
  first: {src: imagePath('first'), bounds: [0, 0, 612, 792]},
  second: {src: imagePath('second'), bounds: [96, 192, 420, 316]},
  // https://github.com/leanprover-community/riemann-hypothesis/blob/original/src/Main.lean
  github: {src: imagePath('github'), bounds: [0, 0, 1340, 950]},
  // https://lean-lang.org/
  lean: {src: imagePath('lean'), bounds: [0, 0, 1240, 880]},
  // https://math.mit.edu/~drew/grh/ — Summary of the November 20 submission.
  mit: {src: imagePath('mit'), bounds: [0, 0, 1080, 890]},
  // https://terrytao.wordpress.com/2026/11/24/g-r-h-polymath/
  polymath: {src: imagePath('polymath'), bounds: [350, 310, 560, 440]},
} as const satisfies Record<string, SourceRegion>;
