import type { Sky } from '../lib/sky';

export const Stops = ({ of }: { of: [string, string, number?][] }) => <>{of.map(([offset, color, o = 1]) => <stop key={offset} offset={offset} stop-color={color} stop-opacity={o} />)}</>;
export const Cloud = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 20a14 14 0 0 1 6-27 20 20 0 0 1 37-6 16 16 0 0 1 27 9 12 12 0 0 1 2 24Z" fill="var(--sc-cloud)" />
);
export const Tree = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-3" y="-16" width="6" height="18" rx="2" fill="#8a5a3b" /><path d="M0-66 18-30H9L22-10H-22L-9-30H-18Z" fill="var(--sc-tree)" stroke="var(--sc-tree)" stroke-width="5" stroke-linejoin="round" /></g>
);

const STARS: [number, number][] = [[14, 26], [168, 20], [256, 28], [360, 132], [18, 158], [380, 40], [120, 170], [70, 184], [376, 186], [-70, 70], [-140, 120], [-220, 40], [440, 60], [500, 118], [580, 50]];
/** The Southern Cross with its two pointers. */
const CROSS: [number, number, number][] = [[262, 108, 2.6], [256, 158, 2.8], [238, 130, 2.4], [277, 134, 2.2], [269, 146, 1.4], [214, 172, 2.4], [198, 164, 2.6]];

/** Sun low and large at either end of the day, small and high at noon; stars, moon and a shooting star after dark. */
export function SkyArt({ sky }: { sky: Sky }) {
  if (sky === 'night') {
    return (
      <g class="stars" fill="#fff6d8">
        <path class="moon" d="M330 34a30 30 0 1 0 22 46 25 25 0 0 1-22-46Z" />
        {STARS.map(([x, y], i) => <circle key={i} class="twinkle" style={{ animationDelay: `${(i * 0.7) % 3}s` }} cx={x} cy={y} r={i % 3 ? 1.5 : 2.3} />)}
        {CROSS.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}
        <path class="shooting" d="M0 0 60-22" stroke="#fff6d8" stroke-width="2.4" stroke-linecap="round" />
      </g>
    );
  }
  const [x, y, r] = sky === 'day' ? [312, 66, 25] : sky === 'dawn' ? [96, 214, 34] : [300, 212, 40];
  return (
    <g class="sun">
      <defs><radialGradient id="sky-sun"><Stops of={[['0', 'var(--sc-sun)', 0.8], ['0.35', 'var(--sc-sun)', 0.35], ['1', 'var(--sc-sun)', 0]]} /></radialGradient></defs>
      <circle class="sun-glow" cx={x} cy={y} r={r * 3.6} fill="url(#sky-sun)" /><circle cx={x} cy={y} r={r} fill="var(--sc-sun)" />
    </g>
  );
}
