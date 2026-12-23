import type { Sky } from '../lib/sky';
import { Critter } from './Animals';
import { Cloud, SkyArt, Stops, Tree } from './SkyArt';

const CX = 195;
const CY = 470;
const R = 214;

/** Something standing on the planet's surface, `deg` clockwise from the top. */
const On = ({ deg, children }: { deg: number; children: preact.ComponentChildren }) => <g transform={`rotate(${deg} ${CX} ${CY}) translate(${CX} ${CY - R})`}>{children}</g>;

const Peaks = () => (
  <g stroke-linejoin="round">
    <path d="M-62 6-22-66 10-22 32-54 70 6Z" fill="var(--sc-peak)" stroke="var(--sc-peak)" stroke-width="8" />
    <path d="M-22-66-6-44-16-46-24-36-34-42ZM32-54 44-34 34-38 24-34 20-37Z" fill="#fff" stroke="#fff" stroke-width="5" />
  </g>
);
const City = () => (
  <g>
    <rect x="-46" y="-48" width="24" height="54" rx="3" fill="#e8866c" /><rect x="-18" y="-78" width="26" height="84" rx="3" fill="#2f7f87" /><rect x="12" y="-58" width="22" height="64" rx="3" fill="#f2b45a" /><path d="M-5-78V-94" stroke="#2f7f87" stroke-width="4" stroke-linecap="round" />
    <path d="M-39-38h10M-39-26h10M-39-14h10M-11-66h12M-11-52h12M-11-38h12M-11-24h12M18-46h10M18-32h10M18-18h10" stroke="var(--sc-window)" stroke-width="5" stroke-linecap="round" />
  </g>
);
const Beach = () => (
  <g>
    <ellipse cx="0" cy="4" rx="66" ry="10" fill="#f3d9a4" />
    <path d="M-26 4q8-34 2-62" fill="none" stroke="#a06a42" stroke-width="7" stroke-linecap="round" />
    <path d="M-24-60q-26-14-38 8 20-8 38-8Zq26-18 42 2-22-6-42-2Zq-12-24-32-20 20 6 32 20Zq10-26 30-24-18 8-30 24Z" fill="#3f9a6c" stroke="#3f9a6c" stroke-width="5" stroke-linejoin="round" />
    <path d="M30 4 36-34" stroke="#fffaf0" stroke-width="4" stroke-linecap="round" /><path d="M8-32Q34-66 64-26Z" fill="#ef7f63" /><path d="M26-31Q36-52 35-49 46-40 46-28Z" fill="#fffaf0" />
  </g>
);
const Camp = () => (
  <g>
    <Tree x={-44} y={4} s={0.7} /><Tree x={48} y={4} s={0.9} />
    <path d="M-28 5 2-42 34 5Z" fill="#f2b45a" stroke="#f2b45a" stroke-width="5" stroke-linejoin="round" /><path d="M-6 5 2-28 12 5Z" fill="#8a4d1e" />
  </g>
);
const Lighthouse = () => (
  <g>
    <path d="M-13 5-8-60H10L15 5Z" fill="#fffaf0" /><path d="M-11-16-10-32H12L13-16ZM-9.500-44-8.500-56H10.500L11-44Z" fill="#e8685a" /><rect x="-7" y="-74" width="16" height="14" rx="2" fill="var(--sc-window)" /><path d="M-11-74 1-88 13-74Z" fill="#e8685a" />
    <path d="M20 5V-20L38-34 56-20V5Z" fill="#fff3df" /><path d="M14-18 38-38 62-18" fill="none" stroke="#2f7f87" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
  </g>
);
const Temple = () => (
  <g fill="#d8584a"><path d="M-34-52Q0-42 34-52V-43Q0-34-34-43Z" stroke="#d8584a" stroke-width="4" stroke-linejoin="round" /><rect x="-26" y="-32" width="52" height="7" rx="2" /><path d="M-24-44h8V5h-10ZM16-44h8L26 5H16Z" /></g>
);

