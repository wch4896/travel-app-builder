import { render, screen } from '@testing-library/preact';
import type { ComponentProps } from 'preact';
import { InfoView } from '../../src/features/info/InfoView';
import { nz2027 } from '../../src/trips/nz-2027';

const session = { tripId: 'nz-2027', name: 'Paul', uid: 'u1' };
const base: Omit<ComponentProps<typeof InfoView>, 'priv'> = {
  trip: nz2027, session, store: { sessions: [session], current: 'nz-2027' }, onSwitch: () => {}, onAdd: () => {},
};

test('missing private details still shows public flight times', () => {
  render(<InfoView {...base} priv={{ status: 'error' }} />);
  expect(screen.getByText('訂位資料讀取失敗')).toBeTruthy();
  expect(screen.getAllByText(/NZ063/).length).toBeGreaterThan(0);
});

test('a loaded booking reference can be copied', () => {
  render(<InfoView {...base} priv={{ status: 'ready', data: { flightPnr: { sin: 'ABC123' } } }} />);
  expect(screen.getByText('ABC123')).toBeTruthy();
  expect(screen.getAllByRole('button', { name: /複製/ }).length).toBeGreaterThan(0);
});

test('no empty card where a booking reference would go', () => {
  const { container } = render(<InfoView {...base} priv={{ status: 'ready', data: {} }} />);
  expect([...container.querySelectorAll('.panel')].filter((p) => !p.textContent?.trim())).toEqual([]);
});

test('emergency numbers are tappable', () => {
  render(<InfoView {...base} priv={{ status: 'missing' }} />);
  expect(screen.getByRole('link', { name: /111/ }).getAttribute('href')).toBe('tel:111');
});

test('emergency comes first, and only Singapore flights are listed', () => {
  render(<InfoView {...base} priv={{ status: 'missing' }} />);
  expect(screen.getAllByRole('heading', { level: 2 })[0].textContent).toContain('緊急');
  expect(screen.getByText('NZ574')).toBeTruthy();
  expect(screen.queryByText(/桃園/)).toBeNull();
});

test('stays are not here; they belong to the itinerary', () => {
  render(<InfoView {...base} priv={{ status: 'missing' }} />);
  expect(screen.queryByRole('heading', { name: '住宿' })).toBeNull();
});

test('switching trips lives here now', () => {
  render(<InfoView {...base} priv={{ status: 'missing' }} />);
  expect(screen.getByRole('button', { name: /切換旅程/ })).toBeTruthy();
});
