import { clock12 } from '../../lib/dates';
import { useState } from 'preact/hooks';
import { Photo } from '../../components/Photo';
import type { Trip } from '../../trips/types';
import { diaryState } from '../diary/diary';
import { DiaryCard, DiaryShelf, PracticeDiaryCard } from '../diary/DiaryList';
import { passportPages, type Stamp } from '../stamps/passport';
import { StampMark } from '../stamps/StampMark';

type Props = { trip: Trip; me: { uid: string; name: string }; stamps: Stamp[]; now?: Date };

/** What is kept from the trip: the relay diary and my passport of stamps. */
export function UsView({ trip, me, stamps, now = new Date() }: Props) {
  const pages = passportPages(trip, stamps, me.uid);
  const done = pages.filter((p) => p.stamp).length;
  const planned = pages.filter((p) => p.dayN).length;
  const [all, setAll] = useState(false);
  // Collected stamps first, then the next few still to get; the whole list is one tap away.
  const short = [...pages.filter((p) => p.stamp), ...pages.filter((p) => !p.stamp).slice(0, 6 - (done % 3))];
  const shown = all ? pages : short;
  return (
    <div class="us">
      <h1 class="page-title">回憶</h1>
      <DiarySection trip={trip} now={now} />

      <section class="section passport">
        <header class="passport-cover">
          <div>
            <p class="passport-kicker">{trip.title}</p>
            <h2 class="passport-name">{me.name} 的護照</h2>
          </div>
          <p class="passport-count">
            <strong>{`${done} / ${planned}`}</strong>
            <span>個郵戳</span>
          </p>
        </header>
        <div class="passport-bar" aria-hidden="true">
          <span style={{ width: `${planned ? Math.min(100, (done / planned) * 100) : 0}%` }} />
        </div>
        <ul class="passport-grid">
          {shown.map(({ place, dayN, stamp }) => (
            <li key={place.id}>
              <a href={`#/place/${place.id}`} class={`passport-page${stamp ? ' is-stamped' : ''}`} aria-label={place.name}>
                <span class="passport-mark">
                  {stamp ? <StampMark trip={trip} place={place} at={stamp.at} size={84} /> : <span class="passport-empty"><Photo place={place} />{dayN && <b>D{dayN}</b>}</span>}
                </span>
                <span class="passport-place">{place.name}</span>
              </a>
            </li>
          ))}
        </ul>
        {shown.length < pages.length && (
          <button type="button" class="passport-more" onClick={() => setAll(true)}>看全部 {pages.length} 個景點</button>
        )}
        {done === 0 && <p class="muted passport-hint">到了景點打開它的介紹頁，按「蓋章」就會出現在這裡。</p>}
      </section>
    </div>
  );
}

/** Today's relay diary to write in, and the days already sealed to read. */
function DiarySection({ trip, now }: { trip: Trip; now: Date }) {
  const states = trip.days.map((day) => ({ day, ...diaryState(trip, day, now) }));
  const open = states.find((s) => s.phase === 'open');
  const started = states.some((s) => s.phase !== 'upcoming');
  return (
    <section class="section">
      <h2 class="section-title">接龍日記</h2>
      {open && (
        <DiaryCard href={`#/diary/${open.day.id}`} title="今天的接龍日記" text={`想寫幾次都可以，今晚 ${clock12(open.closeTime)}可以看`} />
      )}
      {!started && (
        <>
          <p class="section-sub">出發當天開始，每天一本魔法書。大家輪流接著寫，內容和封面都要等晚上封筆才會現形。</p>
          <PracticeDiaryCard />
        </>
      )}
      <DiaryShelf trip={trip} now={now} />
    </section>
  );
}
