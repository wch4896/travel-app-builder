import { fireEvent, render, screen, within } from '@testing-library/preact';
import { SplitView } from '../../src/features/split/SplitView';
import type { ExpenseRecord } from '../../src/features/split/useExpenses';
import { nz2027 } from '../../src/trips/nz-2027';

const everyone = ['paul', 'misky', 'mason', 'mickey', 'charlie'];
const rec = (id: string, amountTWD: number, payer: string, extra: Partial<ExpenseRecord> = {}): ExpenseRecord => ({
  id, title: id, category: 'food', amount: amountTWD, currency: 'TWD', rateToTWD: 1, amountTWD,
  payerMemberId: payer, splitMemberIds: everyone, deleted: false,
  createdByName: 'Paul', updatedByName: 'Paul', createdAt: new Date('2027-03-27T08:00:00+13:00'), ...extra,
});
const noop = () => {};
const props = { trip: nz2027, me: 'mason', rates: null, onSave: noop, onDelete: noop, onRestore: noop };

test('my position up top, then who pays whom', () => {
  render(<SplitView {...props} expenses={[rec('晚餐', 1000, 'paul')]} />);
  expect(screen.getByText('你要付')).toBeTruthy();
  expect(screen.getAllByText('NT$200').length).toBeGreaterThan(0);
  const plan = screen.getByRole('list', { name: '怎麼結清' });
  expect(within(plan).getAllByRole('listitem')).toHaveLength(4);
  expect(within(plan).getByText(/Mason/).closest('li')?.classList.contains('is-me')).toBe(true);
});

test('each expense is listed; a deleted one only counts again after restoring it', () => {
  const onRestore = vi.fn();
  render(<SplitView {...props} onRestore={onRestore} expenses={[rec('晚餐', 1000, 'paul'), rec('油錢', 500, 'mason', { deleted: true })]} />);
  expect(screen.getByRole('button', { name: /晚餐/ })).toBeTruthy();
  fireEvent.click(screen.getByText(/已刪除 1 筆/));
  fireEvent.click(screen.getByRole('button', { name: '還原' }));
  expect(onRestore).toHaveBeenCalledWith('油錢');
});

test('nothing recorded yet: an invitation to add the first one', () => {
  render(<SplitView {...props} expenses={[]} />);
  expect(screen.getByText(/還沒有任何花費/)).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: /記一筆/ }));
  expect(screen.getByLabelText('金額')).toBeTruthy();
});

test('opened from a shortcut, the form is ready at once', () => {
  const onAdded = vi.fn();
  render(<SplitView {...props} expenses={[]} adding onAdded={onAdded} />);
  expect(screen.getByRole('dialog', { name: '記一筆' })).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: '取消' }));
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(onAdded).toHaveBeenCalled();
});

test('before the first expense there is no zero balance and no empty list, only what to do', () => {
  render(<SplitView {...props} expenses={[rec('試記', 500, 'mason', { deleted: true })]} />);
  expect(screen.queryByText('打平')).toBeNull();
  expect(screen.queryByText(/共 0 筆/)).toBeNull();
  expect(screen.queryByRole('heading', { name: '明細' })).toBeNull();
  expect(screen.getByText(/已刪除 1 筆/)).toBeTruthy();
});

test('the overview: what we spent, the average each, and which kinds; then the same for me alone', () => {
  const list = [rec('晚餐', 1000, 'paul'), rec('加油', 1000, 'paul', { category: 'fuel' }), rec('明信片', 300, 'mason', { category: 'other', splitMemberIds: ['mason'] })];
  render(<SplitView {...props} expenses={list} />);
  const box = screen.getByRole('region', { name: '花費總覽' });
  expect(box.textContent).toContain('NT$2,000');
  expect(box.textContent).toContain('平均每人 NT$400');
  expect(within(box).getByRole('button', { name: /油錢.*50%.*NT\$1,000/ })).toBeTruthy();
  fireEvent.click(within(box).getByRole('button', { name: '我的' }));
  expect(box.textContent).toContain('NT$700');
  expect(within(box).getByRole('button', { name: /其他.*43%.*NT\$300/ })).toBeTruthy();
});

test('the average is the amount each person actually owes, not a dollar off', () => {
  render(<SplitView {...props} expenses={[rec('加油', 1781, 'paul', { category: 'fuel' })]} />);
  expect(screen.getByRole('region', { name: '花費總覽' }).textContent).toContain('平均每人 NT$357');
});

test('tapping a kind of spending shows its amount in the middle of the ring', () => {
  render(<SplitView {...props} expenses={[rec('晚餐', 600, 'paul'), rec('加油', 400, 'paul', { category: 'fuel' })]} />);
  const row = screen.getByRole('button', { name: /餐廳.*60%/ });
  fireEvent.click(row);
  expect(row.getAttribute('aria-pressed')).toBe('true');
  expect(document.querySelector('.donut-center')?.textContent).toBe('餐廳NT$600');
});

test('someone else’s personal spending stays off my list', () => {
  render(<SplitView {...props} expenses={[rec('晚餐', 1000, 'paul'), rec('巧克力', 90, 'paul', { splitMemberIds: ['paul'] })]} />);
  expect(screen.queryByText('巧克力')).toBeNull();
  expect(screen.getByRole('region', { name: '花費總覽' }).textContent).toContain('NT$1,000');
});
