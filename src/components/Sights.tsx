import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';

/*
 * What the van passes: birds, places and people of Aotearoa. Each is drawn standing on 0,0.
 * One comes by at a time in each lane; tap it to learn its name and collect it.
 */

const SKIN = '#b77b58';
const HAIR = '#2b1d18';
const INK = '#17302f';

/** A kapa haka performer: feet wide, knees bent, flax skirt swinging. */
const Performer = ({ x, wahine, delay = 0 }: { x: number; wahine?: boolean; delay?: number }) => (
  <g transform={`translate(${x} 0)`}>
    <g class="haka" style={{ animationDelay: `${delay}s` }}>
      <path d="M-5-22-13-11-11 0M5-22 13-11 11 0" fill="none" stroke={SKIN} stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      {wahine && <path d="M-7-58Q-12-46-9-34H9Q12-46 7-58Z" fill={HAIR} />}
      <rect x="-9" y="-47" width="18" height="24" rx="7" fill={wahine ? '#8f2417' : SKIN} />
      {wahine && <path d="M-9-34H9M-9-29H9" stroke="#fffaf0" stroke-width="2" stroke-dasharray="3 2" />}
      <path d="M-10-27H10L14-9H-14Z" fill="#ecd9a8" /><path d="M-7-26-9-10M-2-26-3-10M3-26 4-10M8-26 10-10" stroke={INK} stroke-width="2" stroke-dasharray="4 2" /><path d="M-10-27H10" stroke="#8f2417" stroke-width="3" />
      <g class="haka-arms" fill="none" stroke={SKIN} stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"><path d="M-8-42-20-46-18-61" /><path d="M8-42 20-37 9-31" /></g>
      <circle cy="-55" r="8.5" fill={SKIN} /><path d="M-8.500-56q0-9 8.500-9t8.500 9q-8-4-17 0Z" fill={HAIR} />{!wahine && <circle cy="-66" r="3.5" fill={HAIR} />}
      {wahine && <path d="M4-62q2-8 7-10 0 7-5 12Z" fill="#fffaf0" stroke={INK} stroke-width="0.8" />}
      <circle cx="-3" cy="-55" r="1.3" fill={INK} /><circle cx="3.5" cy="-55" r="1.3" fill={INK} /><ellipse cx="0.3" cy="-50.5" rx="2.2" ry="1.7" fill="#6d2a1c" />
    </g>
  </g>
);

const Haka = () => (
  <>
    <path d="M-44 0V-46L4-84 52-46V0Z" fill="#fff3dc" /><path d="M-37 0V-44H45V0Z" fill="#6b3a26" /><path d="M-52-42 4-88 60-42" fill="none" stroke="#a32a1a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" /><path d="M-46-44 4-85 54-44" fill="none" stroke="#fffaf0" stroke-width="1.5" stroke-dasharray="2 5" /><path d="M4-88v-11" stroke="#a32a1a" stroke-width="6" stroke-linecap="round" /><path d="M-41 0V-40M49 0V-40" stroke="#a32a1a" stroke-width="6" />
    <g transform="translate(-42 5) scale(0.95)"><Performer x={0} delay={-0.1} /></g><g transform="translate(50 5) scale(0.95)"><Performer x={0} wahine delay={-0.05} /></g><g transform="translate(4 9) scale(1.08)"><Performer x={0} /></g>
  </>
);

const Church = () => (
  <>
    <path d="M-34 0V-34L-4-60 26-34V0Z" fill="#c9b79a" /><path d="M-28-6h10v-6h-10ZM-14-22h12v-6h-12ZM4-8h12v-6H4ZM-24-28h9v-5h-9Z" fill="#a8947a" /><path d="M-40-30-4-62 32-30" fill="none" stroke="#5a4636" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" /><path d="M-4-62V-80M-10-73H2" stroke="#5a4636" stroke-width="3" stroke-linecap="round" /><path d="M-12 0V-14q8-10 16 0V0Z" fill="#ffc04d" /><path d="M26 0V-22H46V0Z" fill="#b8a588" /><path d="M24-20 36-30 48-20Z" fill="#5a4636" /><path d="M32 0v-10h8V0Z" fill="#ffc04d" />
  </>
);

