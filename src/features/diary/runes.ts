/** Made-up letters, each drawn from the corner of a 10 × 12 box. They say nothing about the words they stand for. */
const RUNES = [
  'm1 1 0 6a3 3 0 0 0 6 0m-3-7 0 11', 'm4 1 0 10m-3-7 3-3 3 3m-6 4 3-3 3 3', 'm1 3 6 0m-3 0 0 8m-2-4 4 0m-2-7 0 .1', 'm4 1-3 5 3 5 3-5Zm0 5 0 .1', 'm1 11 0-6a3 3 0 0 1 6 0m-3 1 0 5',
  'm1 2 3 3 3-3m-3 3 0 6m-3-3 6 0', 'm1 6a3 3 0 1 0 6 0a3 3 0 1 0-6 0m3-5 0 2m0 6 0 2', 'm1 1 0 5 6 0m0-5 0 10m-6 0 .1 0', 'm1 4q3-5 6 0t-6 6m3-3 0 .1', 'm7 2a4 4 0 1 0 0 8m-3-4 3 0', 'm1 10 6-8m-6 1 2 0m2 6 2 0',
];

export const runeAt = (n: number, turn: number) => RUNES[(n * 7 + turn * 5 + ((n * n) % 11)) % RUNES.length];

export const RUNE_COLS = 9;
const ROWS = 9;
const W = 10.6;
const H = 14.5;
/** The large first letter of a turn takes the corner of its first page. */
const INITIAL = { cols: 3, rows: 2 };

export const FIRST_ROOM = RUNE_COLS * ROWS - INITIAL.cols * INITIAL.rows;
export const ROOM = RUNE_COLS * ROWS;

/** One path for `count` letters written from the top of a page. */
export function runeLines(count: number, from: number, turn: number, initial: boolean): string {
  let d = '';
  let col = initial ? INITIAL.cols : 0;
  let row = 0;
  for (let k = 0; k < count; k++) {
    d += `M${(col * W + 1).toFixed(1)} ${(row * H + 1).toFixed(1)}${runeAt(from + k, turn)}`;
    if (++col === RUNE_COLS) {
      row++;
      col = initial && row < INITIAL.rows ? INITIAL.cols : 0;
    }
  }
  return d;
}
export const RUNE_VIEW = `0 0 ${(RUNE_COLS * W).toFixed(0)} ${(ROWS * H).toFixed(0)}`;
