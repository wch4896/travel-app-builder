import { fireEvent, render, screen } from '@testing-library/preact';
import { UsView } from '../../src/features/us/UsView';
import { passportPages } from '../../src/features/stamps/passport';
import { nz2027 } from '../../src/trips/nz-2027';

const at = new Date('2027-03-27T09:00:00+13:00');
const stamps = [
  { uid: 'u1', byName: 'Paul', placeId: 'lake-matheson', at },
  { uid: 'u2', byName: 'Misky', placeId: 'lake-matheson', at },
  { uid: 'u2', byName: 'Misky', placeId: 'hokitika', at },
];

test('my passport: progress, stamped pages show the stamp, others link to the place', () => {
  render(<UsView trip={nz2027} me={{ uid: 'u1', name: 'Paul' }} stamps={stamps} />);
  const total = passportPages(nz2027, [], 'u1').length;
  expect(screen.getByText(`1 / ${total}`)).toBeTruthy();
  expect(screen.getByRole('img', { name: /馬瑟森湖 郵戳/ })).toBeTruthy();
  expect(screen.getByRole('link', { name: /亞瑟通道/ }).getAttribute('href')).toBe('#/place/arthurs-pass');
});

test('no row of faces and no scoreboard: just the diary and my passport', () => {
  render(<UsView trip={nz2027} me={{ uid: 'u1', name: 'Paul' }} stamps={stamps} />);
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('回憶');
  expect(screen.queryByRole('list', { name: '同行的人' })).toBeNull();
  expect(screen.queryByText('大家蓋了幾個')).toBeNull();
});

test('during the trip: today’s diary leads to writing, sealed days can be read', () => {
  render(<UsView trip={nz2027} me={{ uid: 'u1', name: 'Paul' }} stamps={[]} now={new Date('2027-03-28T12:00:00+13:00')} />);
  const today = screen.getByRole('link', { name: /今天的接龍日記/ });
  expect(today.getAttribute('href')).toBe('#/diary/d3');
  expect(screen.getByRole('link', { name: /D2/ }).getAttribute('href')).toBe('#/diary/d2');
  expect(screen.queryByText('接下來會有')).toBeNull();
});

test('before the trip: the diary waits for day one', () => {
  render(<UsView trip={nz2027} me={{ uid: 'u1', name: 'Paul' }} stamps={[]} now={new Date('2026-12-09T12:00:00+13:00')} />);
  expect(screen.getByText(/出發當天開始/)).toBeTruthy();
  expect(screen.queryByRole('link', { name: /今天的接龍日記/ })).toBeNull();
});

test('before the trip there is a practice diary to try', () => {
  render(<UsView trip={nz2027} me={{ uid: 'u1', name: 'Paul' }} stamps={[]} now={new Date('2026-12-09T12:00:00+13:00')} />);
  expect(screen.getByRole('link', { name: /試寫日記/ }).getAttribute('href')).toBe('#/diary/practice');
});

test('the diary comes before the passport, which starts short', () => {
  render(<UsView trip={nz2027} me={{ uid: 'u1', name: 'Paul' }} stamps={[]} />);
  const h = screen.getAllByRole('heading', { level: 2 }).map((x) => x.textContent);
  expect(h.indexOf('接龍日記')).toBeLessThan(h.indexOf('Paul 的護照'));
  const places = () => screen.getAllByRole('link').filter((a) => a.getAttribute('href')?.startsWith('#/place/')).length;
  expect(places()).toBe(6);
  fireEvent.click(screen.getByRole('button', { name: /看全部/ }));
  expect(places()).toBe(passportPages(nz2027, [], 'u1').length);
});
