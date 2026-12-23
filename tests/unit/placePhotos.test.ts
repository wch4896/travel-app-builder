import { existsSync } from 'node:fs';
import { expect, test } from 'vitest';
import { nz2027 } from '../../src/trips/nz-2027';

test('every sight has its own photo, or a drawing where none exists, never a photo of somewhere similar', () => {
  const spots = Object.values(nz2027.places).filter((p) => p.kind === 'spot' || p.kind === 'stay');
  expect(spots.filter((p) => (!p.images?.length && !p.drawing) || p.images?.some((i) => i.illustrative)).map((p) => p.id)).toEqual([]);
});

test('no two sights share a photo', () => {
  const spots = Object.values(nz2027.places).filter((p) => p.kind === 'spot');
  const seen = new Map<string, string>();
  const twice = spots.flatMap((p) => (p.images ?? []).map((i) => i.src).filter((u) => (seen.has(u) ? true : (seen.set(u, p.id), false))));
  expect(twice).toEqual([]);
});

test('a restaurant shows its own photo or a drawing of what it serves, never another shop’s food', () => {
  const foods = Object.values(nz2027.places).filter((p) => p.kind === 'food');
  expect(foods.filter((p) => p.images?.some((i) => i.illustrative)).map((p) => p.id)).toEqual([]);
  expect(foods.filter((p) => !p.menu?.art).map((p) => p.id)).toEqual([]);
});

test('every listed photo file is there', () => {
  const missing = Object.values(nz2027.places).flatMap((p) => p.images ?? []).filter((i) => i.src.startsWith('/') && !existsSync(`public${i.src}`));
  expect(missing).toEqual([]);
});

test('every photo names its author, licence and source', () => {
  const bad = Object.values(nz2027.places).flatMap((p) => p.images ?? []).filter((i) => !i.author || !i.license || !i.sourceUrl);
  expect(bad).toEqual([]);
});

test('a photo linked from a shop’s own site is https and says whose site it is', () => {
  const linked = Object.values(nz2027.places).flatMap((p) => p.images ?? []).filter((i) => !i.src.startsWith('/'));
  expect(linked.length).toBeGreaterThan(10);
  expect(linked.filter((i) => !i.src.startsWith('https://') || !/官網|觀光局/.test(i.author))).toEqual([]);
});
