import { fireEvent, render, screen, waitFor } from '@testing-library/preact';
import { JoinView } from '../../src/features/join/JoinView';
import { JoinError } from '../../src/features/join/joinTrip';

function setOnline(v: boolean) {
  Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => v });
}
afterEach(() => setOnline(true));

test('offline first open explains that joining needs network', () => {
  setOnline(false);
  render(<JoinView onJoined={() => {}} join={vi.fn()} />);
  expect(screen.getByText('第一次加入需要網路')).toBeTruthy();
  expect((screen.getByRole('button', { name: '下一步' }) as HTMLButtonElement).disabled).toBe(true);
});

async function enterCode(code: string) {
  fireEvent.input(screen.getByLabelText('邀請碼'), { target: { value: code } });
  fireEvent.click(screen.getByRole('button', { name: '下一步' }));
}
async function enterName(name: string) {
  fireEvent.input(await screen.findByLabelText('你的名字'), { target: { value: name } });
  fireEvent.click(screen.getByRole('button', { name: '加入旅程' }));
}

test('valid code asks for your name', async () => {
  render(<JoinView onJoined={() => {}} join={vi.fn()} />);
  await enterCode('nz27-kiwi');
  expect(await screen.findByLabelText('你的名字')).toBeTruthy();
});

test('unknown code is rejected before network', () => {
  const join = vi.fn();
  render(<JoinView onJoined={() => {}} join={join} />);
  fireEvent.input(screen.getByLabelText('邀請碼'), { target: { value: 'ABCD-1234' } });
  fireEvent.click(screen.getByRole('button', { name: '下一步' }));
  expect(screen.getByText('邀請碼不正確')).toBeTruthy();
  expect(join).not.toHaveBeenCalled();
});

test('server-rejected code shows an error', async () => {
  const join = vi.fn().mockRejectedValue(new JoinError('bad-code'));
  render(<JoinView onJoined={() => {}} join={join} />);
  await enterCode('NZ27-WRONG');
  await enterName('Paul');
  await waitFor(() => expect(screen.getByText('邀請碼不正確')).toBeTruthy());
  expect(join).toHaveBeenCalledWith('NZ27WRONG', 'Paul');
});

test('successful join reports the session', async () => {
  const session = { tripId: 'nz-2027', name: 'Misky', uid: 'u1' };
  const onJoined = vi.fn();
  render(<JoinView onJoined={onJoined} join={vi.fn().mockResolvedValue(session)} />);
  await enterCode('NZ27-KIWI');
  await enterName('Misky');
  await waitFor(() => expect(onJoined).toHaveBeenCalledWith(session));
});

test('with other trips already joined, the join screen can be dismissed', () => {
  const onCancel = vi.fn();
  render(<JoinView onJoined={() => {}} join={vi.fn()} onCancel={onCancel} />);
  fireEvent.click(screen.getByRole('button', { name: '返回' }));
  expect(onCancel).toHaveBeenCalled();
});

test('the first-ever join screen has no way back', () => {
  render(<JoinView onJoined={() => {}} join={vi.fn()} />);
  expect(screen.queryByRole('button', { name: '返回' })).toBeNull();
});

test('before a code is typed nothing names a country; the trip appears with its code', async () => {
  const { container } = render(<JoinView onJoined={() => {}} join={vi.fn()} />);
  expect(container.textContent).not.toMatch(/Kia ora|紐西蘭/);
  expect(container.querySelector('.planet')).toBeTruthy();
  expect(container.querySelector('.van')).toBeNull();
  await enterCode('nz27-kiwi');
  expect(await screen.findByText(/紐西蘭/)).toBeTruthy();
  expect(container.querySelector('.van')).toBeTruthy();
});

test('an invite link fills in the code, so a friend only types a name', async () => {
  location.hash = '#/join/NZ27KIWI';
  const session = { tripId: 'nz-2027', name: 'Misky', uid: 'u1' };
  const join = vi.fn().mockResolvedValue(session);
  render(<JoinView onJoined={() => {}} join={join} />);
  await enterName('Misky');
  await waitFor(() => expect(join).toHaveBeenCalledWith('NZ27KIWI', 'Misky'));
  location.hash = '';
});

test('a damaged invite link just asks for the code', () => {
  location.hash = '#/join/%E0%A4%A';
  render(<JoinView onJoined={() => {}} join={vi.fn()} />);
  expect(screen.getByLabelText('邀請碼')).toBeTruthy();
  location.hash = '';
});
