import type { Member, Place, RegionId, Trip } from './types';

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

export type PlaceVisit = { dayId: string; dayN: number; date: string; label: string; when: string; backup: boolean };

/** The days a place appears on: as a planned stop (with its time) or as a rainy-day backup. */
export function placeVisits(trip: Trip, placeId: string): PlaceVisit[] {
  const out: PlaceVisit[] = [];
  trip.days.forEach((d, i) => {
    const item = d.items.find((it) => it.placeId === placeId);
    if (item) out.push({ dayId: d.id, dayN: i + 1, date: d.date, label: item.label, when: item.time ?? item.period ?? '', backup: false });
    else if (d.backups.includes(placeId)) out.push({ dayId: d.id, dayN: i + 1, date: d.date, label: '', when: '', backup: true });
  });
  return out;
}

/** Every day's stops in order, without consecutive repeats. */
export function tripStops(trip: Trip): Place[] {
  const ids = trip.days.flatMap((d) => d.routeStops).filter((id, i, a) => id !== a[i - 1]);
  return ids.map((id) => trip.places[id]).filter(Boolean);
}

/** The start and the towns slept in, for a map of the whole trip. */
export const townStops = (trip: Trip): string[] => [trip.days[0].routeStops[0], ...Object.values(trip.stays).map((s) => s.placeId)];
