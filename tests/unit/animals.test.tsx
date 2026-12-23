import { render } from '@testing-library/preact';
import { LittlePlanet } from '../../src/components/LittlePlanet';
import { RoadTrip } from '../../src/components/RoadTrip';
import { nz2027 } from '../../src/trips/nz-2027';

const cast = (el: Element) => new Set([...el.querySelectorAll('[data-animal]')].map((x) => x.getAttribute('data-animal')));

test('every member is a different animal, and the giraffe leads', () => {
  const animals = nz2027.members.map((m) => m.animal);
  expect(new Set(animals).size).toBe(animals.length);
  expect(animals[0]).toBe('giraffe');
});

test('all five friends walk the planet and ride in the van', () => {
  for (const scene of [<LittlePlanet sky="day" />, <RoadTrip sky="day" />]) {
    const { container, unmount } = render(scene);
    for (const m of nz2027.members) expect(cast(container)).toContain(m.animal);
    unmount();
  }
});

test('a kea rides on the roof', () => {
  expect(cast(render(<RoadTrip sky="day" />).container)).toContain('kea');
});
