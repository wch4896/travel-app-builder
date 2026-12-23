import { Icon } from '../../components/Icon';
import { md } from '../../lib/dates';
import type { Trip } from '../../trips/types';
import { diaryState } from './diary';

export function DiaryCard({ href, title, text }: { href: string; title: string; text: string }) {
  return (
    <a class="diary-card" href={href} aria-label={`${title}，${text}`}>
      <span class="diary-card-icon"><Icon name="pen" size={22} /></span>
      <span class="diary-card-body">
        <strong>{title}</strong>
        <span>{text}</span>
      </span>
    </a>
  );
}

export const PracticeDiaryCard = () => (
  <DiaryCard href="#/diary/practice" title="試寫日記" text="先練習怎麼接龍，這篇隨時可以讀" />
);

/** The days whose diary is sealed and can be read, latest first. */
export function SealedDiaries({ trip, now }: { trip: Trip; now: Date }) {
  const sealed = trip.days.map((day, i) => ({ day, n: i + 1 })).filter(({ day }) => diaryState(trip, day, now).phase === 'sealed').reverse();
  if (sealed.length === 0) return null;
  return (
    <ul class="diary-days">
      {sealed.map(({ day, n }) => (
        <li key={day.id}>
          <a href={`#/diary/${day.id}`} class="diary-day">
            <span class="diary-day-n">D{n}</span>
            <span class="diary-day-title">{day.title}</span>
            <span class="muted">{md(day.date)}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
