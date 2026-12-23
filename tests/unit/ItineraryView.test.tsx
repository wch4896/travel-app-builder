import { render, screen } from '@testing-library/preact';
import { ExploreView } from '../../src/features/explore/ExploreView';
import { ItineraryView } from '../../src/features/itinerary/ItineraryView';
import { nz2027 } from '../../src/trips/nz-2027';

afterEach(() => vi.useRealTimers());

test('the chosen day is selected; today is marked separately', () => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2027-03-28T12:00:00+13:00') });
  render(<ItineraryView trip={nz2027} dayId="d5" statuses={{}} />);
  expect(screen.getByRole('tab', { selected: true }).textContent).toContain('D5');
  expect(screen.getByRole('tab', { current: 'date' }).textContent).toContain('D3');
});

test('days and places are two views of the same tab', () => {
  render(<ItineraryView trip={nz2027} statuses={{}} />);
  expect(screen.getByRole('link', { name: '每天' }).getAttribute('aria-current')).toBe('true');
  expect(screen.getByRole('link', { name: '景點' }).getAttribute('href')).toBe('#/explore/spot');
});

test('the places view offers sights and food', () => {
  render(<ExploreView trip={nz2027} kind="food" />);
  expect(screen.getByRole('heading', { name: '行程' })).toBeTruthy();
  expect(screen.getByRole('link', { name: '美食' }).getAttribute('aria-current')).toBe('true');
  expect(screen.queryAllByRole('tab')).toEqual([]); // one row of switches, not two
});
