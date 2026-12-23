import type { ComponentChildren } from 'preact';

/** Made-up letters, each drawn from the corner of a 10 × 12 box. They say nothing about the words they stand for. */
const RUNES = [
  'm1 1 0 6a3 3 0 0 0 6 0m-3-7 0 11', 'm4 1 0 10m-3-7 3-3 3 3m-6 4 3-3 3 3', 'm1 3 6 0m-3 0 0 8m-2-4 4 0m-2-7 0 .1', 'm4 1-3 5 3 5 3-5Zm0 5 0 .1', 'm1 11 0-6a3 3 0 0 1 6 0m-3 1 0 5',
  'm1 2 3 3 3-3m-3 3 0 6m-3-3 6 0', 'm1 6a3 3 0 1 0 6 0a3 3 0 1 0-6 0m3-5 0 2m0 6 0 2', 'm1 1 0 5 6 0m0-5 0 10m-6 0 .1 0', 'm1 4q3-5 6 0t-6 6m3-3 0 .1', 'm7 2a4 4 0 1 0 0 8m-3-4 3 0', 'm1 10 6-8m-6 1 2 0m2 6 2 0',
];
const COLS = 22;
const ROWS = 7;
const W = 12;
const H = 18;

type Props = { parts: { id: string; text: string }[]; children?: ComponentChildren };

/** A page of the spell book: one unreadable letter for every character written, the newest at the bottom. */
export function SpellPage({ parts, children }: Props) {
  const lengths = parts.map((p) => [...p.text.replace(/\s/g, '')].length);
  const total = lengths.reduce((a, b) => a + b, 0);
  const rows = Math.max(1, Math.min(ROWS, Math.ceil(total / COLS)));
  // Older lines drop off the top once the page is full; what is left keeps its place on the line.
  const skip = Math.max(0, Math.ceil(total / COLS) - ROWS) * COLS;
  let n = 0;
  const inks = parts.map((p, i) => {
    let d = '';
    for (let k = 0; k < lengths[i]; k++, n++) {
      if (n < skip) continue;
      const at = n - skip;
      d += `M${(at % COLS) * W + 1} ${Math.floor(at / COLS) * H + 3}${RUNES[(n * 7 + i * 5 + ((n * n) % 11)) % RUNES.length]}`;
    }
    return { id: p.id, d };
  });
  return (
    <div class="spell">
      {total > 0 && (
        <svg class="spell-runes" viewBox={`0 0 ${COLS * W} ${rows * H}`} aria-hidden="true" focusable="false">
          {inks.map(({ id, d }, i) => d && <path key={id} d={d} class={`rune${i % 2 ? ' rune-alt' : ''}${i === inks.length - 1 ? ' is-new' : ''}`} />)}
        </svg>
      )}
      {children}
    </div>
  );
}
