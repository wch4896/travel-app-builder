import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { Icon } from '../../components/Icon';
import { Critter } from '../../components/Animals';
import type { CoverArt } from '../../trips/types';
import { paginate } from './book';
import { BookCover } from './BookCover';
import { RUNE_VIEW, ROOM, runeLines } from './runes';

type Part = { id: string; text: string };
type Props = {
  art?: CoverArt;
  series: string;
  volume: string;
  title: string;
  date: string;
  parts: Part[];
  onOpen?(): void;
  /** What to do next, on the last page. */
  after?: ComponentChildren;
};

const TURN_MS = 680; // as long as the leaf animation in views.css

/** One volume: the closed book waits to be tapped, its cover swings open, then pages turn. */
export function BookReader({ art, series, volume, title, date, parts, onOpen, after }: Props) {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState<{ from: number; dir: 'next' | 'prev' } | null>(null);
  const pages = paginate(parts);
  const last = pages.length; // the page after the story closes the book
  const touch = useRef<{ x: number; y: number } | null>(null);
  const turned = useRef(false); // the runes turn into words once, when the book is opened
  const paper = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!turn) return;
    const t = setTimeout(() => setTurn(null), TURN_MS);
    return () => clearTimeout(t);
  }, [turn]);

  function go(to: number) {
    if (!open || turn || to < 0 || to > last) return;
    turned.current = true;
    setTurn({ from: page, dir: to > page ? 'next' : 'prev' });
    setPage(to);
  }

  function openBook() {
    setOpen(true);
    onOpen?.();
    paper.current?.focus({ preventScroll: true });
  }

  const content = (n: number) =>
    n < last ? (
      <>
        {n === 0 && (
          <header class="leaf-head">
            <span>{volume}，{date}</span>
            <strong>{title}</strong>
          </header>
        )}
        {pages[n].map((s) => <p key={s.id} class={s.continued ? 'is-continued' : undefined}>{s.text}</p>)}
      </>
    ) : (
      <div class="leaf-end">
        <svg viewBox="0 0 90 70" width="140" aria-hidden="true"><circle cx="45" cy="35" r="35" fill="#bfe3d6" /><Critter animal="giraffe" x={40} y={66} s={0.55} hat="#ff8a00" /></svg>
        {parts.length ? <><strong>{volume}，完</strong><span>{parts.length} 棒，大家輪流接成的。</span></> : <strong>這一天沒有人寫日記。</strong>}
      </div>
    );

  return (
    <div class={`book${open ? ' is-open' : ''}`}>
      <div class="book-stage">
        <div
          class="book-body"
          onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
          onTouchEnd={(e) => {
            const s = touch.current;
            touch.current = null;
            if (!s) return;
            const dx = e.changedTouches[0].clientX - s.x;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - s.y) * 1.5) go(page + (dx < 0 ? 1 : -1));
          }}
        >
          <div class="book-edge" aria-hidden="true" />
          <div class="book-paper" ref={paper} tabIndex={-1}>
            {open && page === 0 && !turn && !turned.current && last > 0 && (
              <svg class="book-runes" viewBox={RUNE_VIEW} aria-hidden="true" focusable="false"><path d={runeLines(ROOM, 0, 1, false)} /></svg>
            )}
            {open && <article class={`leaf${turned.current ? '' : ' is-revealing'}`} aria-label={`${volume} ${title}`}>{content(turn?.dir === 'prev' ? turn.from : page)}</article>}
          </div>
          {turn && (
            <div class={`book-leaf is-${turn.dir}`} aria-hidden="true">
              <div class="leaf">{content(turn.dir === 'next' ? turn.from : page)}</div>
            </div>
          )}
          <button type="button" class="book-front" onClick={openBook} disabled={open} aria-hidden={open} aria-label={`翻開${volume}：${title}`}>
            <BookCover art={art} series={series} volume={volume} title={title} />
          </button>
        </div>
      </div>
      {open ? (
        <nav class="book-nav" aria-label="翻頁">
          <button type="button" onClick={() => go(page - 1)} disabled={page === 0} aria-label="上一頁"><Icon name="chevron" size={22} /></button>
          <span aria-live="polite">{page < last ? `${page + 1} / ${last}` : '完'}</span>
          <button type="button" onClick={() => go(page + 1)} disabled={page === last} aria-label="下一頁"><Icon name="chevron" size={22} /></button>
        </nav>
      ) : (
        <p class="book-hint">點封面翻開</p>
      )}
      {open && page === last && after && <div class="book-after">{after}</div>}
    </div>
  );
}
