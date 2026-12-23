import type { Day, Member, Place, RegionId, Trip } from './types';

export const REGION_LABEL: Record<RegionId, string> = {
  chc: '基督城',
  westcoast: '西海岸',
  glacier: '冰川區',
  wanaka: '瓦納卡',
  teanau: '蒂阿瑙',
  queenstown: '皇后鎮',
  mtcook: '庫克山',
  tekapo: '特卡波',
};

export const mapsUrl = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

/** The planned member a typed name refers to, if any (case and spaces ignored). */
export function memberByName(trip: Trip, name: string): Member | undefined {
  const n = name.trim().toLowerCase();
  return trip.members.find((m) => m.name.toLowerCase() === n || m.id === n);
}

export type PlaceVisit = { dayId: string; dayN: number; date: string; label: string; when: string; backup: boolean; /** Recommended for a meal that day. */ food?: true };

/** Whether a restaurant's usual closing day falls on this date. */
export const closedOnDate = (p: Place, iso: string) => !!p.menu?.closedOn?.includes(new Date(`${iso}T12:00:00Z`).getUTCDay());

/** Where to eat on a day, places that are shut that day last. */
export const dayFood = (trip: Trip, day: Day): Place[] =>
  day.food.map((id) => trip.places[id]).filter(Boolean).sort((a, b) => Number(closedOnDate(a, day.date)) - Number(closedOnDate(b, day.date)));

/** The days a place appears on: as a planned stop (with its time), a rainy-day backup, or a place to eat. */
export function placeVisits(trip: Trip, placeId: string): PlaceVisit[] {
  const out: PlaceVisit[] = [];
  trip.days.forEach((d, i) => {
    const item = d.items.find((it) => it.placeId === placeId);
    if (item) out.push({ dayId: d.id, dayN: i + 1, date: d.date, label: item.label, when: item.time ?? item.period ?? '', backup: false });
    else if (d.backups.includes(placeId)) out.push({ dayId: d.id, dayN: i + 1, date: d.date, label: '', when: '', backup: true });
    else if (d.food.includes(placeId)) out.push({ dayId: d.id, dayN: i + 1, date: d.date, label: '', when: '', backup: false, food: true });
  });
  return out;
}

/** Every day's stops in order, without consecutive repeats. */
export function tripStops(trip: Pick<Trip, 'days' | 'places'>): Place[] {
  const ids = trip.days.flatMap((d) => d.routeStops).filter((id, i, a) => id !== a[i - 1]);
  return ids.map((id) => trip.places[id]).filter(Boolean);
}

/** The start and the towns slept in, for a map of the whole trip. */
export const townStops = (trip: Trip): string[] => [trip.days[0].routeStops[0], ...Object.values(trip.stays).map((s) => s.placeId)];
