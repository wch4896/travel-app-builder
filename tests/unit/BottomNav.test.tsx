import { render, screen } from '@testing-library/preact';
import { BottomNav } from '../../src/components/BottomNav';
import type { Route } from '../../src/router';

test('five tabs, information among them', () => {
  render(<BottomNav route={{ tab: 'today' }} />);
  expect(screen.getAllByRole('link').map((a) => a.textContent)).toEqual(['今天', '行程', '分帳', '回憶', '資訊']);
});

test.each<[Route, string]>([
  [{ tab: 'explore', kind: 'food' }, '行程'],
  [{ tab: 'diary', dayId: 'd3' }, '回憶'],
  [{ tab: 'info' }, '資訊'],
])('%o belongs to %s', (route, label) => {
  render(<BottomNav route={route} />);
  expect(screen.getByRole('link', { current: 'page' }).textContent).toBe(label);
});
