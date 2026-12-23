import type { ComponentChildren } from 'preact';
import type { Animal } from '../trips/types';
import { Sheep, SheepHead } from './Sheep';

type Pose = { x: number; y: number; s?: number; hat?: string; flip?: boolean };

const At = ({ x, y, s = 1, flip, animal, children }: Pose & { animal: Animal | 'kea'; children: ComponentChildren }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} data-animal={animal}>{children}</g>
);
/** The same eyes, cheeks and smile for everyone, so the five read as one family. */
const Face = ({ ink = '#17302f', cheek = '#f2907f' }: { ink?: string; cheek?: string }) => (
  <>
    <circle cx="-1" cy="0" r="3.4" fill="#fff" /><circle cx="9" cy="0" r="3.4" fill="#fff" />
    <g class="blink"><circle cx="0" cy="0.4" r="2.1" fill={ink} /><circle cx="10" cy="0.4" r="2.1" fill={ink} /></g>
    <circle cx="-6" cy="6" r="2.6" fill={cheek} opacity="0.75" />
  </>
);
const Hat = ({ hat, y = -13 }: { hat?: string; y?: number }) => (hat ? <g transform={`translate(1 ${y})`}><path d="M-11 0q11-18 22 0Z" fill={hat} /><circle cy="-10" r="3" fill="#fff" /></g> : null);

/* Each head is drawn around 0,0, about 40 wide, looking right. */
const HEADS: Record<Exclude<Animal, 'sheep'>, (hat?: string) => ComponentChildren> = {
  giraffe: (hat) => (
    <>
      <path d="M-5-13-8-27M6-13 7-27" stroke="#f3bd4f" stroke-width="4" stroke-linecap="round" /><circle cx="-8" cy="-28" r="3.6" fill="#8a4f2a" /><circle cx="7" cy="-28" r="3.6" fill="#8a4f2a" />
      <ellipse cx="-17" cy="-9" rx="8" ry="4.2" fill="#f3bd4f" transform="rotate(18 -17 -9)" /><ellipse cx="-16" cy="-9" rx="4.500" ry="2" fill="#f2907f" transform="rotate(18 -16 -9)" />
      <rect x="-12" y="-17" width="27" height="30" rx="12" fill="#f8cb63" />
      <path d="M-10-10q7-1 7-7h-3q-6 2-6 8Z" fill="#c9793a" />
      <rect x="-3" y="4" width="27" height="15" rx="7.500" fill="#fbe3b0" />
      <Face /><circle cx="16" cy="9" r="1.300" fill="#8a4f2a" /><circle cx="20.500" cy="9" r="1.300" fill="#8a4f2a" /><path d="M8 13.500q5 3 10 0" fill="none" stroke="#8a4f2a" stroke-width="1.700" stroke-linecap="round" />
      <Hat hat={hat} y={-15} />
    </>
  ),
  bear: (hat) => (
    <>
      <circle cx="-11" cy="-13" r="6.500" fill="#8d5f41" /><circle cx="12" cy="-13" r="6.500" fill="#8d5f41" /><circle cx="-11" cy="-13" r="3" fill="#d9a77e" /><circle cx="12" cy="-13" r="3" fill="#d9a77e" />
      <circle cx="1" cy="0" r="17" fill="#a87350" /><ellipse cx="7" cy="8" rx="9" ry="7" fill="#efd3b3" />
      <Face /><ellipse cx="8" cy="5" rx="3" ry="2.200" fill="#17302f" /><path d="M5 9.500q3 2.600 6 0" fill="none" stroke="#17302f" stroke-width="1.600" stroke-linecap="round" />
      <Hat hat={hat} />
    </>
  ),
  bunny: (hat) => (
    <>
      <g fill="#fdf6f2"><ellipse cx="-6" cy="-27" rx="5" ry="14" transform="rotate(-10 -6 -27)" /><ellipse cx="7" cy="-27" rx="5" ry="14" transform="rotate(8 7 -27)" /></g><g fill="#f4b6b0"><ellipse cx="-6" cy="-26" rx="2.300" ry="9.500" transform="rotate(-10 -6 -26)" /><ellipse cx="7" cy="-26" rx="2.300" ry="9.500" transform="rotate(8 7 -26)" /></g>
      <circle cx="1" cy="0" r="16" fill="#fdf6f2" /><Face />
      <circle cx="14" cy="6" r="2.200" fill="#f2907f" opacity="0.75" /><path d="M3 4h4l-2 2.500Z" fill="#e8685a" /><path d="M1.500 9q1.800 2 3.500 0 1.700 2 3.500 0" fill="none" stroke="#17302f" stroke-width="1.500" stroke-linecap="round" />
      <Hat hat={hat} />
    </>
  ),
  mouse: (hat) => (
    <>
      <circle cx="-13" cy="-14" r="10" fill="#8fa3b5" /><circle cx="-13" cy="-14" r="6" fill="#f4b6b0" /><circle cx="13" cy="-15" r="10" fill="#8fa3b5" /><circle cx="13" cy="-15" r="6" fill="#f4b6b0" />
      <path d="M-15 0q0-15 15-15 10 0 15 9l8 10q2 4-3 5-7 7-19 7-16 0-16-16Z" fill="#a9bac9" />
      <Face /><circle cx="22" cy="5" r="3" fill="#e8685a" /><path d="M9 10q3 2 6 0" fill="none" stroke="#17302f" stroke-width="1.500" stroke-linecap="round" />
      <Hat hat={hat} />
    </>
  ),
};