/** Five friends walking round a small world, the giraffe in front: any trip could be next. Decoration only. */
export function LittlePlanet({ sky }: { sky: Sky }) {
  return (
    <svg class="roadtrip planet" viewBox="0 0 390 420" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="lp-land" cx="0.4" cy="0.1" r="0.9"><Stops of={[['0', 'var(--sc-hill-1-lit)'], ['1', 'var(--sc-hill-2)']]} /></radialGradient>
        <clipPath id="lp-clip"><circle cx={CX} cy={CY} r={R} /></clipPath>
      </defs>
      <SkyArt sky={sky} />
      <g class="scroll scroll-sky">{[-480, 0, 480, 960].map((t) => <g key={t} transform={`translate(${t} 0)`}><Cloud x={14} y={196} s={0.6} /><Cloud x={330} y={164} s={0.7} /><Cloud x={-130} y={150} s={0.8} /></g>)}</g>
      <g class="balloon"><path d="M70 210q-24-18-24-40a26 26 0 0 1 52 0q0 22-24 40Z" fill="#e8685a" /><path d="M66 210q-9-18-9-40 0-22 15-26 15 4 15 26 0 22-9 40Z" fill="#fbd38a" /><path d="M65 212 67 222M79 212 77 222" stroke="#6b4a33" stroke-width="1.600" /><rect x="65" y="221" width="14" height="10" rx="3" fill="#8a5a3b" /></g>
      <circle cx={CX} cy={CY} r={R + 34} fill="var(--sc-cloud)" opacity="0.16" />
      <g class="planet-turn">
        <circle cx={CX} cy={CY} r={R} fill="url(#lp-land)" />
        <g clip-path="url(#lp-clip)">
<g fill="var(--sc-lake)"><ellipse cx="306" cy="378" rx="58" ry="30" transform="rotate(38 306 378)" /><ellipse cx="338" cy="412" rx="34" ry="24" /><ellipse cx="76" cy="430" rx="50" ry="28" transform="rotate(-58 76 430)" /><ellipse cx="180" cy="620" rx="80" ry="30" /><ellipse cx="190" cy="352" rx="34" ry="13" transform="rotate(-6 190 352)" /></g>
          <circle cx={CX} cy={CY} r={R - 11} fill="none" stroke="var(--sc-path)" stroke-width="9" stroke-dasharray="20 13" stroke-linecap="round" />
        </g>
        <On deg={34}><Peaks /></On><On deg={84}><City /></On><On deg={138}><Camp /></On><On deg={190}><Beach /></On><On deg={242}><Lighthouse /></On><On deg={290}><Temple /></On><On deg={328}><Tree x={-14} y={4} s={0.8} /><Tree x={16} y={4} s={0.6} /></On>
      </g>
      {([['bear', -30, 0.8], ['sheep', -20.500, 0.74], ['bunny', -11, 0.74]] as const).map(([animal, deg, s], i) => (
        <On key={animal} deg={deg}>
          <ellipse cy="1" rx="22" ry="3" fill="#17302f" opacity="0.18" />
          <g class={`walker walker-${i + 1}`}><Critter animal={animal} x={0} y={0} s={s} /></g>
        </On>
      ))}
      <On deg={4}>
        <ellipse cy="1" rx="32" ry="4" fill="#17302f" opacity="0.18" />
        <g class="walker"><Critter animal="giraffe" x={0} y={0} s={1.05} hat="#ffc04d" /><Critter animal="mouse" x={-13} y={-46} s={0.5} /></g>
        <g class="case"><path d="M36-20V-34h12v14" fill="none" stroke="#6b4a33" stroke-width="4" stroke-linejoin="round" /><rect x="27" y="-24" width="30" height="22" rx="6" fill="#e8685a" /><path d="M35-24v22M49-24v22" stroke="#fffaf0" stroke-width="3" /></g>
      </On>
      <g class="jet"><path d="M-150 10Q-70 2-22 4" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" opacity="0.9" /><path d="M-20 8-26-10h8l10 9H18q12 1 14 7-2 5-14 5H-12q-6 0-8-3Z" fill="#fffaf0" /><path d="M8 4-6 20h-8L-6 4Z" fill="#e8685a" /><path d="M20 1h6" stroke="#2f7f87" stroke-width="4" stroke-linecap="round" /></g>
    </svg>
  );
}
