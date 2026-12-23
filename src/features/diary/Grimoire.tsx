import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { Icon } from '../../components/Icon';
import { countWords } from './diary';
import { FIRST_ROOM, ROOM, RUNE_VIEW, runeAt, runeLines } from './runes';

type Props = {
  series: string;
  volume: string;
  date: string;
  /** When the words can be read, e.g. 今晚 9 點. */
  opens: string;
  parts: { id: string; text: string }[];
  /** While I hold the pen: the last words before mine, and what I have written so far. */
  writing?: { tail: string; text: string };
};

const TURN_MS = 760; // as long as the grim-turn animation in views.css

/** One turn's runes; a long turn runs over several pages. */
function turnPages(words: number, turn: number, newest: boolean) {
  const out: ComponentChildren[] = [];
  for (let from = 0; from < Math.max(1, words); ) {
    const first = from === 0;
    const n = Math.min(words - from, first ? FIRST_ROOM : ROOM);
    out.push(
      <div class={`grim-turn${newest ? ' is-new' : ''}`}>
        <p class="grim-head">第 {turn} 棒{first ? '' : '，續'}</p>
        <svg class="grim-runes" viewBox={RUNE_VIEW} aria-hidden="true" focusable="false">
          {first && (
            <g class="grim-initial">
              <rect x="0.8" y="0.8" width="28" height="26" rx="2" /><path d="M4 24q0-20 21-20M7 24q1-15 18-17" /><g transform="translate(8.500 3.500) scale(1.55)"><path d={`M0 0${runeAt(turn * 3, turn)}`} /></g>
            </g>
          )}
          <path class="grim-ink" d={runeLines(n, from, turn, first)} />
        </svg>
      </div>,
    );
    from += Math.max(1, n);
  }
  return out;
}

/** The diary before it is unlocked: an open spell book. One turn a page, in letters nobody can read; leaf left and right to see how it grew. */
export function Grimoire({ series, volume, date, opens, parts, writing }: Props) {
  const [at, setAt] = useState<number | null>(null); // null: stay where the story ends
  const [turn, setTurn] = useState<{ low: number; dir: 'next' | 'prev' } | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    if (!turn) return;
    const t = setTimeout(() => setTurn(null), TURN_MS);
    return () => clearTimeout(t);
  }, [turn]);

  const turns = parts.flatMap((p, i) => turnPages(countWords(p.text), i + 1, i === parts.length - 1));
  if (writing?.tail) {
    // The page before mine lights up with the only words I may see.
    turns.pop();
    turns.push(
      <div class="grim-turn">
        <p class="grim-head">第 {parts.length} 棒</p>
        <svg class="grim-runes is-faded" viewBox="0 0 95 58" aria-hidden="true" focusable="false"><path class="grim-ink" d={runeLines(36, 0, parts.length, false)} /></svg>
        <blockquote class="grim-tail"><p>{writing.tail}</p></blockquote>
      </div>,
    );
  }
  const pages: ComponentChildren[] = [
    <div class="grim-plate">
      <svg viewBox="0 0 80 80" aria-hidden="true" focusable="false"><circle cx="40" cy="40" r="37" /><circle cx="40" cy="40" r="31" stroke-dasharray="1 4" /><path d="M40 13 47 33 67 40 47 47 40 67 33 47 13 40 33 33Z" /><circle cx="40" cy="40" r="7" /><path d="M40 0v6M40 74v6M0 40h6M74 40h6" /></svg>
      <strong>{series}</strong>
      <span>{volume}，{date}</span>
    </div>,
  ];
  // The page to write on is always the right-hand one, next to what came before.
  if (turns.length % 2) pages.push(<div class="grim-rule"><p>一次一個人寫</p><p>只看得到<br />前一棒的結尾</p><p>想寫幾次都可以</p><p>{opens}解開</p></div>);
  pages.push(...turns);
  const mine = writing?.text.trim();
  pages.push(
    <div class="grim-next">
      <p class="grim-head">第 {parts.length + 1} 棒</p>
      {mine ? <p class="grim-live" aria-hidden="true">{mine.length > 48 ? `…${mine.slice(-46)}` : mine}</p> : (
        <>
          <svg class="grim-quill" viewBox="0 0 60 70" aria-hidden="true" focusable="false"><path d="M12 62Q20 24 52 6 50 34 26 46Q18 50 12 62Z" /><path d="M12 62Q24 34 46 13M27 41l2-15M34 32l2-13M31 42l12-5" /></svg>
          <p>{writing ? '寫下去，字會出現在這裡' : parts.length ? '這一頁等你寫' : '第一句由你開始'}</p>
        </>
      )}
    </div>,
  );

  const last = pages.length / 2 - 1;
  const spread = Math.min(at ?? last, last);
  const go = (to: number) => {
    if (turn || to < 0 || to > last) return;
    setTurn({ low: Math.min(spread, to), dir: to > spread ? 'next' : 'prev' });
    setAt(to === last ? null : to);
  };
  // While a leaf is in the air it covers one side of each spread.
  const left = pages[(turn ? turn.low : spread) * 2];
  const right = pages[(turn ? turn.low + 1 : spread) * 2 + 1];

  return (
    <div class="grim-wrap">
      <div
        class="grim"
        role="group"
        aria-label="還沒解開的日記"
        onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
        onTouchEnd={(e) => {
          const s = touch.current;
          touch.current = null;
          if (!s) return;
          const dx = e.changedTouches[0].clientX - s.x;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - s.y) * 1.5) go(spread + (dx < 0 ? 1 : -1));
        }}
      >
        <i class="grim-corner" /><i class="grim-corner" /><i class="grim-corner" /><i class="grim-corner" />
        <i class="grim-ribbon" />
        <div class="grim-page is-left" onClick={() => go(spread - 1)}>{left}</div>
        <div class="grim-page is-right" onClick={() => go(spread + 1)}>{right}</div>
        {turn && (
          <div class={`grim-leaf is-${turn.dir}`} aria-hidden="true">
            <div class="grim-page is-right">{pages[turn.low * 2 + 1]}</div>
            <div class="grim-page is-left">{pages[(turn.low + 1) * 2]}</div>
          </div>
        )}
        <i class="grim-spark" /><i class="grim-spark" /><i class="grim-spark" />
      </div>
      {last > 0 && (
        <nav class="book-nav" aria-label="翻頁">
          <button type="button" onClick={() => go(spread - 1)} disabled={spread === 0} aria-label="上一頁"><Icon name="chevron" size={22} /></button>
          <span aria-live="polite">{spread + 1} / {last + 1}</span>
          <button type="button" onClick={() => go(spread + 1)} disabled={spread === last} aria-label="下一頁"><Icon name="chevron" size={22} /></button>
        </nav>
      )}
    </div>
  );
}
