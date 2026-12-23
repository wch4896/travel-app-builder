import { isAtOrAfter, zonedDate } from '../../lib/nzTime';
import type { Day, Trip } from '../../trips/types';

export const DEFAULT_CLOSE = '21:00';
export const PEN_MINUTES = 5;
export const MIN_WORDS = 2;
export const MAX_WORDS = 200;
/** What the server takes; room for 200 English words. */
export const MAX_CHARS = 1000;

// One 字: a Chinese or Japanese character, a whole English word or number, or an emoji.
const CJK = String.raw`\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Bopomofo}`;
const WORD = new RegExp(`[${CJK}]|(?![${CJK}])[\\p{L}\\p{N}](?:(?![${CJK}])[\\p{L}\\p{N}\\p{M}'’])*|\\p{Extended_Pictographic}`, 'gu');

export const countWords = (text: string) => text.match(WORD)?.length ?? 0;

export type DiaryPhase = 'upcoming' | 'open' | 'sealed';

/** A day's diary is written on that day (trip time zone) until it is sealed in the evening, then read together. */
export function diaryState(trip: Trip, day: Day, now: Date): { phase: DiaryPhase; closeTime: string } {
  const closeTime = day.diaryCloseTime ?? DEFAULT_CLOSE;
  const today = zonedDate(now, trip.timeZone);
  if (today < day.date) return { phase: 'upcoming', closeTime };
  if (today > day.date || isAtOrAfter(now, trip.timeZone, day.date, closeTime)) return { phase: 'sealed', closeTime };
  return { phase: 'open', closeTime };
}

export const TAIL_WORDS = 10;

/** All a writer gets to see of the story: its last ten 字, never half an English word. */
export function lastWords(text: string): string {
  const t = text.trim().replace(/\s+/g, ' ');
  const words = [...t.matchAll(WORD)];
  return words.length > TAIL_WORDS ? `…${t.slice(words[words.length - TAIL_WORDS].index)}` : t;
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
  turns: parts.length,
  words: parts.reduce((n, p) => n + countWords(p.text), 0),
});

export type Pen = { uid: string; expiresAt: Date } | null;

export function penState(pen: Pen, uid: string, now: Date): 'free' | 'mine' | 'taken' {
  if (!pen || pen.expiresAt.getTime() <= now.getTime()) return 'free';
  return pen.uid === uid ? 'mine' : 'taken';
}

/** Why a part cannot be added yet, or null when it can. */
export function segmentProblem(text: string): string | null {
  const n = countWords(text);
  if (text.trim().length > MAX_CHARS) return '太長了，刪掉一些';
  if (n < MIN_WORDS) return `至少 ${MIN_WORDS} 個字`;
  if (n > MAX_WORDS) return `最多 ${MAX_WORDS} 個字，多了 ${n - MAX_WORDS} 個`;
  return null;
}
