import { existsSync } from 'node:fs';
import { expect, test } from 'vitest';
import { nz2027 } from '../../src/trips/nz-2027';

test('every place has a photo, and the file is there', () => {
  const missing = Object.values(nz2027.places).filter((p) => !p.images?.length || !p.images.every((i) => existsSync(`public${i.src}`)));
  expect(missing.map((p) => p.id)).toEqual([]);
});

test('every photo names its author, licence and source', () => {
  const bad = Object.values(nz2027.places).flatMap((p) => p.images ?? []).filter((i) => !i.author || !i.license || !i.sourceUrl);
  expect(bad).toEqual([]);
});
