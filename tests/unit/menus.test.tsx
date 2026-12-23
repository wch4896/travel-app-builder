import { render, screen, within } from '@testing-library/preact';
import { ExploreView } from '../../src/features/explore/ExploreView';
import { DayView } from '../../src/features/itinerary/DayView';
import { PlaceDetail } from '../../src/features/itinerary/PlaceDetail';
import { closedOnDate } from '../../src/trips/labels';
import { nz2027 } from '../../src/trips/nz-2027';

const foods = Object.values(nz2027.places).filter((p) => p.kind === 'food');
const day = (id: string) => nz2027.days.find((d) => d.id === id)!;
const detail = (id: string) => render(<PlaceDetail trip={nz2027} place={nz2027.places[id]} me={{ uid: 'u1', name: 'Paul' }} stamps={[]} onClose={() => {}} />);

test('every restaurant recommends dishes with a reason, and says where the picks come from', () => {
  for (const p of foods) {
    expect(p.menu!.dishes.length, p.id).toBeGreaterThanOrEqual(2);
    for (const d of p.menu!.dishes) expect(d.name && d.zh && d.why, `${p.id} ${d.name}`).toBeTruthy();
    expect(p.menu!.source, p.id).toBeTruthy();
    expect(p.menu!.checked, p.id).toMatch(/^20\d\d-\d\d-\d\d$/);
  }
});

test('no restaurant makes a "number one" claim nobody checked', () => {
  const text = (p: (typeof foods)[number]) => [p.summary, ...(p.tags ?? [])].join(' ');
  expect(foods.filter((p) => /第一名|全球第一|評鑑第一|最高|CNN/.test(text(p))).map((p) => p.id)).toEqual([]);
});

test('knows which restaurants are shut on the day of the visit', () => {
  expect(closedOnDate(nz2027.places['food-fat-duck'], '2027-03-30')).toBe(true); // Tuesday
  expect(closedOnDate(nz2027.places['food-kohan'], '2027-04-04')).toBe(true); // Sunday
  expect(closedOnDate(nz2027.places['food-fergburger'], '2027-03-31')).toBe(false);
});

test('every day offers at least two places that are open', () => {
  for (const d of nz2027.days) expect(d.food.filter((id) => !closedOnDate(nz2027.places[id], d.date)).length, d.id).toBeGreaterThanOrEqual(2);
});

test('the day page marks a restaurant that is shut that day', () => {
  render(<DayView trip={nz2027} day={day('d5')} statuses={{}} />);
  const food = within(screen.getByRole('list', { name: '美食' }));
  expect(food.getByText('The Fat Duck 餐酒館').closest('a')!.textContent).toContain('當天公休');
  expect(food.getByText('La Toscana 披薩').closest('a')!.textContent).not.toContain('當天公休');
});

test('a restaurant page gives each dish, its price and why, then the source', () => {
  detail('food-fergburger');
  const dish = within(screen.getByText('Sweet Bambi').closest('li')!);
  expect(dish.getByText('峽灣野生鹿肉堡')).toBeTruthy();
  expect(dish.getByText('$19.5')).toBeTruthy();
  expect(screen.getByText(/官方菜單/)).toBeTruthy();
  expect(screen.getByRole('link', { name: /D6/ }).textContent).toContain('推薦');
});

test('a restaurant page warns when it is shut on the planned day', () => {
  detail('food-kohan');
  expect(screen.getByRole('link', { name: /D10/ }).textContent).toContain('當天公休');
});

test('dishes can be searched in Chinese', async () => {
  const { fireEvent } = await import('@testing-library/preact');
  render(<ExploreView trip={nz2027} kind="food" />);
  fireEvent.input(screen.getByRole('searchbox'), { target: { value: '鹿肉' } });
  expect(screen.getByText('Fergburger 巨無霸漢堡')).toBeTruthy();
  expect(screen.queryByText('Mrs Ferg 義式冰淇淋')).toBeNull();
});
