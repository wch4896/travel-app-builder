import { render, screen, within } from '@testing-library/preact';
import { markVolumeRead, paginate, readVolumes } from '../../src/features/diary/book';
import { DiaryShelf } from '../../src/features/diary/DiaryList';
import { nz2027 } from '../../src/trips/nz-2027';

beforeEach(() => localStorage.clear());

const part = (id: string, n: number) => ({ id, text: id.repeat(n) });
const height = (page: { text: string }[]) => page.reduce((h, p) => h + Math.ceil((p.text.length + 2) / 14), 0);

test('no page is taller than the paper, and nothing is lost or reordered', () => {
  const parts = [part('a', 100), part('b', 5), part('c', 200), part('d', 10), part('e', 10), part('f', 130), part('g', 200)];
  const pages = paginate(parts);
  expect(height(pages[0])).toBeLessThanOrEqual(8);
  for (const p of pages) expect(height(p)).toBeLessThanOrEqual(11);
  expect(pages.flat().map((p) => p.text).join('')).toBe(parts.map((p) => p.text).join(''));
  expect(pages.every((p) => p.length > 0)).toBe(true);
  expect(paginate([])).toEqual([]);
});

test('pages fill up before turning, and the rest of a part carries on without a new indent', () => {
  const [first, second] = paginate([part('a', 60), part('b', 120)]);
  expect(first.map((p) => p.id)).toEqual(['a', 'b']);
  expect(second).toEqual([expect.objectContaining({ id: 'b', continued: true })]);
});

test('the shelf shows all eleven volumes, but only sealed days open', () => {
  render(<DiaryShelf trip={nz2027} now={new Date('2027-03-28T20:59:00+13:00')} />);
  const shelf = screen.getByRole('list', { name: '南島接龍記' });
  expect(within(shelf).getAllByRole('listitem')).toHaveLength(11);
  expect(within(shelf).getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual(['#/diary/d1', '#/diary/d2']);
  expect(within(shelf).getByText('今晚 21:00 出刊')).toBeTruthy();
});

test('at closing time the day joins them, marked new until it has been opened', () => {
  markVolumeRead(nz2027.id, 'd1');
  markVolumeRead(nz2027.id, 'd2');
  expect(readVolumes(nz2027.id)).toEqual(['d1', 'd2']);
  render(<DiaryShelf trip={nz2027} now={new Date('2027-03-28T21:00:00+13:00')} />);
  expect(screen.getAllByRole('link')).toHaveLength(3);
  expect(screen.getAllByText('新刊')).toHaveLength(1);
  expect(screen.getByRole('link', { name: /第 3 集.*還沒看/ })).toBeTruthy();
});

test('a cover stays a secret until its day is over', () => {
  render(<DiaryShelf trip={nz2027} now={new Date('2027-03-28T20:59:00+13:00')} />);
  const vols = within(screen.getByRole('list', { name: '南島接龍記' })).getAllByRole('listitem');
  expect(vols[1].textContent).toContain(nz2027.days[1].title);
  expect(vols[2].textContent).not.toContain(nz2027.days[2].title);
  expect(vols[2].querySelector('.cover.is-secret')).toBeTruthy();
});
