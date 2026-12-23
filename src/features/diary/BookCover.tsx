import type { ComponentChildren } from 'preact';
import { AnimalHead, Critter } from '../../components/Animals';
import type { CoverArt } from '../../trips/types';

const Hill = ({ y, h, fill }: { y: number; h: number; fill: string }) => <path d={`M0 ${y}q30 ${-h} 60 0t60 0V130H0Z`} fill={fill} />;
const Snow = ({ x, y, w, h, fill }: { x: number; y: number; w: number; h: number; fill: string }) => (
  <g transform={`translate(${x} ${y})`} stroke-linejoin="round">
    <path d={`M${-w / 2} 0 0 ${-h} ${w / 2} 0Z`} fill={fill} stroke={fill} stroke-width="4" />
    <path d={`M0 ${-h} ${w * 0.17} ${-h * 0.66} ${w * 0.05} ${-h * 0.72} ${-w * 0.03} ${-h * 0.6} ${-w * 0.17} ${-h * 0.66}Z`} fill="#fff" stroke="#fff" stroke-width="4" />
  </g>
);
const Stars = ({ n, h = 70, fill = '#fff6d8' }: { n: number; h?: number; fill?: string }) => (
  <g fill={fill}>{Array.from({ length: n }, (_, i) => <circle key={i} cx={(i * 47 + 9) % 118} cy={(i * 29 + 7) % h} r={i % 4 ? 0.9 : 1.7} />)}</g>
);

