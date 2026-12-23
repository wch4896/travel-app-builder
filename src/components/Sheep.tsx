/** A sheep's head, looking right. Drawn around 0,0, about 40 wide. */
export function SheepHead({ x, y, s = 1, hat }: { x: number; y: number; s?: number; hat?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g fill="#fffaf0">
        <circle cx="-9" cy="-9" r="9" /><circle cx="1" cy="-14" r="10" /><circle cx="11" cy="-9" r="8" /><circle cx="-13" cy="1" r="7" />
      </g>
      <ellipse cx="-13" cy="2" rx="7" ry="4" fill="#43566a" transform="rotate(-24 -13 2)" />
      <rect x="-10" y="-9" width="24" height="25" rx="11" fill="#43566a" />
      <circle cx="-1" cy="0" r="3.6" fill="#fff" /><circle cx="8" cy="0" r="3.6" fill="#fff" />
      <g class="blink"><circle cx="0" cy="0.4" r="2" fill="#0d2236" /><circle cx="9" cy="0.4" r="2" fill="#0d2236" /></g>
      <circle cx="-5" cy="6.5" r="2.6" fill="#f2907f" opacity="0.75" /><circle cx="12" cy="6.5" r="2.2" fill="#f2907f" opacity="0.75" />
      <path d="M1 8.5q3 3.4 6 0" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" />
      <circle cx="1" cy="-13" r="7" fill="#fffaf0" />
      {hat && <><path d="M-10-14q11-19 22 0Z" fill={hat} /><circle cx="1" cy="-24" r="3" fill="#fff" /></>}
    </g>
  );
}

/** A whole sheep standing on 0,0. */
export function Sheep({ x, y, s = 1, hat, flip }: { x: number; y: number; s?: number; hat?: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g stroke="#43566a" stroke-width="5" stroke-linecap="round"><path d="M-13-12V-2M-3-12V-2M9-12V-2" /></g>
      <g fill="#fffaf0">
        <circle cx="-17" cy="-22" r="11" /><circle cx="-7" cy="-30" r="12" /><circle cx="6" cy="-29" r="12" /><circle cx="14" cy="-20" r="10" />
        <rect x="-24" y="-26" width="44" height="17" rx="8.5" />
      </g>
      <SheepHead x={21} y={-31} s={0.8} hat={hat} />
    </g>
  );
}
