import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));

test('every CSS variable used in the app is defined (an undefined one draws nothing)', () => {
  const src = files('src').filter((f) => /\.(css|tsx)$/.test(f)).map((f) => readFileSync(f, 'utf8')).join('\n');
  const defined = new Set([...src.matchAll(/(--[a-z0-9-]+)['"]?\s*:/g)].map((m) => m[1]));
  const used = new Set([...src.matchAll(/var\((--[a-z0-9-]+)\)/g)].map((m) => m[1]));
  expect([...used].filter((v) => !defined.has(v))).toEqual([]);
});

test('nothing puts white text on the ink colour, which turns white in dark mode', () => {
  const css = readFileSync('src/styles/views.css', 'utf8');
  const bad = css.split('}').filter((r) => /background:\s*var\(--ink\)/.test(r) && /[^-]color:\s*#fff/.test(r));
  expect(bad).toEqual([]);
});

test('ink text never sits on a fixed white background, which vanishes in dark mode', () => {
  const css = readFileSync('src/styles/views.css', 'utf8');
  const bad = css.split('}').filter((r) => /background:\s*(#fff|rgba\(255, 255, 255, 0\.9)/.test(r) && /[^-]color:\s*var\(--ink/.test(r));
  expect(bad).toEqual([]);
});
