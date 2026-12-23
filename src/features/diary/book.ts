import type { DayId, Trip } from '../../trips/types';

export const seriesName = (trip: Trip) => trip.diarySeries ?? '接龍日記';
export const volumeName = (n: number) => `第 ${n} 集`;

// What fits on the narrowest phone we support (360 px wide); wider screens have room to spare.
const LINE_CHARS = 14;
const PAGE_LINES = 11;
/** The first page also carries the title. */
const FIRST_PAGE_LINES = 8;

const lines = (chars: number) => Math.ceil((chars + 2) / LINE_CHARS); // +2 for the indent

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
    let rest = [...text];
    let continued = false;
    while (rest.length) {
      const need = lines(rest.length);
      if (need > left && left < 3) newPage();
      const take = need <= left ? rest.length : left * LINE_CHARS - 2;
      pages[pages.length - 1].push({ id, text: rest.slice(0, take).join(''), continued });
      left -= lines(take);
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
