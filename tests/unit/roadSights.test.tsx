import { fireEvent, render } from '@testing-library/preact';
import { RoadTrip } from '../../src/components/RoadTrip';
import { LANES, SIGHTS, nextSight } from '../../src/components/Sights';

beforeEach(() => localStorage.clear());

const shown = (el: Element) => [...el.querySelectorAll('[data-sight]')].map((x) => x.getAttribute('data-sight'));

test('more than sheep: a sight on the lake, on the hill and by the road', () => {
  const { container } = render(<RoadTrip sky="day" />);
  expect(shown(container).length).toBeGreaterThanOrEqual(3);
  expect(LANES.hill).toContain('haka');
});

test('the same sight never comes twice in a row, and the moa is rare', () => {
  for (const lane of Object.values(LANES)) for (const s of lane) for (const r of [0, 0.3, 0.6, 0.99]) expect(nextSight(lane, s, () => r)).not.toBe(s);
  let moa = 0;
  for (let i = 0; i < 1000; i++) if (nextSight(LANES.road, 'kiwi', () => i / 1000) === 'moa') moa++;
  expect(moa).toBeGreaterThan(20);
  expect(moa).toBeLessThan(150);
});

test('once a sight has gone by, another one comes', () => {
  const { container } = render(<RoadTrip sky="day" />);
  const p = container.querySelector('.passer')!;
  const before = p.getAttribute('data-sight');
  fireEvent(p, new Event('animationiteration'));
  expect(p.getAttribute('data-sight')).not.toBe(before);
});

test('tapping one tells what it is and keeps count of those found', () => {
  const { container } = render(<RoadTrip sky="day" />);
  const p = container.querySelector('.passer')!;
  fireEvent.click(p);
  expect(p.textContent).toContain(SIGHTS[p.getAttribute('data-sight') as keyof typeof SIGHTS].zh);
  expect(p.textContent).toContain(`1/${Object.keys(SIGHTS).length}`);
});