/** Sky colour and drawing of each cover, on a 120 × 130 field. */
const ART: Record<CoverArt, { sky: string; draw: ComponentChildren }> = {
  van: { sky: '#ffcf8a', draw: <>
    <circle cx="86" cy="44" r="17" fill="#ff8a00" /><Snow x={30} y={88} w={76} h={46} fill="#c98f7a" /><Hill y={86} h={18} fill="#7fb68c" /><Hill y={102} h={8} fill="#4d8f6b" />
    <path d="M30 78h38q6 0 9 6l5 9 6 2v13H26V82q0-4 4-4Z" fill="#fffaf0" /><path d="M33 83h13v10H33ZM50 83h16q3 0 4 3l4 7H50Z" fill="#9fd3ea" /><AnimalHead animal="giraffe" x={58} y={90} s={0.34} /><path d="M26 98h62v6H26Z" fill="#c4320a" /><circle cx="39" cy="109" r="6" fill="#17302f" /><circle cx="75" cy="109" r="6" fill="#17302f" />
  </> },
  glacier: { sky: '#a9dcef', draw: <>
    <Snow x={24} y={104} w={90} h={62} fill="#5f86a3" /><Snow x={98} y={104} w={84} h={52} fill="#7397b2" /><path d="M52 60q10 10 4 24t10 46h44q-26-20-24-40T70 58Z" fill="#fff" /><path d="M58 80l22 2M60 94l30 3M66 108l34 3" stroke="#a9dcef" stroke-width="3" stroke-linecap="round" />
    <g transform="translate(60 34)"><path d="M-26-12H26M0-12V-6" stroke="#17302f" stroke-width="2.500" stroke-linecap="round" /><path d="M-14-6H6q14 0 14 9 0 6-9 6H-8q-6 0-7-6l-17-3v-4h12Z" fill="#ff8a00" /><path d="M6-3q10 0 11 6H6Z" fill="#fffaf0" /><path d="M-8 14H14" stroke="#17302f" stroke-width="2.500" stroke-linecap="round" /></g><Critter animal="bear" x={86} y={122} s={0.42} hat="#ff8a00" />
  </> },
  tree: { sky: '#f7c6bd', draw: <>
    <Snow x={26} y={76} w={74} h={34} fill="#9d86a8" /><Snow x={90} y={76} w={86} h={42} fill="#86749b" /><path d="M0 76H120V130H0Z" fill="#8ec6d8" /><path d="M8 90H34M78 86h28M20 116h40M82 108h26" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity="0.7" />
    <path d="M62 104q-2-16 2-28M63 84q-8-8-14-10M64 80q8-8 16-8" fill="none" stroke="#5a3d2b" stroke-width="4" stroke-linecap="round" /><g fill="#ff8a00"><circle cx="46" cy="66" r="11" /><circle cx="62" cy="56" r="14" /><circle cx="80" cy="64" r="12" /><circle cx="64" cy="70" r="9" /></g><ellipse cx="63" cy="106" rx="16" ry="2.500" fill="#3f7f97" opacity="0.5" />
  </> },
  parachute: { sky: '#7cc4e8', draw: <>
    <path d="M10 40a7 7 0 0 1 4-13 10 10 0 0 1 18-3 8 8 0 0 1 14 5 6 6 0 0 1 0 11ZM78 96a6 6 0 0 1 3-11 9 9 0 0 1 16-3 7 7 0 0 1 12 5 5 5 0 0 1 0 9Z" fill="#fff" opacity="0.9" /><path d="M28 52q34-44 68 0-8-7-17 0-8-7-17 0-8-7-17 0-9-7-17 0Z" fill="#ff8a00" /><path d="M45 52q17-44 34 0-8-7-17 0-8-7-17 0Z" fill="#fffaf0" /><path d="M29 52 58 78M45 52 60 78M79 52 64 78M95 52 66 78" stroke="#17302f" stroke-width="1.200" /><Critter animal="giraffe" x={59} y={98} s={0.55} hat="#c4320a" /><Hill y={116} h={12} fill="#5aa37f" />
  </> },
  glowworm: { sky: '#0f2c4a', draw: <>
    <path d="M0 0H120V40q-10 14-18 0-8 22-18 2-6 16-16 0-10 24-20-2-8 16-16 0-8 18-16-2-8 10-16 0Z" fill="#081a2e" /><Stars n={34} h={58} fill="#7ff0d2" /><path d="M0 96H120V130H0Z" fill="#164b66" /><Stars n={9} h={14} fill="#7ff0d2" /><g fill="#7ff0d2" opacity="0.4">{[14, 38, 84, 104].map((x) => <rect key={x} x={x} y="102" width="2" height="12" rx="1" />)}</g><AnimalHead animal="bunny" x={48} y={88} s={0.52} /><AnimalHead animal="mouse" x={70} y={88} s={0.52} hat="#ff8a00" /><path d="M24 94H98q-4 16-14 16H38q-10 0-14-16Z" fill="#c98f5a" />
  </> },
  gondola: { sky: '#bfe3d6', draw: <>
    <Snow x={92} y={100} w={90} h={54} fill="#6d93a8" /><Hill y={92} h={26} fill="#5aa37f" /><path d="M-4 66 124 22" stroke="#17302f" stroke-width="2" /><g transform="translate(56 45)"><path d="M0 0V12" stroke="#17302f" stroke-width="3" /><rect x="-19" y="12" width="38" height="32" rx="9" fill="#c4320a" /><rect x="-14" y="17" width="28" height="15" rx="4" fill="#d8f0fa" /><AnimalHead animal="sheep" x={-5} y={27} s={0.42} /><AnimalHead animal="giraffe" x={8} y={27} s={0.42} hat="#ffc04d" /></g><path d="M0 120q40-16 74-6t46-8" fill="none" stroke="#fffaf0" stroke-width="7" stroke-linecap="round" />
  </> },
  raft: { sky: '#cfeadd', draw: <>
    <Snow x={24} y={76} w={70} h={48} fill="#5b8b7c" /><Snow x={92} y={76} w={84} h={58} fill="#4b7a6c" /><path d="M0 74q30-8 60 0t60 0V130H0Z" fill="#36b0b8" /><path d="M8 88q8-5 16 0t16 0M74 84q8-5 16 0t16 0M20 120q8-5 16 0t16 0M78 116q8-5 16 0t16 0" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" /><AnimalHead animal="bear" x={46} y={90} s={0.55} hat="#ffc04d" /><AnimalHead animal="bunny" x={72} y={90} s={0.55} /><path d="M18 94q42 14 84 0 2 16-16 16H34q-18 0-16-16Z" fill="#ff8a00" /><path d="M84 74 98 112" stroke="#5a3d2b" stroke-width="3" stroke-linecap="round" /><ellipse cx="99" cy="114" rx="4" ry="7" fill="#c4320a" transform="rotate(-18 99 114)" />
  </> },
  leaves: { sky: '#fbe3b6', draw: <>
    <Hill y={96} h={14} fill="#c98a3c" /><g fill="#5a3d2b"><rect x="25" y="60" width="6" height="46" rx="2" /><rect x="90" y="52" width="7" height="56" rx="2" /></g><g fill="#e2541b"><circle cx="28" cy="46" r="19" /><circle cx="14" cy="58" r="12" /><circle cx="42" cy="58" r="12" /></g><g fill="#f5a623"><circle cx="93" cy="34" r="22" /><circle cx="76" cy="48" r="13" /><circle cx="110" cy="48" r="13" /></g><g fill="#c4320a">{[[58, 30], [64, 62], [52, 80], [72, 78], [60, 100]].map(([x, y]) => <path key={x + y} transform={`translate(${x} ${y}) rotate(${x * 7})`} d="M0-5q6 5 0 10-6-5 0-10Z" />)}</g><Critter animal="giraffe" x={58} y={122} s={0.62} hat="#12805c" />
  </> },
  peak: { sky: '#5b7fb5', draw: <>
    <Stars n={14} h={50} /><Snow x={18} y={100} w={70} h={42} fill="#3f5f8c" /><Snow x={68} y={104} w={122} h={82} fill="#2f4d78" /><Hill y={104} h={8} fill="#a58d4d" /><path d="M0 112q60 12 120 0" fill="none" stroke="#fffaf0" stroke-width="3" /><path d="M0 100q60 14 120 0" fill="none" stroke="#fffaf0" stroke-width="1.500" /><path d="M20 103v12M40 106v12M60 107v11M80 106v12M100 103v12" stroke="#fffaf0" stroke-width="1.500" /><Critter animal="giraffe" x={46} y={117} s={0.42} hat="#ff8a00" /><Critter animal="sheep" x={74} y={117} s={0.42} />
  </> },
  church: { sky: '#241f4d', draw: <>
    <path d="M-10 60Q50 40 130-14V22Q70 62-10 92Z" fill="#7a6bc4" opacity="0.5" /><Stars n={36} h={72} /><Snow x={24} y={92} w={80} h={24} fill="#3f3a74" /><Snow x={98} y={92} w={70} h={30} fill="#38336a" /><path d="M0 90H120V106H0Z" fill="#4a6fae" /><Hill y={106} h={8} fill="#2c4a44" /><path d="M42 106V84L58 70 74 84V106Z" fill="#c9b79a" /><path d="M38 86 58 68 78 86" fill="none" stroke="#5a4636" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M58 60V52M54.500 55H61.500" stroke="#fff6d8" stroke-width="2" /><path d="M53 106V95q5-7 10 0v11Z" fill="#ffc04d" /><Critter animal="mouse" x={94} y={118} s={0.42} />
  </> },
  plane: { sky: '#f59a72', draw: <>
    <circle cx="30" cy="82" r="20" fill="#ffd27a" /><path d="M0 88q30-10 60 0t60 0V130H0Z" fill="#b9527a" /><path d="M0 104q30-10 60 0t60 0V130H0Z" fill="#7d3b6b" /><path d="M8 62Q34 60 48 50" fill="none" stroke="#fff" stroke-width="2.500" stroke-dasharray="5 5" stroke-linecap="round" /><g transform="translate(76 40) rotate(-18)"><path d="M-30-3-37-17h9l11 13H20q13 1 13 7t-13 7h-40q-10-1-10-14Z" fill="#fffaf0" /><path d="M-4 5-16 24h10L12 5Z" fill="#17302f" /><g fill="#17302f"><circle cx="-10" cy="1" r="2" /><circle cx="-2" cy="1" r="2" /><circle cx="6" cy="1" r="2" /></g><path d="M20-2q8 0 10 4H20Z" fill="#7cc4e8" /></g>
  </> },
  practice: { sky: '#d9e6ee', draw: <>
    <Hill y={106} h={8} fill="#8fc09a" /><Critter animal="giraffe" x={48} y={114} s={1.150} hat="#ff8a00" /><g transform="translate(96 60) rotate(28)"><path d="M-5-26H5V18L0 28-5 18Z" fill="#ffc04d" /><path d="M-5-26H5v7H-5Z" fill="#f2907f" /><path d="M-2.500 23 0 28 2.500 23Z" fill="#17302f" /></g>
  </> },
};

