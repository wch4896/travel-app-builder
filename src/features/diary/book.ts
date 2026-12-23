import type { DayId, Trip } from '../../trips/types';

export const seriesName = (trip: Trip) => trip.diarySeries ?? '接龍日記';
export const volumeName = (n: number) => `第 ${n} 集`;

// What fits on the narrowest phone we support (360 px wide); wider screens have room to spare.
const LINE_CHARS = 14;
const PAGE_LINES = 11;
/** The first page also carries the title. */
const FIRST_PAGE_LINES = 8;

/** The pieces a line may break between: Chinese characters, or English words with what sticks to them. */
const PIECES = /[!-~\u00c0-\u024f\u2019]+|\s+|[^!-~\u00c0-\u024f\u2019\s]/gu;
/** Width in Chinese characters; Latin letters are a little over half as wide. */
const width = (piece: string) => (/^\s/.test(piece) ? 0.35 : /^[!-~\u00c0-\u024f\u2019]/.test(piece) ? piece.length * 0.62 : 1);

/** How many pieces fit on so many lines, and how many lines they take. */
function fill(pieces: string[], room: number): { take: number; used: number } {
  let used = 1;
  let col = 2; // the indent
  for (let i = 0; i < pieces.length; i++) {
    const w = width(pieces[i]);
    if (col + w > LINE_CHARS && !/^\s/.test(pieces[i])) {
      const more = Math.max(1, Math.ceil(w / LINE_CHARS));
      if (used + more > room) return { take: i, used };
      used += more;
      col = w % LINE_CHARS;
    } else col += w;
  }
  return { take: pieces.length, used };
}

export type PagePart = { id: string; text: string; /** Carries on from the page before. */ continued?: boolean };

/** Splits the story into pages that never scroll. Like a novel, a part runs on to the next page when it has to. */
export function paginate(parts: { id: string; text: string }[]): PagePart[][] {
  const pages: PagePart[][] = [];
  let left = 0;
  const newPage = () => {
    left = pages.length ? PAGE_LINES : FIRST_PAGE_LINES;
    pages.push([]);
  };
  for (const { id, text } of parts) {
    let rest: string[] = text.match(PIECES) ?? [];
    let continued = false;
    while (rest.length) {
      if (left < 3 && fill(rest, Infinity).used > left) newPage();
      // A single piece longer than the page still has to go somewhere.
      const { take, used } = left > 0 ? fill(rest, left) : { take: 0, used: 0 };
      if (!take) {
        if (left === PAGE_LINES) rest = [[...rest[0]].slice(0, 120).join(''), [...rest[0]].slice(120).join(''), ...rest.slice(1)].filter(Boolean);
        else newPage();
        continue;
      }
      pages[pages.length - 1].push({ id, text: rest.slice(0, take).join(''), continued });
      left -= used;
      rest = rest.slice(take);
      continued = true;
    }
  }
  return pages;
}

const key = (tripId: string) => `tripmate.diaryRead.${tripId}`;

/** Which volumes this device has already opened. */
export function readVolumes(tripId: string): DayId[] {
  try {
    const v = JSON.parse(localStorage.getItem(key(tripId)) ?? '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export function markVolumeRead(tripId: string, dayId: DayId) {
  const read = readVolumes(tripId);
  if (read.includes(dayId)) return;
  try {
    localStorage.setItem(key(tripId), JSON.stringify([...read, dayId]));
  } catch {
    // Private mode or a full disk: the volume just keeps its "new" mark.
  }
}
