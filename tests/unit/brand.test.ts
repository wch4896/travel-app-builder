import { readFileSync } from 'node:fs';
import { globSync } from 'node:fs';
import { APP_NAME } from '../../src/lib/brand';

test('the browser tab carries the app name', () => {
  expect(readFileSync('index.html', 'utf8')).toContain(`<title>${APP_NAME}</title>`);
});

test('no real invite code is printed in the app or its docs', () => {
  const files = [...globSync('src/**/*.{ts,tsx}'), 'docs/SETUP.md'];
  expect(files.filter((f) => /NZ27-?PP/i.test(readFileSync(f, 'utf8')))).toEqual([]);
});

test('the heading font holds every Chinese character the app prints (else run scripts/build-font.sh)', () => {
  const have = new Set(readFileSync('src/styles/fonts/chars.txt', 'utf8'));
  const used = new Set(globSync('src/**/*.{ts,tsx}').flatMap((f) => [...readFileSync(f, 'utf8')]).filter((c) => /\p{Script=Han}/u.test(c)));
  expect([...used].filter((c) => !have.has(c))).toEqual([]);
});
