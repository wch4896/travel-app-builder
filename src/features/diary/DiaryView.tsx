import { useState } from 'preact/hooks';
import { Icon } from '../../components/Icon';
import type { Day, Trip } from '../../trips/types';
import { md } from '../../lib/dates';
import { markVolumeRead, seriesName, volumeName } from './book';
import { BookReader } from './BookReader';
import { type DiaryPhase, diaryState, finishSentence, lastWords, MAX_CHARS, type Pen, penState, progress, segmentProblem, TAIL_CHARS } from './diary';
import { SpellPage } from './SpellPage';

export type Segment = { id: string; text: string; authorUid: string; createdAt: Date };

type Props = {
  trip: Trip;
  /** The trip day this diary belongs to; leave out for the practice diary, which is always open and readable. */
  day?: Day;
  me: { uid: string; name: string };
  now: Date;
  pen: Pen;
  segments: Segment[];
  /** True while this device writes without a connection; the pen cannot be checked then. */
  offlineWriting?: boolean;
  onTake(): void;
  onRelease(): void;
  onAdd(text: string): void;
};

/** One day's relay diary: take the pen, see only the last few characters, add yours. Everything else stays in unreadable letters until it is sealed. */
export function DiaryView({ trip, day, me, now, pen, segments, offlineWriting, onTake, onRelease, onAdd }: Props) {
  const [text, setText] = useState('');
  const [peek, setPeek] = useState(false);
  const practice = !day;
  const { phase, closeTime } = day ? diaryState(trip, day, now) : { phase: (peek ? 'sealed' : 'open') as DiaryPhase, closeTime: '' };
  const ordered = [...segments].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  const dayN = day ? trip.days.indexOf(day) + 1 : 0;
  const pens = penState(pen, me.uid, now);

  const header = (
    <header class="diary-head">
      <p class="diary-kicker">{day ? `${seriesName(trip)} ${volumeName(dayN)}，${md(day.date)}` : '練習用，出發前隨便寫'}</p>
      <h1 class="diary-title">{day ? day.title : '試寫日記'}</h1>
    </header>
  );

  if (phase === 'upcoming') {
    return (
      <div class="diary">
        {header}
        <p class="diary-note">這一天的日記在 {md(day!.date)} 當天開放，{closeTime} 封筆後才能翻開。</p>
      </div>
    );
  }

  if (phase === 'sealed') {
    const next = day && trip.days[dayN];
    const nextOut = next && diaryState(trip, next, now).phase === 'sealed';
    return (
      <div class="diary diary-reading">
        <h1 class="visually-hidden">{day ? day.title : '試寫日記'}</h1>
        <BookReader
          art={day ? day.cover : 'practice'}
          series={seriesName(trip)}
          volume={day ? volumeName(dayN) : '試閱本'}
          title={day ? day.title : '出發前的練習'}
          date={day ? md(day.date) : '練習用'}
          parts={ordered.map((s) => ({ ...s, text: finishSentence(s.text) }))}
          onOpen={() => day && markVolumeRead(trip.id, day.id)}
          after={practice ? (
            <button type="button" class="btn btn-secondary" onClick={() => setPeek(false)}>回去接著寫</button>
          ) : (
            <>
              {nextOut && <a class="btn btn-primary" href={`#/diary/${next.id}`}>看{volumeName(dayN + 1)}</a>}
              <a class="btn btn-secondary" href="#/us">回書架</a>
            </>
          )}
        />
      </div>
    );
  }

  const so = progress(ordered);
  const writing = pens === 'mine' || offlineWriting;
  if (!writing) {
    return (
      <div class="diary">
        {header}
        <section class="diary-waiting">
          {ordered.length > 0 && <SpellPage parts={ordered} />}
          <p class="diary-count">{ordered.length ? `${so.people} 個人寫了 ${so.chars} 個字` : '今天還沒有人寫'}</p>
          <p class="muted">
            寫進去的字會變成看不懂的符文。輪到你時，只有最後 {TAIL_CHARS} 個字會現形。{practice ? '正式的日記要等當天封筆才能全部解開，這本隨時可以。' : `${closeTime} 封筆後，整本才會解開。`}
          </p>
          {pens === 'taken' ? (
            <p class="pen-busy" role="status">有人正在寫…</p>
          ) : (
            <button type="button" class="btn btn-primary diary-take" onClick={onTake}>
              <Icon name="pen" size={18} />拿筆接下一句
            </button>
          )}
          {practice && (
            <button type="button" class="btn btn-secondary diary-take" onClick={() => setPeek(true)}>看它變成一本書</button>
          )}
        </section>
      </div>
    );
  }

  const previous = ordered.length ? lastWords(ordered[ordered.length - 1].text) : '';
  const problem = segmentProblem(text);
  const count = [...text.trim()].length;
  return (
    <div class="diary">
      {header}
      <section class="diary-write">
        {previous ? (
          <SpellPage parts={ordered}>
            <blockquote class="spell-tail">
              <p>{previous}</p>
              <footer>前面還有 {Math.max(0, so.chars - TAIL_CHARS)} 個字，封筆後才看得懂</footer>
            </blockquote>
          </SpellPage>
        ) : (
          <p class="diary-first">今天的第一句由你開始</p>
        )}
        <label class="diary-box">
          <span class="visually-hidden">你的這一段</span>
          <textarea
            aria-label="你的這一段"
            rows={5}
            maxLength={MAX_CHARS + 20}
            placeholder="接著寫下去…"
            value={text}
            onInput={(e) => setText((e.target as HTMLTextAreaElement).value)}
            autoFocus
          />
        </label>
        <p class={`diary-counter${problem && count > 0 ? ' is-off' : ''}`}>{problem && count > 0 ? problem : `${count} / ${MAX_CHARS}`}</p>
        {offlineWriting && <p class="diary-offline">離線中，你的這段會在連線後接到日記裡。</p>}
        <div class="form-actions">
          <button
            type="button"
            class="btn btn-primary btn-grow"
            disabled={problem !== null}
            onClick={() => {
              onAdd(text.trim());
              setText('');
            }}
          >
            接上去
          </button>
          <button type="button" class="btn btn-secondary" onClick={onRelease}>放下筆</button>
        </div>
      </section>
    </div>
  );
}
