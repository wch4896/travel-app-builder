import { isAtOrAfter } from '../../lib/nzTime';
import type { Day, FlightGroup, FlightLeg, Trip } from '../../trips/types';

/** Splits "3/26 00:30" into its date and time. */
export const when = (s: string) => {
  const [date, time = ''] = s.split(' ');
  return { date, time };
};

/** For a flight just after midnight: the evening before is when you go to the airport. */
export function lateNightWarning(leg: FlightLeg, year: string): string | null {
  const { date, time } = when(leg.depart);
  if (!time || Number(time.slice(0, 2)) >= 5) return null;
  const [m, d] = date.split('/').map(Number);
  const eve = new Date(Date.UTC(Number(year), m - 1, d - 1));
  return `${time} 起飛，${eve.getUTCMonth() + 1}/${eve.getUTCDate()} 晚上就要到機場`;
}

/**
 * The flight that matters on a trip day: the way out until it lands (day one starts in New Zealand
 * while everyone is still in Singapore), the way home on the day it leaves.
 */
export function flightOn(trip: Trip, day: Day, now: Date): { way: 'outbound' | 'inbound'; group: FlightGroup } | null {
  const group = trip.flights[0];
  if (!group) return null;
  const today = `${Number(day.date.slice(5, 7))}/${Number(day.date.slice(8, 10))}`;
  const landing = when(group.outbound[group.outbound.length - 1]?.arrive ?? '');
  if (landing.date === today && !isAtOrAfter(now, trip.timeZone, day.date, landing.time)) return { way: 'outbound', group };
  if (when(group.inbound[0]?.depart ?? '').date === today) return { way: 'inbound', group };
  return null;
}
