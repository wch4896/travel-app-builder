import { Sheep, SheepHead } from './Sheep';

const P = 480; // everything that scrolls repeats after this many units

/** Rolling ground that repeats every P units, from three tiles left of the view to three right. */
function hills(y: number, bumps: [number, number][]) {
  let d = `M${-3 * P} 600V${y}`;
  for (let t = -3; t < 4; t++) for (const [w, h] of bumps) d += `q${w / 2} ${-h * 2} ${w} 0`;
  return `${d}V600Z`;
}
const tiles = [-2, -1, 0, 1, 2, 3].map((t) => t * P);

const Cloud = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 20a14 14 0 0 1 6-27 20 20 0 0 1 37-6 16 16 0 0 1 27 9 12 12 0 0 1 2 24Z" fill="var(--sc-cloud)" />
);
const Tree = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x="-3" y="-16" width="6" height="18" rx="2" fill="#8a5a3b" /><path d="M0-66 18-30H9L22-10H-22L-9-30H-18Z" fill="var(--sc-tree)" stroke="var(--sc-tree)" stroke-width="5" stroke-linejoin="round" /></g>
);
/** Grass and lupins right in front of the camera; they pass fastest and slightly out of focus. */
const Verge = ({ x, s = 1, hue }: { x: number; s?: number; hue: string }) => (
  <g transform={`translate(${x} 424) scale(${s})`}>
    <path d="M-34 4q4-26-4-34 14 8 14 32 0-30 8-40 4 16 2 40 6-26 18-32-6 14-6 34Z" fill="var(--sc-verge)" />
    {[-14, 6, 24].map((dx, i) => (
      <g key={dx} transform={`translate(${dx} ${i === 1 ? -10 : 0})`}>
        <path d="M0 6V-20" stroke="var(--sc-verge)" stroke-width="3" />
        {/* a lupin: rows of small florets that taper to the tip */}
        <g fill={hue}>
          {[0, 1, 2, 3, 4, 5].map((r) => (
            <g key={r} opacity={1 - r * 0.06}><circle cx={-5 + r * 0.8} cy={-18 - r * 7} r={4.6 - r * 0.5} /><circle cx={5 - r * 0.8} cy={-18 - r * 7} r={4.6 - r * 0.5} /><circle cy={-21 - r * 7} r={4.4 - r * 0.5} /></g>
          ))}
        </g>
      </g>
    ))}
  </g>
);
const Bird = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <path class="bird" transform={`translate(${x} ${y}) scale(${s})`} d="M-13-4Q-6-9 0 0 6-9 13-4" fill="none" stroke="var(--sc-bird)" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" />
);
const Stops = ({ of }: { of: [string, string, number?][] }) => <>{of.map(([offset, color, o = 1]) => <stop key={offset} offset={offset} stop-color={color} stop-opacity={o} />)}</>;
const Fence = ({ x, y }: { x: number; y: number }) => (
  <path transform={`translate(${x} ${y})`} d="M0 0V-24M24 0V-24M48 0V-24M-7-18H55M-7-9H55" stroke="#fffaf0" stroke-width="4.5" stroke-linecap="round" opacity="0.9" />
);

