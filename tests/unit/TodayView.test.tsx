import { render, screen } from '@testing-library/preact';
import { dayCover, TodayView } from '../../src/features/today/TodayView';
import { nz2027 } from '../../src/trips/nz-2027';

const session = { tripId: 'nz-2027', name: 'Mason', uid: 'u1' };
const stayD3 = nz2027.days[2].stayId!;
const show = (iso: string) => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(iso) });
  render(
    <TodayView trip={nz2027} session={session} statuses={{}} stamps={[]} expenses={[]}
      priv={{ status: 'ready', data: { stays: { [stayD3]: { address: '1 Test Road, Wanaka' } } } }} />,
  );
};
afterEach(() => vi.useRealTimers());

test('before: the flight, the late-night warning and the practice diary', () => {
  show('2026-12-23T12:00:00+08:00');
  expect(screen.getByText('NZ063')).toBeTruthy();
  expect(screen.getByText(/3\/25 晚上就要到機場/)).toBeTruthy();
  expect(screen.getByRole('link', { name: /試寫日記/ })).toBeTruthy();
});

test('departure night in Singapore is already day one in New Zealand: the flight must still show', () => {
  show('2027-03-25T20:00:00+08:00');
  expect(screen.getByText('NZ063')).toBeTruthy();
  expect(screen.queryByRole('region', { name: '接下來' })).toBeNull(); // nowhere to drive yet
});

test('after landing the outbound flight is gone', () => {
  show('2027-03-26T16:10:00+13:00');
  expect(screen.queryByText('NZ063')).toBeNull();
});

test('during: tonight’s stay navigates to the real address, and logging an expense is one tap away', () => {
  show('2027-03-28T10:00:00+13:00');
  expect(screen.getByRole('link', { name: /住宿/ }).getAttribute('href')).toContain(encodeURIComponent('1 Test Road'));
  expect(screen.getByRole('link', { name: '記一筆' }).getAttribute('href')).toBe('#/split/new');
  expect(screen.queryByRole('link', { name: /今天的接龍日記/ })).toBeNull();
});

test('in the evening the diary asks to be written, until it is sealed', () => {
  show('2027-03-28T19:30:00+13:00');
  expect(screen.getByRole('link', { name: /今天的接龍日記/ }).getAttribute('href')).toBe('#/diary/d3');
});

test('the last day shows the flight home', () => {
  show('2027-04-05T12:00:00+12:00');
  expect(screen.getByText('NZ574')).toBeTruthy();
});

test('after: a real look back instead of a promise', () => {
  show('2027-04-08T12:00:00+12:00');
  expect(screen.getByText('歡迎回家')).toBeTruthy();
  expect(screen.queryByText(/即將登場/)).toBeNull();
  expect(screen.getByRole('link', { name: /D11/ }).getAttribute('href')).toBe('#/diary/d11');
});

test('once the diary is sealed, today offers the new volume', () => {
  show('2027-03-28T21:30:00+13:00');
  expect(screen.queryByRole('link', { name: /今天的接龍日記/ })).toBeNull();
  expect(screen.getByRole('link', { name: /第 3 集出刊了/ }).getAttribute('href')).toBe('#/diary/d3');
});

test('during: what to eat today is on the page, with places that are shut today last', () => {
  show('2027-03-30T10:00:00+13:00'); // a Tuesday: The Fat Duck is closed
  const names = screen.getAllByRole('link').map((a) => a.textContent ?? '').filter((t) => /La Toscana|Miles Better|Fat Duck/.test(t));
  expect(names).toHaveLength(3);
  expect(names[2]).toMatch(/當天公休.*Fat Duck/);
});

test('on the way in there is nothing to eat yet', () => {
  show('2027-03-25T20:00:00+08:00');
  expect(screen.queryByRole('heading', { name: '今天吃什麼' })).toBeNull();
});

test('a day is not pictured by an activity it only holds a spare slot for', () => {
  expect(dayCover(nz2027, nz2027.days[3])?.id).toBe('skydive-wanaka'); // the booked jump
  expect(dayCover(nz2027, nz2027.days[4])?.id).not.toBe('skydive-wanaka'); // the fallback morning
});
