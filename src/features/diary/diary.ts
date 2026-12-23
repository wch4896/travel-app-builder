import { isAtOrAfter, zonedDate } from '../../lib/nzTime';
import type { Day, Trip } from '../../trips/types';

export const DEFAULT_CLOSE = '21:00';
export const PEN_MINUTES = 5;
export const MIN_CHARS = 10;
export const MAX_CHARS = 200;

export type DiaryPhase = 'upcoming' | 'open' | 'sealed';

/** A day's diary is written on that day (trip time zone) until it is sealed in the evening, then read together. */
export function diaryState(trip: Trip, day: Day, now: Date): { phase: DiaryPhase; closeTime: string } {
  const closeTime = day.diaryCloseTime ?? DEFAULT_CLOSE;
  const today = zonedDate(now, trip.timeZone);
  if (today < day.date) return { phase: 'upcoming', closeTime };
  if (today > day.date || isAtOrAfter(now, trip.timeZone, day.date, closeTime)) return { phase: 'sealed', closeTime };
  return { phase: 'open', closeTime };
}

export const TAIL_CHARS = 10;

/** All a writer gets to see of the story: its last ten characters. */
export function lastWords(text: string): string {
  const chars = [...text.trim().replace(/\s+/g, ' ')];
  return chars.length > TAIL_CHARS ? `…${chars.slice(-TAIL_CHARS).join('')}` : chars.join('');
}

/** Closes a part that was left without an ending, so parts read as separate sentences in the book. */
export function finishSentence(text: string): string {
  const t = text.trim().replace(/[，、；,;]+$/, '');
  if (!/[\p{L}\p{N}]$/u.test(t)) return t;
  return t + (/\p{Script=Han}/u.test(t) ? '。' : '.');
}

/** How much has been written, which may be told while the words themselves stay hidden. */
export const progress = (parts: { text: string; authorUid: string }[]) => ({
  people: new Set(parts.map((p) => p.authorUid)).size,
  chars: parts.reduce((n, p) => n + [...p.text.replace(/\s/g, '')].length, 0),
});

export type Pen = { uid: string; expiresAt: Date } | null;

export function penState(pen: Pen, uid: string, now: Date): 'free' | 'mine' | 'taken' {
  if (!pen || pen.expiresAt.getTime() <= now.getTime()) return 'free';
  return pen.uid === uid ? 'mine' : 'taken';
}

/** Why a part cannot be added yet, or null when it can. */
export function segmentProblem(text: string): string | null {
  const n = [...text.trim()].length;
  if (n < MIN_CHARS) return `至少 ${MIN_CHARS} 個字（還差 ${MIN_CHARS - n} 個）`;
  if (n > MAX_CHARS) return `最多 ${MAX_CHARS} 個字`;
  return null;
}
