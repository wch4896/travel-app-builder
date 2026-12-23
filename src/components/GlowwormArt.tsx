const lights = Array.from({ length: 46 }, (_, i) => ({ x: (i * 37 + 11) % 118, y: 6 + ((i * 23) % 50), r: i % 5 === 0 ? 1.5 : 0.8 }));

const Fern = ({ x, y, s = 1, flip }: { x: number; y: number; s?: number; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke-linecap="round" fill="none">
    <path d="M0 0Q8-26 34-30" stroke-width="1.600" />
    <path d="M3-9l-6-5M6-15l-6-6M11-20l-4-8M17-25l-2-8M24-28l0-7M4-9l9 1M8-16l9 2M14-22l8 3M21-26l7 4M28-29l6 4" stroke-width="2" />
  </g>
);

/** The dell at night: a bush-covered bank with glow-worms, for the sight that has no open photo. */
export function GlowwormArt({ class: cls = '' }: { class?: string }) {
  return (
    <svg class={`photo food-art ${cls}`} viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gw-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06151d" /><stop offset="1" stop-color="#0f3038" /></linearGradient>
        <radialGradient id="gw-glow"><stop offset="0" stop-color="#7ff0d2" stop-opacity="0.32" /><stop offset="1" stop-color="#7ff0d2" stop-opacity="0" /></radialGradient>
      </defs>
      <path d="M0 0H120V90H0Z" fill="url(#gw-bg)" />
      <ellipse cx="60" cy="34" rx="56" ry="34" fill="url(#gw-glow)" />
      <g fill="#8ff5da">{lights.map((l, i) => <circle key={i} cx={l.x} cy={l.y} r={l.r} />)}</g>
      <path d="M0 0H24Q14 30 18 52T0 90ZM120 0H98q8 26 2 48t20 42Z" fill="#04100f" />
      <g stroke="#14433f"><Fern x={6} y={62} /><Fern x={114} y={58} flip /><Fern x={-2} y={36} s={0.8} /><Fern x={122} y={32} s={0.8} flip /></g>
      <path d="M0 90V78q30-8 60-3t60-3v18Z" fill="#071b1b" />
      <path d="M46 90q10-9 13-16h5q2 8 16 16Z" fill="#1d4a4a" />
      <g stroke="#0b2b2a"><Fern x={18} y={88} s={0.9} /><Fern x={102} y={88} s={0.9} flip /></g>
    </svg>
  );
}