const RoundDoor = () => (
  <>
    <path d="M-56 0Q-46-62 2-62T58 0Z" fill="#6aa356" /><path d="M-40-34q6-10 14-14M24-52q12 4 18 14" stroke="#8fc274" stroke-width="4" stroke-linecap="round" fill="none" />
    <circle cy="-20" r="23" fill="#8a5a3b" /><circle cy="-20" r="18" fill="#2f7f5f" /><path d="M0-38V-2M-9-36V-4M9-36V-4" stroke="#256a4f" stroke-width="1.5" /><circle cy="-20" r="2.6" fill="#ffd27a" /><circle cx="38" cy="-18" r="8" fill="#ffe7a3" stroke="#8a5a3b" stroke-width="3" /><path d="M38-26v16M30-18h16" stroke="#8a5a3b" stroke-width="1.5" />
    <path d="M22-54V-72h9v20" fill="#a8947a" /><g class="smoke"><circle cx="27" cy="-80" r="4" fill="#fff" opacity="0.7" /><circle cx="32" cy="-89" r="5.5" fill="#fff" opacity="0.5" /></g><path d="M-52 0V-9M-44 0V-11M-36 0V-9M-55-5h22" stroke="#fffaf0" stroke-width="3" stroke-linecap="round" />
  </>
);

const Fruit = () => (
  <>
    <path d="M-34 0V-14M34 0V-14M0 0V-14" stroke="#8a5a3b" stroke-width="5" /><rect x="-44" y="-20" width="88" height="8" rx="3" fill="#8a5a3b" />
    <path d="M-27-20q-14 0-13-17 2-14 13-13 4-10 0-17 9 3 8 17 12 0 11 14-2 16-19 16Z" fill="#e9b93d" /><circle cx="3" cy="-37" r="18" fill="#c4320a" /><path d="M3-54q2-8 9-9" stroke="#5a3d2b" stroke-width="3" fill="none" stroke-linecap="round" /><path d="M8-58q8-6 13 0-7 5-13 0Z" fill="#4d8f4b" /><circle cx="32" cy="-34" r="14" fill="#f39a4a" /><path d="M32-48q-6 13 0 27" stroke="#d9762a" stroke-width="2" fill="none" /><path d="M-5-46q3-5 8-5" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.6" />
  </>
);

const Steamer = () => (
  <>
    <path d="M-52-14H54L44 2H-42Z" fill="#fffaf0" /><path d="M-49-9H51" stroke="#c4320a" stroke-width="2.5" /><rect x="-32" y="-25" width="66" height="11" rx="2" fill="#fffaf0" /><path d="M-27-20h54" stroke="#3f7f97" stroke-width="4" stroke-dasharray="5 4" /><rect x="-20" y="-33" width="36" height="8" rx="2" fill="#e8d9b8" /><path d="M-4-33V-54H8V-33Z" fill="#c4320a" /><path d="M-4-54H8v6H-4Z" fill={INK} /><path d="M-40-14V-42M42-14V-40" stroke="#5a4636" stroke-width="2" /><g class="smoke" fill="#5c706d" opacity="0.55"><circle cx="0" cy="-60" r="5" /><circle cx="-9" cy="-67" r="7" /><circle cx="-21" cy="-71" r="8" /></g><path d="M-58 3h20M-26 4h30M16 3h36" stroke="#fff" stroke-width="2.5" stroke-linecap="round" />
  </>
);

const LakeTree = () => (
  <>
    <path d="M0 2q-3-14 3-26M2-22q-10-6-18-6M3-24q8-8 20-6M3-24q0-12-4-18" fill="none" stroke="#5a3d2b" stroke-width="4" stroke-linecap="round" /><g fill="#e39a2d"><circle cx="-17" cy="-32" r="11" /><circle cx="-2" cy="-44" r="14" /><circle cx="18" cy="-37" r="12" /><circle cx="5" cy="-31" r="8" /></g><path d="M-14 3H18M-6 7H10" stroke="#fff" stroke-width="2.5" stroke-linecap="round" />
  </>
);