type Props = { art?: CoverArt; series: string; volume: string; title: string };

/** What a volume looks like before its day is over: wrapped, with only the number showing. */
export function SecretCover({ series, volume }: Pick<Props, 'series' | 'volume'>) {
  return (
    <span class="cover is-secret">
      <svg viewBox="0 0 120 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <g fill="#ffd27a">{[[14, 20, 1.6], [102, 14, 1.2], [26, 104, 1.2], [96, 96, 1.8], [60, 8, 1], [110, 58, 1], [8, 64, 1]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}</g>
        <g fill="none" stroke="#ffd27a" stroke-width="1.6" stroke-linecap="round"><circle cx="60" cy="62" r="33" stroke-width="1" stroke-dasharray="1 5" /><path d="M60 22v7M60 95v7M20 62h7M93 62h7" /></g><circle cx="60" cy="62" r="33" fill="#ffd27a" opacity="0.12" /><circle cx="60" cy="62" r="24" fill="#ffd27a" />
        <text x="60" y="75" text-anchor="middle">？</text>
      </svg>
      <span class="cover-top"><span class="cover-series">{series}</span><span class="cover-vol">{volume}</span></span>
      <span class="cover-title">封面還沒揭曉</span>
    </span>
  );
}

/** The front of one volume. Sized by its container; everything inside follows. */
export function BookCover({ art = 'van', series, volume, title }: Props) {
  const { sky, draw } = ART[art];
  return (
    <span class="cover" style={{ background: sky }}>
      <svg viewBox="0 0 120 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">{draw}</svg>
      <span class="cover-top"><span class="cover-series">{series}</span><span class="cover-vol">{volume}</span></span>
      <span class="cover-title">{title}</span>
    </span>
  );
}
