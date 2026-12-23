import type { Currency } from '../../trips/types';

export type Category = 'fuel' | 'grocery' | 'stay' | 'food' | 'activity' | 'other';

export type Expense = {
  id: string;
  title: string;
  category: Category;
  amount: number;
  currency: Currency;
  /** Fixed when the expense was recorded, so later rate changes do not move old entries. */
  rateToTWD: number;
  /** Whole New Taiwan dollars; every settlement is done in TWD. */
  amountTWD: number;
  payerMemberId: string;
  splitMemberIds: string[];
  deleted?: boolean;
};

/** How many TWD one unit of `currency` buys, from a table of rates against any base. */
export function rateToTWD(currency: Currency, rates: Partial<Record<Currency, number>>): number {
  const twd = rates.TWD;
  const c = rates[currency];
  if (!twd || !c) throw new Error(`no rate for ${currency}`);
  return twd / c;
}

export const toTWD = (amount: number, rate: number) => Math.round(amount * rate);

/** What each of `n` people pays: the same whole amount for all, rounded up so the payer is never short. */
export const shareOf = (amountTWD: number, n: number) => Math.ceil(amountTWD / n);

/** Something one person bought for themselves: it counts as their spending but nobody owes anything. */
export const isPersonal = (e: Expense) => e.splitMemberIds.length === 1 && e.splitMemberIds[0] === e.payerMemberId;

type Spent = { category: Category; amount: number };

/** One person's spending: their share of what was split, and what they bought for themselves. */
export const spentBy = (expenses: Expense[], id: string): Spent[] =>
  expenses.filter((e) => !e.deleted && e.splitMemberIds.includes(id)).map((e) => ({ category: e.category, amount: shareOf(e.amountTWD, e.splitMemberIds.length) }));

const ORDER: Category[] = ['fuel', 'grocery', 'food', 'activity', 'stay', 'other'];

/** Totals per category in a fixed order, without empty ones. Whole percentages that add up to 100. */
export function byCategory(items: Spent[]): (Spent & { percent: number })[] {
  const total = items.reduce((s, x) => s + x.amount, 0);
  const rows = ORDER.map((category) => ({ category, amount: items.filter((x) => x.category === category).reduce((s, x) => s + x.amount, 0) }))
    .filter((r) => r.amount > 0)
    .map((r) => ({ ...r, percent: Math.floor((r.amount / total) * 100), rest: ((r.amount / total) * 100) % 1 }));
  let left = 100 - rows.reduce((s, r) => s + r.percent, 0);
  for (const r of [...rows].sort((a, b) => b.rest - a.rest)) if (left-- > 0) r.percent++;
  return rows.map(({ rest: _, ...r }) => r);
}

/** Each person's net position in TWD: what the others owe them minus what they owe. Positive means they get money back. */
export function balances(expenses: Expense[], memberIds: string[]): Record<string, number> {
  const net: Record<string, number> = Object.fromEntries(memberIds.map((id) => [id, 0]));
  for (const e of expenses) {
    if (e.deleted || !e.splitMemberIds.length) continue;
    const share = shareOf(e.amountTWD, e.splitMemberIds.length);
    for (const id of e.splitMemberIds) {
      net[id] = (net[id] ?? 0) - share;
      net[e.payerMemberId] = (net[e.payerMemberId] ?? 0) + share;
    }
  }
  return net;
}

export type Transfer = { from: string; to: string; amount: number };

/** Who pays whom: the largest debt goes to the largest creditor first, which keeps transfers few. */
export function settleUp(net: Record<string, number>): Transfer[] {
  const owe = Object.entries(net).filter(([, v]) => v < 0).map(([id, v]) => ({ id, v: -v }));
  const get = Object.entries(net).filter(([, v]) => v > 0).map(([id, v]) => ({ id, v }));
  const out: Transfer[] = [];
  const byLargest = (a: { v: number }, b: { v: number }) => b.v - a.v;
  owe.sort(byLargest);
  get.sort(byLargest);
  let i = 0;
  let j = 0;
  while (i < owe.length && j < get.length) {
    const amount = Math.min(owe[i].v, get[j].v);
    out.push({ from: owe[i].id, to: get[j].id, amount });
    owe[i].v -= amount;
    get[j].v -= amount;
    if (owe[i].v === 0) i++;
    if (get[j].v === 0) j++;
  }
  return out;
}
