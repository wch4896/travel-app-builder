import { useEffect, useState } from 'preact/hooks';
import type { Sky } from '../lib/sky';
import { AnimalHead, Kea } from './Animals';
import { Sheep } from './Sheep';
import { Passer } from './Sights';
import { Cloud, SkyArt, Stops, Tree } from './SkyArt';

const P = 480; // everything that scrolls repeats after this many units

/** Rolling ground that repeats every P units, from three tiles left of the view to three right. */
function hills(y: number, bumps: [number, number][]) {
  let d = `M${-3 * P} 600V${y}`;
  for (let t = -3; t < 4; t++) for (const [w, h] of bumps) d += `q${w / 2} ${-h * 2} ${w} 0`;
  return `${d}V600Z`;
}
const tiles = [-2, -1, 0, 1, 2, 3].map((t) => t * P);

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
const Zzz = ({ x, y }: { x: number; y: number }) => <text class="zzz" x={x} y={y}>z z</text>;
const Fence = ({ x, y }: { x: number; y: number }) => (
  <path transform={`translate(${x} ${y})`} d="M0 0V-24M24 0V-24M48 0V-24M-7-18H55M-7-9H55" stroke="#fffaf0" stroke-width="4.5" stroke-linecap="round" opacity="0.9" />
);

/** Five friends on a road trip past a lake and hills, by day or by night: a giraffe drives, a kea has landed on the bags, and the sights of New Zealand go by. Tap the van and they say hello; tap a sight for its name. Decoration only; stands still when motion is reduced. */
export function RoadTrip({ sky }: { sky: Sky }) {
  const night = sky === 'night';
  const [honk, setHonk] = useState(false);
  useEffect(() => {
    if (!honk) return;
    const id = setTimeout(() => setHonk(false), 1100);
    return () => clearTimeout(id);
  }, [honk]);
  return (
    <svg class="roadtrip" viewBox="0 0 390 420" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="rt-peak" gradientUnits="userSpaceOnUse" x1="0" y1="150" x2="0" y2="312"><Stops of={[['0', 'var(--sc-peak)'], ['0.55', 'var(--sc-peak)'], ['1', 'var(--sc-mist)']]} /></linearGradient>
        <linearGradient id="rt-mist" x1="0" y1="0" x2="0" y2="1"><Stops of={[['0', 'var(--sc-mist)', 0], ['0.6', 'var(--sc-mist)', 0.75], ['1', 'var(--sc-mist)', 0]]} /></linearGradient>
        <linearGradient id="rt-h1" gradientUnits="userSpaceOnUse" x1="0" y1="262" x2="0" y2="345"><Stops of={[['0', 'var(--sc-hill-1-lit)'], ['1', 'var(--sc-hill-1)']]} /></linearGradient>
        <linearGradient id="rt-h2" gradientUnits="userSpaceOnUse" x1="0" y1="316" x2="0" y2="350"><Stops of={[['0', 'var(--sc-hill-2-lit)'], ['1', 'var(--sc-hill-2)']]} /></linearGradient>
        <linearGradient id="rt-road" gradientUnits="userSpaceOnUse" x1="0" y1="344" x2="0" y2="430"><Stops of={[['0', 'var(--sc-road)'], ['1', 'var(--sc-road-near)']]} /></linearGradient>
        <linearGradient id="rt-lake" x1="0" y1="0" x2="0" y2="1"><Stops of={[['0', 'var(--sc-lake)', 0.55], ['0.5', 'var(--sc-lake)']]} /></linearGradient>
        <linearGradient id="rt-van" x1="0" y1="0" x2="0" y2="1"><Stops of={[['0', '#ffa53a'], ['0.45', '#ff8a00'], ['1', '#e87700']]} /></linearGradient>
        <linearGradient id="rt-glass" x1="0" y1="0" x2="0.4" y2="1"><Stops of={night || sky === 'dusk' ? [['0', '#ffe9b0'], ['1', '#f7bf6a']] : [['0', '#eaf8ff'], ['1', '#a9d6ea']]} /></linearGradient>
        <radialGradient id="rt-shade"><Stops of={[['0', '#17302f', 0.42], ['0.6', '#17302f', 0.22], ['1', '#17302f', 0]]} /></radialGradient>
        <linearGradient id="rt-beam" x1="0" y1="0" x2="1" y2="0"><Stops of={[['0', '#ffe7a3', 0.6], ['1', '#ffe7a3', 0]]} /></linearGradient>
      </defs>
      <SkyArt sky={sky} />
      <g class="scroll scroll-sky">{tiles.map((t) => <g key={t} transform={`translate(${t} 0)`}><Cloud x={20} y={142} s={0.7} /><Cloud x={160} y={166} s={0.5} /><Cloud x={350} y={138} s={0.6} /></g>)}</g>
      {!night && <g class="birds"><Bird x={70} y={118} s={0.8} /><Bird x={94} y={108} s={0.6} /><Bird x={112} y={122} s={0.5} /></g>}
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
      <rect x="-1500" y="273" width="3400" height="60" fill="url(#rt-lake)" />
      <g class="glimmer" stroke="#fff" stroke-width="2" stroke-linecap="round">{[-300, -150, 18, 176, 236, 330, 470, 610].map((x, i) => <path key={x} d={`M${x} ${279 + (i % 3) * 5}h${16 + (i % 2) * 14}`} />)}</g>
      <Passer lane="lake" y={287} s={0.62} />
      <g class="scroll scroll-mid">
        <path d={hills(298, [[200, 22], [160, 13], [120, 18]])} fill="url(#rt-h1)" />
        {tiles.map((t) => <g key={t} transform={`translate(${t} 0)`}><Tree x={52} y={292} s={0.6} /><Tree x={78} y={288} s={0.78} /><Tree x={268} y={296} s={0.6} /><Tree x={420} y={290} s={0.7} /></g>)}
      </g>
      <Passer lane="hill" y={306} s={0.95} />
      <g class="scroll scroll-near">
        <path d={hills(338, [[240, 15], [240, 10]])} fill="url(#rt-h2)" />
        {tiles.map((t) => (
          <g key={t} transform={`translate(${t} 0)`}>
            <Fence x={20} y={338} /><Fence x={68} y={338} />
            <g class={night ? 'doze' : 'hop'}><Sheep x={196} y={340} s={0.78} />{night && <Zzz x={226} y={296} />}</g>
          </g>
        ))}
        <path d={`M${-3 * P} 344H${4 * P}V600H${-3 * P}Z`} fill="url(#rt-road)" />
        <path d={`M${-3 * P} 346H${4 * P}`} stroke="#fff" stroke-width="2" opacity="0.35" />
        <path d={`M${-3 * P} 374H${4 * P}`} stroke="#fff" stroke-width="5" stroke-dasharray="36 24" opacity="0.85" />
      </g>
      <g class={`van${honk ? ' is-honking' : ''}`} onClick={() => setHonk(true)}>
      <ellipse cx="190" cy="391" rx="128" ry="11" fill="url(#rt-shade)" />
      <g class="puffs" fill="var(--sc-dust)"><circle cx="70" cy="380" r="7" /><circle cx="70" cy="380" r="5" /><circle cx="70" cy="380" r="8" /></g>
      <g class="van-body">
        <rect x="124" y="237" width="46" height="18" rx="5" fill="#8a5a3b" /><rect x="174" y="231" width="34" height="24" rx="5" fill="#f2907f" /><path d="M112 257H200" stroke="#17302f" stroke-width="5" stroke-linecap="round" />
        <path d="M100 262H226q17 0 26 17l16 30 18 7q9 4 9 14v32q0 14-14 14H100q-16 0-16-16V278q0-16 16-16Z" fill="url(#rt-van)" />
        <path d="M94 268q3-3 8-3H224q12 0 19 9" fill="none" stroke="#ffd29a" stroke-width="3" stroke-linecap="round" opacity="0.85" />
        <path d="M84 334H295v28q0 14-14 14H100q-16 0-16-16Z" fill="#fffaf0" />
        <path d="M102 274h34v42h-34q-6 0-6-6v-30q0-6 6-6ZM143 274h42v42h-42ZM192 274h32q11 0 17 10l16 32h-65Z" fill="url(#rt-glass)" />
        <clipPath id="rt-w"><path d="M102 262h34v54h-34q-6 0-6-6v-48ZM143 262h42v54h-42ZM192 262h40l25 54h-65Z" /></clipPath>
        <g clip-path="url(#rt-w)">
          <g class="nod"><AnimalHead animal="sheep" x={110} y={305} s={0.7} /></g><g class="nod nod-3"><AnimalHead animal="bear" x={126} y={306} s={0.62} /></g>
          <g class="nod nod-2"><AnimalHead animal="bunny" x={154} y={307} s={0.72} /><AnimalHead animal="mouse" x={173} y={308} s={0.6} /></g>
          <path d="M200 320q0-16 12-18h10q14 2 16 18Z" fill="#f8cb63" /><path d="M212 306V262h17v44Z" fill="#f8cb63" /><path d="M213 286l8-2 2 8-7 3ZM222 270l7 0v8l-6 0ZM206 308l7-3 4 6-6 4ZM224 304l8 1 0 8-7-1Z" fill="#c9793a" /><path d="M243 298l-6 17" stroke="#17302f" stroke-width="4" stroke-linecap="round" />
          <path class="glint" d="M70 320 100 262h12L82 320ZM88 320l30-58h5l-30 58Z" fill="#fff" opacity="0.5" />
        </g>
        <path d="M139 268V372M188.500 268V372" stroke="#d96f00" stroke-width="3" /><path d="M198 328h12M150 328h12" stroke="#17302f" stroke-width="4" stroke-linecap="round" />
        <circle cx="286" cy="332" r="7" fill="#ffe7a3" />{night && <path d="M293 329 440 306V384L293 340Z" class="beam" fill="url(#rt-beam)" />}
        <rect x="278" y="360" width="22" height="9" rx="4.500" fill="#17302f" /><rect x="78" y="360" width="22" height="9" rx="4.500" fill="#17302f" />
      </g>
      {honk && <g class="baa"><path d="M268 176h92q12 0 12 12v14q0 12-12 12h-92q-10 0-12-9l-12-4 12-6v-7q0-12 12-12Z" fill="#fffaf0" /><text x="314" y="202" text-anchor="middle">Kia ora！</text></g>}
      <g class="driver"><rect x="205" y="257" width="31" height="6" rx="3" fill="#17302f" /><path d="M212 262 214 214h14l1 48Z" fill="#f8cb63" /><path d="M213 246l8-2 1 8-9 3ZM221 230l7-1 1 9-7 1ZM214 226l5-1 1 7-6 1Z" fill="#c9793a" /><AnimalHead animal="giraffe" x={222} y={204} s={0.95} hat="#2f7fb0" /></g>
      <g class="roof-rider"><Kea x={146} y={237} s={0.8} /></g>
      {[128, 250].map((x) => (
        <g key={x} transform={`translate(${x} 374)`}>
          <circle r="19" fill="#17302f" /><g class="wheel"><circle r="9.500" fill="#fffaf0" /><path d="M0-9V9M-9 0H9" stroke="#17302f" stroke-width="2.500" /></g>
        </g>
      ))}
      </g>
      <Passer lane="road" y={412} s={0.92} />
      <g class="scroll scroll-front">{tiles.map((t) => <g key={t} transform={`translate(${t} 0)`}><Verge x={70} hue="#8f7fd6" /><Verge x={300} s={0.8} hue="#e58ab4" /></g>)}</g>
    </svg>
  );
}
