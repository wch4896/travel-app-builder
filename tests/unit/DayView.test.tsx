import { render, screen, within } from '@testing-library/preact';
import { DayView } from '../../src/features/itinerary/DayView';
import { nz2027 } from '../../src/trips/nz-2027';

const day = (id: string) => nz2027.days.find((d) => d.id === id)!;

test('tentative items carry a 待定 tag', () => {
  render(<DayView trip={nz2027} day={day('d5')} statuses={{}} />);
  const item = screen.getAllByText('蒂阿瑙螢火蟲洞')[0].closest('li')!;
  expect(within(item).getByText('待定')).toBeTruthy();
});

test('activity items list their participants', () => {
  render(<DayView trip={nz2027} day={day('d4')} statuses={{}} />);
  const item = screen.getAllByText('高空跳傘')[0].closest('li')!;
  expect(within(item).getByText(/Paul.*Misky.*Charlie/)).toBeTruthy();
});

test('a superseded slot is struck through with its reason', () => {
  render(
    <DayView trip={nz2027} day={day('d2')} statuses={{ glacier: { status: 'rescheduled', slotId: 'glacier-2', updatedBy: 'paul', updatedAt: new Date(0) } }} />,
  );
  const item = screen.getByText('冰川直升機健行').closest('li')!;
  expect(item.className).toContain('is-muted');
  expect(within(item).getByText('已改期')).toBeTruthy();
});

test('food recommendations show must-try dishes', () => {
  const d = day('d6');
  const withMenu = d.food.map((id) => nz2027.places[id]).find((p) => p.menu?.mustTry.length);
  if (!withMenu) return;
  render(<DayView trip={nz2027} day={d} statuses={{}} />);
  expect(screen.getAllByText(new RegExp(withMenu.menu!.mustTry[0])).length).toBeGreaterThan(0);
});

test('backup slots nobody uses yet take one line, not one stop each', () => {
  render(<DayView trip={nz2027} day={day('d3')} statuses={{}} />);
  expect(screen.getAllByText(/冰川直升機健行/)).toHaveLength(1);
  expect(screen.getByText(/冰川直升機健行/).closest('li')!.textContent).toMatch(/備案.*上午.*下午/);
});

test('the part of the day is written once, where it changes', () => {
  render(<DayView trip={nz2027} day={day('d3')} statuses={{}} />);
  expect(screen.getAllByText('下午')).toHaveLength(1);
});

test('what non-jumpers do instead shows only on the day of the jump, and fits the town', () => {
  const { unmount } = render(<DayView trip={nz2027} day={day('d8')} statuses={{}} />);
  expect(screen.queryByText(/不跳傘的人/)).toBeNull();
  unmount();
  const moved = render(<DayView trip={nz2027} day={day('d8')} statuses={{ skydive: { status: 'rescheduled', slotId: 'skydive-5', updatedBy: 'paul', updatedAt: new Date(0) } }} />);
  expect(screen.getByText(/不跳傘的人/).textContent).toMatch(/皇后鎮/);
  moved.unmount();
  render(<DayView trip={nz2027} day={day('d4')} statuses={{}} />);
  expect(screen.getByText(/不跳傘的人/).textContent).toMatch(/迷惑世界/);
});
