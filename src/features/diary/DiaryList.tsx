import { useLayoutEffect, useRef } from 'preact/hooks';
import { Icon } from '../../components/Icon';
import { clock12, md } from '../../lib/dates';
import type { Trip } from '../../trips/types';
import { readVolumes, seriesName, volumeName } from './book';
import { BookCover, SecretCover } from './BookCover';
import { diaryState } from './diary';

export function DiaryCard({ href, title, text, icon = 'pen' }: { href: string; title: string; text: string; icon?: 'pen' | 'book' }) {
  return (
    <a class="diary-card" href={href} aria-label={`${title}，${text}`}>
      <span class="diary-card-icon"><Icon name={icon} size={22} /></span>
      <span class="diary-card-body">
        <strong>{title}</strong>
        <span>{text}</span>
      </span>
    </a>
  );
}

export const PracticeDiaryCard = () => (
  <DiaryCard href="#/diary/practice" title="試寫日記" text="練習怎麼接龍，寫完看它變成一本書" />
);

/** The whole series on a shelf, one volume a day. A volume can be opened only once its day is sealed. */
export function DiaryShelf({ trip, now, wrap }: { trip: Trip; now: Date; wrap?: boolean }) {
  const read = readVolumes(trip.id);
  const vols = trip.days.map((day, i) => ({ day, n: i + 1, ...diaryState(trip, day, now) }));
  const latest = vols.filter((v) => v.phase === 'sealed').length - 1;
  const shelf = useRef<HTMLUListElement>(null);
  // Start at the newest volume instead of the first.
  useLayoutEffect(() => {
    const el = shelf.current;
    const book = el?.children[Math.max(0, latest)] as HTMLElement | undefined;
    if (el && book && !wrap) el.scrollLeft = book.offsetLeft - el.offsetLeft - 20;
  }, [latest, wrap]);
  return (
    <ul class={`shelf${wrap ? ' is-wrapped' : ''}`} ref={shelf} aria-label={seriesName(trip)}>
      {vols.map(({ day, n, phase, closeTime }) => {
        const cover = phase !== 'sealed' ? <SecretCover series={seriesName(trip)} volume={volumeName(n)} /> : <BookCover art={day.cover} series={seriesName(trip)} volume={volumeName(n)} title={day.title} />;
        const fresh = phase === 'sealed' && !read.includes(day.id);
        return (
          <li key={day.id} class={`vol is-${phase}`}>
            {phase === 'sealed' ? (
              <a href={`#/diary/${day.id}`} aria-label={`D${n} ${volumeName(n)}：${day.title}${fresh ? '，還沒看' : ''}`}>
                {cover}
                {fresh && <span class="vol-wrap" aria-hidden="true"><SecretCover series={seriesName(trip)} volume={volumeName(n)} /></span>}
                {fresh && <b class="vol-new">新刊</b>}
              </a>
            ) : (
              <span class="vol-shut">{cover}</span>
            )}
            <span class="vol-when">{phase === 'sealed' ? md(day.date) : phase === 'open' ? `今晚 ${clock12(closeTime)}可以看` : `${md(day.date)} 晚上 ${clock12(closeTime)}`}</span>
          </li>
        );
      })}
    </ul>
  );
}