/** Five sheep on a road trip through the hills. Decoration only; stands still when motion is reduced. */
export function RoadTrip() {
  return (
    <svg class="roadtrip" viewBox="0 0 390 420" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="rt-sun"><Stops of={[['0', '#ffd98a', 0.85], ['0.35', '#ffd98a', 0.4], ['1', '#ffd98a', 0]]} /></radialGradient>
        <linearGradient id="rt-peak" gradientUnits="userSpaceOnUse" x1="0" y1="150" x2="0" y2="312"><Stops of={[['0', 'var(--sc-peak)'], ['0.55', 'var(--sc-peak)'], ['1', 'var(--sc-mist)']]} /></linearGradient>
        <linearGradient id="rt-mist" x1="0" y1="0" x2="0" y2="1"><Stops of={[['0', 'var(--sc-mist)', 0], ['0.6', 'var(--sc-mist)', 0.75], ['1', 'var(--sc-mist)', 0]]} /></linearGradient>
        <linearGradient id="rt-h1" gradientUnits="userSpaceOnUse" x1="0" y1="262" x2="0" y2="345"><Stops of={[['0', 'var(--sc-hill-1-lit)'], ['1', 'var(--sc-hill-1)']]} /></linearGradient>
        <linearGradient id="rt-h2" gradientUnits="userSpaceOnUse" x1="0" y1="316" x2="0" y2="350"><Stops of={[['0', 'var(--sc-hill-2-lit)'], ['1', 'var(--sc-hill-2)']]} /></linearGradient>
        <linearGradient id="rt-road" gradientUnits="userSpaceOnUse" x1="0" y1="344" x2="0" y2="430"><Stops of={[['0', 'var(--sc-road)'], ['1', 'var(--sc-road-near)']]} /></linearGradient>
        <linearGradient id="rt-van" x1="0" y1="0" x2="0" y2="1"><Stops of={[['0', '#ffa53a'], ['0.45', '#ff8a00'], ['1', '#e87700']]} /></linearGradient>
        <linearGradient id="rt-glass" x1="0" y1="0" x2="0.4" y2="1"><Stops of={[['0', '#eaf8ff'], ['1', '#a9d6ea']]} /></linearGradient>
        <radialGradient id="rt-shade"><Stops of={[['0', '#0d2236', 0.42], ['0.6', '#0d2236', 0.22], ['1', '#0d2236', 0]]} /></radialGradient>
        <linearGradient id="rt-beam" x1="0" y1="0" x2="1" y2="0"><Stops of={[['0', '#ffe7a3', 0.6], ['1', '#ffe7a3', 0]]} /></linearGradient>
      </defs>
      <g class="sc-day"><circle class="sun-glow" cx="312" cy="66" r="92" fill="url(#rt-sun)" /><circle cx="312" cy="66" r="27" fill="#ffc861" /></g>
      <g class="sc-night" fill="#fff6d8">
        <path d="M322 38a30 30 0 1 0 22 46 25 25 0 0 1-22-46Z" />
        {[[40, 50], [92, 104], [150, 36], [206, 84], [256, 28], [360, 132], [18, 150], [-70, 70], [-140, 120], [440, 60], [500, 118]].map(([x, y], i) => <circle key={i} class="twinkle" style={{ animationDelay: `${(i * 0.7) % 3}s` }} cx={x} cy={y} r={i % 3 ? 1.8 : 2.8} />)}
      </g>
      <g class="scroll scroll-sky">{tiles.map((t) => <g key={t} transform={`translate(${t} 0)`}><Cloud x={20} y={142} s={0.7} /><Cloud x={160} y={166} s={0.5} /><Cloud x={350} y={138} s={0.6} /></g>)}</g>
      <g class="sc-day birds"><Bird x={70} y={118} s={0.8} /><Bird x={94} y={108} s={0.6} /><Bird x={112} y={122} s={0.5} /></g>
      <g class="scroll scroll-far">
        {tiles.map((t) => (
          <g key={t} transform={`translate(${t} 0)`}>
            <path d="M-20 310 88 176 150 246 226 150 330 270 392 210 500 310Z" fill="url(#rt-peak)" stroke="url(#rt-peak)" stroke-width="10" stroke-linejoin="round" />
            <path d="M88 176 104 236 84 262 150 246ZM226 150 246 222 222 270 330 270ZM392 210 404 252 388 280 470 292Z" fill="var(--sc-peak-shade)" opacity="0.35" />
            <path d="M88 176 118 210 102 206 90 218 76 206 60 212ZM226 150 262 192 242 188 228 204 212 188 194 192ZM392 210 418 232 402 230 392 240 380 230 370 232Z" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round" opacity="0.95" />
          </g>
        ))}
      </g>
      <rect x="-1500" y="222" width="3400" height="92" fill="url(#rt-mist)" />
      <g class="scroll scroll-mid">
        <path d={hills(298, [[200, 22], [160, 13], [120, 18]])} fill="url(#rt-h1)" />
        {tiles.map((t) => <g key={t} transform={`translate(${t} 0)`}><Tree x={52} y={292} s={0.6} /><Tree x={78} y={288} s={0.78} /><Tree x={268} y={296} s={0.6} /><Tree x={420} y={290} s={0.7} /></g>)}
      </g>
      <g class="scroll scroll-near">
        <path d={hills(338, [[240, 15], [240, 10]])} fill="url(#rt-h2)" />
        {tiles.map((t) => (
          <g key={t} transform={`translate(${t} 0)`}>
            <Fence x={20} y={338} /><Fence x={68} y={338} />
            <g class="hop"><Sheep x={196} y={340} s={0.78} /></g>
            <g class="hop hop-2"><Sheep x={330} y={338} s={0.62} flip /></g>
          </g>
        ))}
        <path d={`M${-3 * P} 344H${4 * P}V600H${-3 * P}Z`} fill="url(#rt-road)" />
        <path d={`M${-3 * P} 346H${4 * P}`} stroke="#fff" stroke-width="2" opacity="0.35" />
        <path d={`M${-3 * P} 374H${4 * P}`} stroke="#fff" stroke-width="5" stroke-dasharray="36 24" opacity="0.85" />
      </g>
      <g class="van">
      <ellipse cx="190" cy="391" rx="128" ry="11" fill="url(#rt-shade)" />
      <g class="puffs" fill="var(--sc-dust)"><circle cx="70" cy="380" r="7" /><circle cx="70" cy="380" r="5" /><circle cx="70" cy="380" r="8" /></g>
      <g class="van-body">
        <rect x="124" y="237" width="46" height="18" rx="5" fill="#8a5a3b" /><rect x="174" y="231" width="34" height="24" rx="5" fill="#f2907f" /><path d="M112 257H232" stroke="#0d2236" stroke-width="5" stroke-linecap="round" />
        <path d="M100 262H226q17 0 26 17l16 30 18 7q9 4 9 14v32q0 14-14 14H100q-16 0-16-16V278q0-16 16-16Z" fill="url(#rt-van)" />
        <path d="M94 268q3-3 8-3H224q12 0 19 9" fill="none" stroke="#ffd29a" stroke-width="3" stroke-linecap="round" opacity="0.85" />
        <path d="M84 334H295v28q0 14-14 14H100q-16 0-16-16Z" fill="#fffaf0" />
        <path d="M102 274h34v42h-34q-6 0-6-6v-30q0-6 6-6ZM143 274h42v42h-42ZM192 274h32q11 0 17 10l16 32h-65Z" fill="url(#rt-glass)" />
        <clipPath id="rt-w"><path d="M102 262h34v54h-34q-6 0-6-6v-48ZM143 262h42v54h-42ZM192 262h40l25 54h-65Z" /></clipPath>
        <g clip-path="url(#rt-w)">
          <g class="nod"><SheepHead x={114} y={303} s={0.86} hat="#12805c" /></g>
          <g class="nod nod-2"><SheepHead x={154} y={305} s={0.8} hat="#f2907f" /><SheepHead x={175} y={303} s={0.8} /></g>
          <g class="nod nod-3"><SheepHead x={216} y={304} s={0.88} hat="#2f7fb0" /></g>
          <path class="glint" d="M70 320 100 262h12L82 320ZM88 320l30-58h5l-30 58Z" fill="#fff" opacity="0.5" />
        </g>
        <path d="M139 268V372M188.500 268V372" stroke="#d96f00" stroke-width="3" /><path d="M198 328h12M150 328h12" stroke="#0d2236" stroke-width="4" stroke-linecap="round" />
        <circle cx="286" cy="332" r="7" fill="#ffe7a3" /><path d="M293 330 380 316V356L293 338Z" class="sc-night" fill="url(#rt-beam)" />
        <rect x="278" y="360" width="22" height="9" rx="4.500" fill="#0d2236" /><rect x="78" y="360" width="22" height="9" rx="4.500" fill="#0d2236" />
      </g>
      <g class="roof-sheep"><SheepHead x={220} y={243} s={0.86} hat="#ffc04d" /></g>
      {[128, 250].map((x) => (
        <g key={x} transform={`translate(${x} 374)`}>
          <circle r="19" fill="#0d2236" /><g class="wheel"><circle r="9.500" fill="#fffaf0" /><path d="M0-9V9M-9 0H9" stroke="#0d2236" stroke-width="2.500" /></g>
        </g>
      ))}
      </g>
      <g class="scroll scroll-front">{tiles.map((t) => <g key={t} transform={`translate(${t} 0)`}><Verge x={70} hue="#8f7fd6" /><Verge x={300} s={0.8} hue="#e58ab4" /></g>)}</g>
    </svg>
  );
}
