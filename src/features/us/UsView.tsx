import { useState } from 'preact/hooks';
import { Photo } from '../../components/Photo';
import type { Trip } from '../../trips/types';
import { memberByName } from '../../trips/labels';
import { diaryState } from '../diary/diary';
import { DiaryCard, DiaryShelf, PracticeDiaryCard } from '../diary/DiaryList';
import { leaderboard, passportPages, type Stamp } from '../stamps/passport';
import { StampMark } from '../stamps/StampMark';

type Props = { trip: Trip; me: { uid: string; name: string }; stamps: Stamp[]; now?: Date };

/** Everything the group shares: the relay diary, my passport of stamps, and how everyone is doing. */
export function UsView({ trip, me, stamps, now = new Date() }: Props) {
  const pages = passportPages(trip, stamps, me.uid);
  const done = pages.filter((p) => p.stamp).length;
  const planned = pages.filter((p) => p.dayN).length;
  const board = leaderboard(stamps);
  const myId = memberByName(trip, me.name)?.id;
  const [all, setAll] = useState(false);
  // Collected stamps first, then the next few still to get; the whole list is one tap away.
  const short = [...pages.filter((p) => p.stamp), ...pages.filter((p) => !p.stamp).slice(0, 6 - (done % 3))];
  const shown = all ? pages : short;
  return (
    <div class="us">
      <h1 class="page-title">我們</h1>
      <ul class="crew" aria-label="同行的人">
        {trip.members.map((m) => (
          <li key={m.id} class={m.id === myId ? 'is-me' : undefined}>
            <span class="crew-face" aria-hidden="true">{m.emoji}</span>
            <span>{m.name}{m.id === myId && <span class="visually-hidden">（你）</span>}</span>
          </li>
        ))}
      </ul>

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

      {board.length > 0 && (
        <section class="section">
          <h2 class="section-title">大家蓋了幾個</h2>
          <ol class="board">
            {board.map((r) => (
              <li key={r.uid} class={`board-row${r.uid === me.uid ? ' is-me' : ''}`}>
                <span class="board-name">{r.name}</span>
                <span class="board-count">{r.count}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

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
        <DiaryCard href={`#/diary/${open.day.id}`} title="今天的接龍日記" text={`一次一個人寫，只看得到上一句，${open.closeTime} 出刊`} />
      )}
      {!started && (
        <>
          <p class="section-sub">出發當天開始，每天一集。大家輪流接著寫，晚上封筆才能翻開。</p>
          <PracticeDiaryCard />
        </>
      )}
      <DiaryShelf trip={trip} now={now} />
    </section>
  );
}
