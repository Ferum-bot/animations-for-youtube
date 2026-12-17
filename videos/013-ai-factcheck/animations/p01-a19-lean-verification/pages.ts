import type {SourceRegion} from '../../shared/Source';

const asset = (page: string) => `assets/013-ai-factcheck/lean-verification/${page}.webp`;

// Browser crops retain the page's CSS coordinates. The MIT summary is shared with 16–18.
export const pages = {
  // https://xenaproject.wordpress.com/2026/11/12/and-the-proof-is-checked-in-lean/
  xena: {src: asset('xena'), bounds: [0, 0, 1100, 1040]},
  // https://xenaproject.wordpress.com/2026/11/12/and-the-proof-is-checked-in-lean/
  remark: {src: asset('remark'), bounds: [64, 3992, 704, 512]},
  // https://leanprover-community.github.io/blog/posts/riemann-hypothesis/
  community: {src: asset('community'), bounds: [116, 116, 928, 1056]},
  // https://arxiv.org/abs/2610.08144
  article: {src: asset('article'), bounds: [0, 0, 1130, 814]},
  // https://leodemoura.github.io/blog/2026-8-24-postmortem-for-the-kernel-soundness-bug-hunt/
  postmortem: {src: asset('postmortem'), bounds: [0, 0, 1080, 616]},
  // https://lean-lang.org/doc/reference/latest/releases/v4.32.1/
  july22: {src: asset('july22'), bounds: [0, 0, 1170, 724]},
  // https://lean-lang.org/doc/reference/latest/releases/v4.32.2/
  july28: {src: asset('july28'), bounds: [0, 0, 1170, 724]},
  // https://math.mit.edu/~drew/grh/
  theorems: {src: asset('theorems'), bounds: [60, 3040, 960, 1040]},
  // https://www.ahmath.org/statements
  ahm: {src: asset('ahm'), bounds: [0, 0, 1180, 980]},
  // https://terrytao.wordpress.com/2026/09/11/a-severe-misalignment-of-ai-in-mathematics/
  tao: {src: asset('tao'), bounds: [0, 0, 1040, 1376]},
  // https://www.claymath.org/millennium/riemann-hypothesis/
  clay: {src: asset('clay'), bounds: [0, 0, 1140, 840]},
  // https://www.claymath.org/millennium-problems/rules/
  rules: {src: asset('rules'), bounds: [0, 0, 1120, 1216]},
  // https://math.mit.edu/~drew/grh/
  mit: {src: 'assets/013-ai-factcheck/lean-proof/mit.webp', bounds: [0, 0, 1080, 890]},
} as const satisfies Record<string, SourceRegion>;