export function AnimalHead({ animal, hat, ...at }: Pose & { animal: Animal }) {
  return <At {...at} animal={animal}>{animal === 'sheep' ? <SheepHead x={0} y={0} hat={hat} /> : HEADS[animal](hat)}</At>;
}

const COATS = { bear: ['#a87350', '#8d5f41'], bunny: ['#fdf6f2', '#e8d8d0'], mouse: ['#a9bac9', '#8fa3b5'] } as const;

/** A whole animal standing on 0,0, looking right. The giraffe stands about twice as tall as the rest. */
export function Critter({ animal, hat, ...at }: Pose & { animal: Animal }) {
  if (animal === 'sheep') return <At {...at} animal={animal}><Sheep x={0} y={0} hat={hat} /></At>;
  if (animal === 'giraffe') {
    return (
      <At {...at} animal={animal}>
        <path d="M-24-38q-9 6-7 17" fill="none" stroke="#e0a63c" stroke-width="3" stroke-linecap="round" /><circle cx="-31" cy="-19" r="3.500" fill="#8a4f2a" />
        <g stroke-width="7" stroke-linecap="round"><path d="M-12-26V-4M15-26V-4" stroke="#e0a63c" /><path d="M-20-26V-4M7-26V-4" stroke="#f3bd4f" /></g>
        <path d="M-20-4h.1M-12-4h.1M7-4h.1M15-4h.1" stroke="#8a4f2a" stroke-width="7.500" stroke-linecap="round" />
        <path d="M-27-34q0-12 13-12H2L9-80q1-6 8-6 8 0 8 8L21-32q-1 12-13 12H-14q-13 0-13-14Z" fill="#f8cb63" />
        <g fill="#c9793a"><path d="M-21-40l8-3 5 6-6 6-7-2ZM-6-29l7-3 5 5-4 5h-7ZM2-43l7-2 3 7-6 4-5-4ZM11-58l8-1 1 8-7 2ZM13-74l8 0 0 8-8 1ZM-18-27l6 0 1 5h-5ZM12-34l6-2 0 7-4 3Z" /></g>
        <AnimalHead animal="giraffe" x={19} y={-90} s={0.9} hat={hat} />
      </At>
    );
  }
  const [coat, shade] = COATS[animal];
  return (
    <At {...at} animal={animal}>
      {animal === 'mouse' && <path d="M-22-14q-16 4-14-14" fill="none" stroke="#f4b6b0" stroke-width="3" stroke-linecap="round" />}
      {animal === 'bunny' && <circle cx="-23" cy="-19" r="6" fill="#fff" />}
      {animal === 'bear' && <circle cx="-23" cy="-24" r="4.500" fill={shade} />}
      <g stroke-width="8" stroke-linecap="round"><path d="M-10-12V-4M12-12V-4" stroke={shade} /><path d="M-17-12V-4M5-12V-4" stroke={coat} /></g>
      <rect x="-25" y="-36" width="46" height="28" rx="14" fill={coat} />
      <AnimalHead animal={animal} x={20} y={-34} s={0.85} hat={hat} />
    </At>
  );
}

/** The South Island's mountain parrot, well known for landing on parked cars. Stands on 0,0. */
export function Kea({ x, y, s = 1 }: Pose) {
  return (
    <At x={x} y={y} s={s} animal="kea">
      <path d="M-3-6V0M5-6V0" stroke="#4b5a55" stroke-width="3" stroke-linecap="round" />
      <path d="M-12-14-32-3l3 5 24-7Z" fill="#3f6b3c" />
      <path d="M-15-20q0-22 19-24 14 0 14 14 0 26-20 26-13 0-13-16Z" fill="#6f9a45" />
      <path d="M-6-14q5 7 13 5M-2-20q5 6 13 4" fill="none" stroke="#4f7a38" stroke-width="2" stroke-linecap="round" />
      <g class="kea-wing"><path d="M-3-28Q-19-24-24-6q15 2 23-9Z" fill="#e8622c" /><path d="M-1-29q-15 2-21 18 13 3 21-6Z" fill="#4f7a38" /></g>
      <path d="M15-40q13 0 12 12-1 5-4 6-1-7-9-8Z" fill="#46504e" />
      <circle cx="9" cy="-35" r="4" fill="#fff" /><g class="blink"><circle cx="10" cy="-34.700" r="2.300" fill="#17302f" /></g><circle cx="5" cy="-28" r="2.400" fill="#f2907f" opacity="0.8" />
    </At>
  );
}

/** A member's face in a circle, for lists. */
export function Avatar({ animal, size = 32 }: { animal: Animal; size?: number }) {
  const tall = animal === 'giraffe' || animal === 'bunny';
  return (
    <svg class="avatar" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="24" fill="#cfe5e3" /><AnimalHead animal={animal} x={tall ? 20 : 22} y={tall ? 29 : 27} s={tall ? 0.8 : 0.9} />
    </svg>
  );
}
