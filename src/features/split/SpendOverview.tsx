import { useState } from 'preact/hooks';
import { categoryOf, twd } from './categories';
import { byCategory, type Category, type Expense, isPersonal, shareOf, spentBy } from './settle';

const R = 46;
const LENGTH = 2 * Math.PI * R;

/** Where the money went: the total, the average each and a ring by category, for all of us or only me. */
export function SpendOverview({ expenses, me, people }: { expenses: Expense[]; me: string; people: number }) {
  const [mine, setMine] = useState(false);
  const [picked, setPicked] = useState<Category | null>(null);
  const shared = expenses.filter((e) => !isPersonal(e));
  const items = mine ? spentBy(expenses, me) : shared.map((e) => ({ category: e.category, amount: e.amountTWD }));
  const rows = byCategory(items);
  const total = rows.reduce((s, r) => s + r.amount, 0);
  const own = expenses.filter((e) => isPersonal(e) && e.payerMemberId === me).reduce((s, e) => s + e.amountTWD, 0);
  // Built from the rounded shares, so it matches what each person owes.
  const each = Math.ceil(shared.reduce((s, e) => s + shareOf(e.amountTWD, e.splitMemberIds.length) * e.splitMemberIds.length, 0) / people);
  const pick = rows.find((r) => r.category === picked);
  const toggle = (c: Category) => setPicked((p) => (p === c ? null : c));
  const show = (m: boolean) => {
    setMine(m);
    setPicked(null);
  };

  const gap = rows.length > 1 ? 2.5 : 0;
  let start = 0;
  return (
    <section class="spend" aria-label="花費總覽">
      <header class="spend-head">
        <h2 class="section-title">花費總覽</h2>
        <div class="segmented" role="group" aria-label="看誰的花費">
          <button type="button" aria-pressed={!mine} onClick={() => show(false)}>大家</button>
          <button type="button" aria-pressed={mine} onClick={() => show(true)}>我的</button>
        </div>
      </header>
      {total === 0 ? (
        <p class="muted">{mine ? '還沒有算到你的花費。' : '還沒有一起分的花費。'}</p>
      ) : (
        <>
          <div class="spend-body">
            <div class="donut">
              <svg viewBox="0 0 108 108" aria-hidden="true" focusable="false">
                {rows.map((r) => {
                  const len = (r.amount / total) * LENGTH;
                  const at = start;
                  start += len;
                  return (
                    <circle
                      key={r.category} cx="54" cy="54" r={R} transform="rotate(-90 54 54)"
                      class={`donut-slice${pick && pick !== r ? ' is-dim' : ''}`}
                      style={{ stroke: `var(--cat-${r.category})` }}
                      stroke-dasharray={`${Math.max(len - gap, 1)} ${LENGTH}`} stroke-dashoffset={-at}
                      onClick={() => toggle(r.category)}
                    >
                      <title>{`${categoryOf(r.category).label} ${twd(r.amount)}，${r.percent}%`}</title>
                    </circle>
                  );
                })}
              </svg>
              <p class="donut-center"><span>{pick ? categoryOf(pick.category).label : mine ? '我花了' : '總花費'}</span><strong>{twd(pick ? pick.amount : total)}</strong></p>
            </div>
            <ul class="spend-list">
              {rows.map((r) => (
                <li key={r.category}>
                  <button type="button" aria-pressed={picked === r.category} onClick={() => toggle(r.category)}>
                    <i style={{ background: `var(--cat-${r.category})` }} aria-hidden="true" />
                    <span class="spend-name">{categoryOf(r.category).label}</span>
                    <b>{r.percent}%</b>
                    <span class="spend-amount"><span class="visually-hidden">NT$</span>{r.amount.toLocaleString('en-US')}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <p class="spend-note">
            {mine ? <>一起分的 {twd(total - own)}，自己買的 {twd(own)}</> : <>平均每人 <strong>{twd(each)}</strong></>}
          </p>
        </>
      )}
    </section>
  );
}
