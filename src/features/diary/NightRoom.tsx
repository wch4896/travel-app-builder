const Candle = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g class="room-candle">
    <circle cy="-16" r="44" fill="url(#room-flame)" /><path d="M-5-8H5V26q-5 4-10 0Z" fill="#e9dcc0" /><path d="M-5-8H5V-2q-2 6-4 1-3 4-6-1Z" fill="#fff8e6" /><path class="room-fire" d="M0-26q8 9 4 15a5 5 0 0 1-8 0q-4-6 4-15Z" fill="#ffc65c" />
  </g></g>
);

/** Where the diary is written: a dark study with a star clock showing the trip's time, candles in the air and old books in the shadows. Decoration only. */
export function NightRoom({ time }: { time: string }) {
  const [h, m] = time.split(':').map(Number);
  return (
    <div aria-hidden="true">
      <div class="room" />
      <svg class="room-art" viewBox="0 0 390 300" preserveAspectRatio="xMidYMin slice" focusable="false">
        <defs>
          <radialGradient id="room-moon"><stop offset="0" stop-color="#b9b4ff" stop-opacity="0.35" /><stop offset="1" stop-color="#b9b4ff" stop-opacity="0" /></radialGradient>
          <radialGradient id="room-flame"><stop offset="0" stop-color="#ffb84d" stop-opacity="0.55" /><stop offset="1" stop-color="#ffb84d" stop-opacity="0" /></radialGradient>
        </defs>
        <circle cx="322" cy="74" r="120" fill="url(#room-moon)" />
        <g fill="#fff6d8">{[[20, 22], [58, 12], [112, 26], [166, 14], [214, 34], [252, 12], [236, 78], [376, 20], [262, 128], [148, 132], [30, 140], [372, 140], [84, 150], [206, 158]].map(([x, y], i) => <circle key={x} class="twinkle" style={{ animationDelay: `${-(i * 0.8) % 3}s` }} cx={x} cy={y} r={i % 4 ? 1.1 : 1.9} />)}</g>
        <g class="room-clock" transform="translate(322 74)" fill="none" stroke="#e8c273" stroke-linecap="round">
          <g class="room-dial"><circle r="50" stroke-width="1" stroke-dasharray="1 6" /><path d="M0-50V-44M50 0H44M0 50V44M-50 0H-44" stroke-width="2" /><circle cx="35" cy="-35" r="4" fill="#e8c273" stroke="none" /><path d="M-39-31a6 6 0 1 0 8 6 5 5 0 0 1-8-6Z" fill="#e8c273" stroke="none" /></g>
          <circle r="38" fill="#120f2a" stroke-width="2" />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={i % 3 ? 'M0-34V-32' : 'M0-34V-28'} transform={`rotate(${i * 30})`} stroke-width="1.6" />)}
          <path class="room-hour" d="M0 4V-17" transform={`rotate(${(h % 12) * 30 + m / 2})`} stroke-width="3.4" /><path class="room-minute" d="M0 6V-27" transform={`rotate(${m * 6})`} stroke-width="1.8" /><circle r="2.6" fill="#e8c273" />
        </g>
        <Candle x={206} y={116} s={0.62} />
      </svg>
      <svg class="room-shelf" viewBox="0 0 390 150" preserveAspectRatio="xMidYMax slice" focusable="false">
        <path d="M0 146H390V150H0Z" fill="#2a2148" />
        {[[4, 20, 96], [26, 14, 82], [42, 26, 108], [70, 16, 90], [292, 16, 86], [310, 28, 112], [340, 14, 78], [356, 22, 100]].map(([x, w, t], i) => (
          <g key={x}><rect x={x} y={146 - t} width={w} height={t} rx="2" fill={['#1c1738', '#241a3f', '#182040'][i % 3]} /><path d={`M${x + 3} ${158 - t}h${w - 6}M${x + 3} ${134}h${w - 6}`} stroke="#e8c273" stroke-width="1.4" opacity="0.35" /></g>
        ))}
      </svg>
    </div>
  );
}