const Kiwi = () => (
  <g class="waddle">
    <path d="M-6-13-8-2h7M5-13 5-2h7" fill="none" stroke="#d9a066" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" /><path d="M-22-20Q-22-40-2-41q12 0 17 6 9 0 10 8-1 7-10 6-6 11-20 11-16 0-17-10Z" fill="#8a5f42" /><path d="M-14-30l-3 8M-6-34l-3 9M3-33l-2 9M-9-20l-2 6M0-20l-2 6" stroke="#6b4630" stroke-width="2" stroke-linecap="round" /><path d="M24-27Q38-24 45-11" fill="none" stroke="#ecd0a0" stroke-width="3.5" stroke-linecap="round" /><circle cx="18" cy="-29" r="1.9" fill={INK} />
  </g>
);

const Penguin = ({ x, s = 1, delay = 0 }: { x: number; s?: number; delay?: number }) => (
  <g transform={`translate(${x} 0) scale(${s})`}><g class="waddle" style={{ animationDelay: `${delay}s` }}>
    <path d="M-7-1h7M3-1h7" stroke="#f0a35a" stroke-width="4" stroke-linecap="round" /><path d="M-12-14Q-12-40 1-40T14-14Q13-2 1-2T-12-14Z" fill="#40698f" /><path d="M-3-14q0-16 8-16t8 16q-1 10-8 10T-3-14Z" fill="#fff" /><path d="M-11-24q-9 6-9 14M12-24q6 5 7 11" stroke="#35587a" stroke-width="5" stroke-linecap="round" fill="none" /><circle cx="6" cy="-32" r="1.8" fill={INK} /><path d="M12-32l8 2-8 3Z" fill={INK} />
  </g></g>
);
const Penguins = () => <><Penguin x={-32} s={0.8} delay={-0.3} /><Penguin x={0} /><Penguin x={32} s={0.8} delay={-0.15} /></>;

const Weka = () => (
  <g class="waddle">
    <path d="M-5-12-7-1h7M6-12 6-1h7" fill="none" stroke="#c9604a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /><path d="M-26-24-14-29Q2-38 14-31l6-9q8-6 14 1 2 7-4 11-4 16-20 18-18 2-24-9Z" fill="#9a6b3f" /><path d="M-16-22h9M-8-16h9M0-24h9M6-17h8" stroke="#5c3d22" stroke-width="2.5" stroke-linecap="round" /><circle cx="27" cy="-38" r="1.9" fill={INK} /><path d="M33-38l11 3-11 3Z" fill="#c9604a" /><path d="M40-36h16l-3 8H42Z" fill="#fffaf0" /><path d="M41-33h13" stroke="#7fb68c" stroke-width="2.5" /><path d="M42-30h11" stroke="#c4320a" stroke-width="2" />
  </g>
);

const Moa = () => (
  <g class="waddle">
    <path d="M-8-34-12-16-9-1h11M8-34 7-16 10-1h11" fill="none" stroke="#c9a06a" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" /><path d="M-34-46Q-30-68-6-68 12-68 18-60 28-70 25-98q0-10 10-10t11 8q-1 6-9 6 4 34-14 50-8 14-28 14-24 0-29-6Z" fill="#7a5137" /><path d="M-24-52l-4 9M-14-58l-4 10M-3-58l-4 10M8-56l-3 9M-12-42l-3 7M0-42l-3 7" stroke="#5b3a26" stroke-width="2.5" stroke-linecap="round" /><circle cx="37" cy="-101" r="2" fill={INK} /><path d="M45-102l12 5-13 2Z" fill="#c9a06a" />
  </g>
);

export type SightId = 'steamer' | 'tree' | 'haka' | 'church' | 'door' | 'fruit' | 'kiwi' | 'penguin' | 'weka' | 'moa';

