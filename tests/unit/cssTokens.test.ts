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
