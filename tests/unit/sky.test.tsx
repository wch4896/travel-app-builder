import { fireEvent, render } from '@testing-library/preact';
import { RoadTrip } from '../../src/components/RoadTrip';
import { Scene } from '../../src/components/Scene';
import { skyAt } from '../../src/lib/sky';

test('the sky follows the clock on the wall, not the dark-mode setting', () => {
  const at = (h: number, m = 0) => skyAt(new Date(2026, 11, 23, h, m));
  expect([at(4, 59), at(5), at(6, 59), at(7), at(16, 59), at(17), at(18, 59), at(19), at(0)]).toEqual(['night', 'dawn', 'dawn', 'day', 'day', 'dusk', 'dusk', 'night', 'night']);
});

test('at night the sun is gone, the moon is up and the headlights are on', () => {
  const { container, rerender } = render(<RoadTrip sky="night" />);
  expect(container.querySelector('.moon')).toBeTruthy();
  expect(container.querySelector('.beam')).toBeTruthy();
  expect(container.querySelector('.sun')).toBeNull();
  rerender(<RoadTrip sky="day" />);
  expect(container.querySelector('.moon')).toBeNull();
  expect(container.querySelector('.beam')).toBeNull();
  expect(container.querySelector('.sun')).toBeTruthy();
});

test('a scene paints itself for the hour', () => {
  const { container } = render(<Scene class="x" now={new Date(2026, 11, 23, 18)}>{(sky) => <p>{sky}</p>}</Scene>);
  expect(container.querySelector('.scene')!.getAttribute('data-sky')).toBe('dusk');
  expect(container.textContent).toBe('dusk');
});

test('tapping the van makes everyone say hello', () => {
  const { container } = render(<RoadTrip sky="day" />);
  fireEvent.click(container.querySelector('.van')!);
  expect(container.querySelector('.van')!.classList.contains('is-honking')).toBe(true);
  expect(container.textContent).toContain('Kia ora');
});