/** The first word in its own language, then what it is. `top`: how high the bubble floats. */
export const SIGHTS: Record<SightId, { name: string; zh: string; top: number; art: () => ComponentChildren }> = {
  steamer: { name: 'TSS Earnslaw', zh: '1912 年的蒸汽船', top: 78, art: Steamer },
  tree: { name: 'That Wānaka Tree', zh: '湖裡那棵孤獨樹', top: 62, art: LakeTree },
  haka: { name: 'Haka', zh: '毛利戰舞，迎賓也跳', top: 104, art: Haka },
  church: { name: 'Good Shepherd', zh: '特卡波的好牧羊人教堂', top: 84, art: Church },
  door: { name: 'Middle-earth', zh: '哈比人好像在家', top: 92, art: RoundDoor },
  fruit: { name: 'Cromwell', zh: '路邊的巨大水果', top: 70, art: Fruit },
  kiwi: { name: 'Kiwi', zh: '不會飛的奇異鳥', top: 46, art: Kiwi },
  penguin: { name: 'Kororā', zh: '世界最小的企鵝', top: 46, art: Penguins },
  weka: { name: 'Weka', zh: '會偷三明治的秧雞', top: 46, art: Weka },
  moa: { name: 'Moa', zh: '絕種六百年，被你看到了', top: 112, art: Moa },
};

export const LANES: Record<'lake' | 'hill' | 'road', SightId[]> = {
  lake: ['steamer', 'tree'],
  hill: ['haka', 'church', 'door', 'fruit'],
  road: ['kiwi', 'penguin', 'weka', 'moa'],
};
const RARE: Partial<Record<SightId, number>> = { moa: 0.12 };

/** Another sight for the lane, never the one that just went by. */
export function nextSight(lane: SightId[], now: SightId | null, random: () => number = Math.random): SightId {
  const from = lane.filter((s) => s !== now);
  let r = random() * from.reduce((n, s) => n + (RARE[s] ?? 1), 0);
  return from.find((s) => (r -= RARE[s] ?? 1) < 0) ?? from[0];
}

const KEY = 'tripmate.sights';
/** Remembers a sight on this device; returns how many different ones have been found. */
function collect(id: SightId): number {
  let found: string[] = [];
  try {
    found = (JSON.parse(localStorage.getItem(KEY) ?? '[]') as string[]).filter((s) => s in SIGHTS);
  } catch { /* start again */ }
  if (!found.includes(id)) found.push(id);
  try {
    localStorage.setItem(KEY, JSON.stringify(found));
  } catch { /* private mode: only this one counts */ }
  return found.length;
}

/** One lane of sights: whatever is in it crosses the view, then something else follows. */
export function Passer({ lane, y, s }: { lane: keyof typeof LANES; y: number; s: number }) {
  const [id, setId] = useState(() => nextSight(LANES[lane], null));
  const [found, setFound] = useState(0);
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    const el = ref.current;
    const next = (e: Event) => {
      if (e.target !== el) return; // wings and feet loop too
      setId((now) => nextSight(LANES[lane], now));
      setFound(0);
    };
    el?.addEventListener('animationiteration', next);
    return () => el?.removeEventListener('animationiteration', next);
  }, [lane]);
  const { name, zh, top, art: Art } = SIGHTS[id];
  const w = Math.max(zh.length * 14, name.length * 8.5 + 34) + 30;
  return (
    <g class={`passer passer-${lane}`} data-sight={id} ref={ref} onClick={() => setFound(collect(id))}>
      <g transform={`translate(0 ${y})`}>
        <g transform={`scale(${s})`}><rect x="-50" y={-top + 6} width="100" height={top} fill="transparent" /><Art /></g>
        {found > 0 && (
          <g transform={`translate(0 ${-top * s - 8})`}><g class="sight-tag">
            <path d={`M${-w / 2 + 12}-46H${w / 2 - 12}q12 0 12 12v22q0 12-12 12H8L0 8-8 0H${-w / 2 + 12}q-12 0-12-12v-22q0-12 12-12Z`} fill="#fffaf0" />
            <text y="-27" text-anchor="middle" class="sight-name">{name}<tspan class="sight-count" dx="7">{found}/{Object.keys(SIGHTS).length}</tspan></text><text y="-10" text-anchor="middle" class="sight-zh">{zh}</text>
          </g></g>
        )}
      </g>
    </g>
  );
}
