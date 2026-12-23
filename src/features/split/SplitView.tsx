import { useEffect, useState } from 'preact/hooks';
import { Icon } from '../../components/Icon';
import { Avatar, Critter } from '../../components/Animals';
import { Sheet } from '../../components/Sheet';
import type { Trip } from '../../trips/types';
import { categoryOf, twd } from './categories';
import { type ExpenseDraft, ExpenseForm } from './ExpenseForm';
import type { Rates } from './fx';
import { balances, isPersonal, settleUp } from './settle';
import { SpendOverview } from './SpendOverview';
import type { ExpenseRecord } from './useExpenses';

type Props = {
  trip: Trip;
  /** My member id. */
  me: string;
  expenses: ExpenseRecord[];
  rates: Rates | null;
  onSave(draft: ExpenseDraft, id?: string): void;
  onDelete(id: string): void;
  onRestore(id: string): void;
  /** Opened from a "log an expense" shortcut: show the form at once. */
  adding?: boolean;
  onAdded?(): void;
};

function dayLabel(d: Date, timeZone: string) {
  return new Intl.DateTimeFormat('zh-TW', { timeZone, month: 'numeric', day: 'numeric', weekday: 'short' }).format(d);
}

/** Shared expenses: where I stand, who pays whom to settle, and every entry. All totals in TWD. */
export function SplitView({ trip, me, expenses, rates, onSave, onDelete, onRestore, adding, onAdded }: Props) {
  const [editing, setEditing] = useState<ExpenseRecord | 'new' | null>(adding ? 'new' : null);
  useEffect(() => {
    if (adding) setEditing('new');
  }, [adding]);
  const close = () => {
    setEditing(null);
    if (adding) onAdded?.();
  };
  const [showDeleted, setShowDeleted] = useState(false);
  const name = (id: string) => trip.members.find((m) => m.id === id)?.name ?? id;
  const face = (id: string) => {
    const m = trip.members.find((x) => x.id === id);
    return m && <Avatar animal={m.animal} size={30} />;
  };
  // What others bought for themselves is theirs to look at, unless I am the one who wrote it down.
  const visible = expenses.filter((e) => !isPersonal(e) || e.payerMemberId === me || e.createdByName === name(me));
  const live = visible.filter((e) => !e.deleted);
  const deleted = visible.filter((e) => e.deleted);
  const net = balances(live, trip.members.map((m) => m.id));
  const plan = settleUp(net);
  const mine = net[me] ?? 0;

  const groups: { label: string; items: ExpenseRecord[] }[] = [];
  for (const e of live) {
    const label = dayLabel(e.createdAt, trip.timeZone);
    const g = groups[groups.length - 1];
    if (g && g.label === label) g.items.push(e);
    else groups.push({ label, items: [e] });
  }

  return (
    <div class="split">
      <h1 class="page-title">分帳</h1>

      {live.length === 0 ? (
        <section class="split-start">
          <svg viewBox="-40 -126 88 130" width="104" aria-hidden="true"><Critter animal="giraffe" x={0} y={0} /></svg>
          <h2>先記第一筆</h2>
          <p>還沒有任何花費。住宿訂金、活動或租車先付了，現在就可以記，誰該給誰多少會自動算好。自己買的也能記，不會算進分帳。</p>
        </section>
      ) : (
        <>
        <SpendOverview expenses={live} me={me} people={trip.members.length} />
        {live.some((e) => !isPersonal(e)) && <section class="balance-card">
          <p class="balance-label">{mine > 0 ? '你可以收回' : mine < 0 ? '你要付' : '你目前'}</p>
          <p class="balance-amount">{mine === 0 ? '打平' : twd(mine)}</p>
        </section>}
        </>
      )}

      {plan.length > 0 && (
        <section class="section">
          <h2 class="section-title">怎麼結清</h2>
          <ul class="transfer-list" aria-label="怎麼結清">
            {plan.map((t) => (
              <li key={`${t.from}-${t.to}`} class={t.from === me || t.to === me ? 'is-me' : undefined}>
                <span class="transfer-who">
                  {face(t.from)} {name(t.from)} <span class="transfer-arrow" aria-label="付給">→</span> {face(t.to)} {name(t.to)}
                </span>
                <span class="transfer-amount">{twd(t.amount)}</span>
              </li>
            ))}
          </ul>
          <p class="muted fine">金額都以台幣計算，每人一樣多，除不盡就無條件進位。</p>
        </section>
      )}

      <section class="section">
        {live.length > 0 && <h2 class="section-title">明細</h2>}
        {groups.map((g) => (
          <div key={g.label} class="expense-day">
            <h3 class="expense-day-label">{g.label}</h3>
            <ul class="expense-list">
              {g.items.map((e) => {
                const cat = categoryOf(e.category);
                return (
                  <li key={e.id}>
                    <button type="button" class="expense-row" onClick={() => setEditing(e)}>
                      <span class="expense-icon"><Icon name={cat.icon} size={20} /></span>
                      <span class="expense-text">
                        <strong>{e.title}</strong>
                        <span>
                          {isPersonal(e) ? `${e.payerMemberId === me ? '我' : name(e.payerMemberId)}自己的` : <>{name(e.payerMemberId)} 付・{e.splitMemberIds.length === trip.members.length ? '全部平分' : `${e.splitMemberIds.length} 人分`}</>}
                        </span>
                      </span>
                      <span class="expense-amount">
                        <strong>{twd(e.amountTWD)}</strong>
                        {e.currency !== 'TWD' && <span>{e.currency} {e.amount.toLocaleString('en-US')}</span>}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        {deleted.length > 0 && (
          <details class="deleted" open={showDeleted} onToggle={(e) => setShowDeleted((e.currentTarget as HTMLDetailsElement).open)}>
            <summary>已刪除 {deleted.length} 筆 <Icon name="chevron" size={14} /></summary>
            <ul class="expense-list">
              {deleted.map((e) => (
                <li key={e.id} class="deleted-row">
                  <span>{e.title}・{twd(e.amountTWD)}</span>
                  <button type="button" class="text-btn" onClick={() => onRestore(e.id)}>還原</button>
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>

      <button type="button" class="fab" onClick={() => setEditing('new')}>
        <Icon name="plus" size={20} /> 記一筆
      </button>

      <Sheet open={editing !== null} title={editing === 'new' ? '記一筆' : '修改這筆'} onClose={close}>
        {editing !== null && (
          <ExpenseForm
            trip={trip}
            me={me}
            rates={rates}
            initial={editing === 'new' ? undefined : editing}
            onCancel={close}
            onSave={(draft) => {
              onSave(draft, editing === 'new' ? undefined : editing.id);
              close();
            }}
            onDelete={
              editing === 'new'
                ? undefined
                : () => {
                    onDelete(editing.id);
                    close();
                  }
            }
          />
        )}
      </Sheet>
    </div>
  );
}
