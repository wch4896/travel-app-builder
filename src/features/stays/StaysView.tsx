import { Icon } from '../../components/Icon';
import { Photo } from '../../components/Photo';
import { md, weekday } from '../../lib/dates';
import { tripPhase } from '../../lib/nzTime';
import { useNow } from '../../lib/useNow';
import type { Trip } from '../../trips/types';
import type { PrivateDetails } from '../info/usePrivateDetails';
import { ItineraryHeader } from '../itinerary/ItineraryHeader';
import { StayCard } from './StayCard';

/** Every night of the trip in order; the one for tonight is already open. */
export function StaysView({ trip, stays }: { trip: Trip; stays?: PrivateDetails['stays'] }) {
  const phase = tripPhase(trip, useNow());
  const tonight = phase.phase === 'during' ? trip.days.find((d) => d.id === phase.dayId)?.stayId : undefined;
  const list = [...new Set(trip.days.map((d) => d.stayId).filter((id): id is string => !!id))].map((id) => trip.stays[id]);
  const nights = list.reduce((n, s) => n + s.dayIds.length, 0);
  const pending = list.filter((s) => s.status === 'pending');
  return (
    <div class="explore">
      <ItineraryHeader view="stay" />
      <p class="stays-sum">
        {nights} 晚住 {list.length} 個地方{pending.length ? `，${pending.map((s) => s.city).join('、')}還在等房東確認` : '，全部訂好了'}
      </p>
      <ol class="stay-list">
        {list.map((s) => {
          const place = trip.places[s.placeId];
          const first = trip.days.find((d) => d.id === s.dayIds[0])!;
          return (
            <li key={s.id}>
              <details class={`stay-item${s.id === tonight ? ' is-tonight' : ''}`} open={s.id === tonight}>
                <summary>
                  {place && <Photo place={place} class="stay-thumb" />}
                  <span class="stay-line">
                    <span class="stay-when">{s.id === tonight ? '今晚' : `${md(first.date)} ${weekday(first.date)}`}，{s.dayIds.length} 晚</span>
                    <span class="stay-city">{s.city}</span>
                    <span class={`stay-state${s.status === 'pending' ? ' is-pending' : ''}`}>
                      {s.status === 'pending' ? '等房東確認' : `${s.checkIn} 後入住`}
                    </span>
                  </span>
                  <Icon name="chevron" size={18} />
                </summary>
                <StayCard trip={trip} stay={s} address={stays?.[s.id]?.address} bare />
              </details>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
