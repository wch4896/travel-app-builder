import { useLayoutEffect, useState } from 'preact/hooks';
import { Icon } from '../../components/Icon';
import type { Day, Trip } from '../../trips/types';
import { clock12, md, span } from '../../lib/dates';
import { zonedTime } from '../../lib/nzTime';
import { markVolumeRead, seriesName, volumeName } from './book';
import { BookReader } from './BookReader';
import { type DiaryPhase, diaryState, finishSentence, countWords, lastWords, MAX_CHARS, MAX_WORDS, type Pen, penState, progress, segmentProblem, TAIL_WORDS } from './diary';
import { Grimoire } from './Grimoire';
import { NightRoom } from './NightRoom';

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

/** One day's relay diary: take the pen, see only the last few words, add yours, as often as you like. Everything else stays in unreadable letters until it is sealed. */
export function DiaryView({ trip, day, me, now, pen, segments, offlineWriting, onTake, onRelease, onAdd }: Props) {
  const [text, setText] = useState('');
  const [peek, setPeek] = useState(false);
  const practice = !day;
  const { phase, closeTime } = day ? diaryState(trip, day, now) : { phase: (peek ? 'sealed' : 'open') as DiaryPhase, closeTime: '' };
  // The whole screen goes dark while the words are secret; the finished book is read in ordinary light.
  const dark = phase !== 'sealed';
  useLayoutEffect(() => {
    if (!dark) return;
    const root = document.documentElement;
    const bar = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const was = bar?.content;
    root.dataset.room = 'night';
    if (bar) bar.content = '#0a0918';
    return () => {
      delete root.dataset.room;
      if (bar && was) bar.content = was;
    };
  }, [dark]);
  const wall = zonedTime(now, trip.timeZone);
  const ordered = [...segments].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  const dayN = day ? trip.days.indexOf(day) + 1 : 0;
  const pens = penState(pen, me.uid, now);

  const header = (
    <header class="diary-head">
      <NightRoom time={wall} />
      <p class="diary-kicker">{day ? `${seriesName(trip)} ${volumeName(dayN)}，${md(day.date)}` : '練習用，出發前隨便寫'}</p>
      <h1 class="diary-title">{day ? day.title : '試寫日記'}</h1>
      {day && phase === 'open' && <p class="diary-left">{`還有 ${span(wall, closeTime)}解開`}</p>}
    </header>
  );

  if (phase === 'upcoming') {
    return (
      <div class="diary">
        {header}
        <p class="diary-note">這一天的日記在 {md(day!.date)} 當天開放，晚上 {clock12(closeTime)}可以看。</p>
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
  const opens = practice ? '隨時可以' : `今晚 ${clock12(closeTime)}`;
  const previous = ordered.length ? lastWords(ordered[ordered.length - 1].text) : '';
  const book = (
    <Grimoire
      series={practice ? '試寫日記' : seriesName(trip)}
      volume={day ? volumeName(dayN) : '試閱本'}
      date={day ? md(day.date) : '練習用'}
      opens={opens}
      parts={ordered}
      writing={writing ? { tail: previous, text } : undefined}
    />
  );
  if (!writing) {
    return (
      <div class="diary">
        {header}
        <section class="diary-waiting">
          {book}
          <p class="diary-count">{ordered.length ? `${so.people} 個人接了 ${so.turns} 棒，共 ${so.words} 個字` : '今天還沒有人寫'}</p>
          <p class="muted">
            {practice ? '正式的日記要到當天晚上才能看，這本隨時可以。' : `${opens}一起看。`}在那之前都是符文，輪到你時只看得到最後 {TAIL_WORDS} 個字。每個人想寫幾次都可以。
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

  const problem = segmentProblem(text);
  const count = countWords(text);
  return (
    <div class="diary">
      {header}
      <section class="diary-write">
        {book}
        {!previous && <p class="diary-first">今天的第一句由你開始</p>}
        <label class="diary-box">
          <span class="visually-hidden">你的這一段</span>
          <textarea
            aria-label="你的這一段"
            rows={4}
            maxLength={MAX_CHARS}
            placeholder="接著寫下去…"
            value={text}
            onInput={(e) => setText((e.target as HTMLTextAreaElement).value)}
            autoFocus
          />
        </label>
        <p class={`diary-counter${problem && count > 0 ? ' is-off' : ''}`}>{problem && count > 0 ? problem : `${count} / ${MAX_WORDS} 個字`}</p>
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
