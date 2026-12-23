import { balances, byCategory, isPersonal, rateToTWD, settleUp, shareOf, spentBy, toTWD, type Expense } from '../../src/features/split/settle';

const ids = ['paul', 'misky', 'mason', 'mickey', 'charlie'];
const exp = (amountTWD: number, payer: string, split = ids, deleted = false): Expense => ({
  id: `e${amountTWD}${payer}`, title: 'x', category: 'food', amount: amountTWD, currency: 'TWD', rateToTWD: 1, amountTWD,
  payerMemberId: payer, splitMemberIds: split, deleted,
});

describe('exchange rates', () => {
  const rates = { NZD: 1, TWD: 19.5, SGD: 0.8 };
  test('a rate to TWD from a table based on any currency', () => {
    expect(rateToTWD('NZD', rates)).toBe(19.5);
    expect(rateToTWD('SGD', rates)).toBeCloseTo(24.375);
    expect(rateToTWD('TWD', rates)).toBe(1);
  });
  test('amounts in TWD are whole dollars', () => expect(toTWD(12.5, 19.5)).toBe(244));
});

test('everyone’s share is the same whole amount, rounded up', () => {
  expect(shareOf(100, 3)).toBe(34);
  expect(shareOf(1000, 5)).toBe(200);
});

test('an amount that does not divide evenly still leaves everyone owing the same', () => {
  const b = balances([exp(1781, 'paul')], ids);
  expect(b).toEqual({ paul: 357 * 4, misky: -357, mason: -357, mickey: -357, charlie: -357 });
  expect(settleUp(b).map((t) => t.amount)).toEqual([357, 357, 357, 357]);
});

test('a personal expense is paid by and for one person, and moves no balance', () => {
  expect(isPersonal(exp(300, 'misky', ['misky']))).toBe(true);
  expect(isPersonal(exp(300, 'misky', ['paul']))).toBe(false);
  expect(isPersonal(exp(300, 'misky'))).toBe(false);
  expect(Object.values(balances([exp(301, 'misky', ['misky'])], ids)).every((v) => v === 0)).toBe(true);
});

test('what one person spent: their shares plus their own purchases', () => {
  const list = [exp(1000, 'paul'), exp(300, 'misky', ['misky']), exp(500, 'paul', ['paul', 'mason'])];
  expect(spentBy(list, 'misky').map((x) => x.amount)).toEqual([200, 300]);
  expect(spentBy(list, 'mason').map((x) => x.amount)).toEqual([200, 250]);
});

test('spending by category: in a fixed order, empty ones left out, percentages adding up to 100', () => {
  const rows = byCategory([{ category: 'stay', amount: 100 }, { category: 'fuel', amount: 100 }, { category: 'food', amount: 60 }, { category: 'food', amount: 40 }]);
  expect(rows.map((r) => [r.category, r.amount])).toEqual([['fuel', 100], ['food', 100], ['stay', 100]]);
  expect(rows.reduce((s, r) => s + r.percent, 0)).toBe(100);
  expect(byCategory([])).toEqual([]);
});

test('net balance: what you paid minus your share; deleted expenses do not count', () => {
  const b = balances([exp(1000, 'paul'), exp(500, 'misky', ['misky', 'paul']), exp(9999, 'mason', ids, true)], ids);
  expect(b).toEqual({ paul: 1000 - 200 - 250, misky: 500 - 200 - 250, mason: -200, mickey: -200, charlie: -200 });
  expect(Object.values(b).reduce((s, v) => s + v, 0)).toBe(0);
});

test('settle up with as few transfers as possible, largest first', () => {
  expect(settleUp({ paul: 550, misky: 50, mason: -200, mickey: -200, charlie: -200 })).toEqual([
    { from: 'mason', to: 'paul', amount: 200 },
    { from: 'mickey', to: 'paul', amount: 200 },
    { from: 'charlie', to: 'paul', amount: 150 },
    { from: 'charlie', to: 'misky', amount: 50 },
  ]);
  expect(settleUp({ a: 0, b: 0 })).toEqual([]);
});
