import { useEffect, useRef, useState } from 'preact/hooks';
import { Icon } from '../../components/Icon';
import { Sheet } from '../../components/Sheet';
import { md, weekday } from '../../lib/dates';
import { tripPhase } from '../../lib/nzTime';
import { useNow } from '../../lib/useNow';
import { toHash } from '../../router';
import type { ActivityId, DayId, Trip } from '../../trips/types';
import type { ActivityStatusDoc } from '../activity/resolveActivity';
import { RouteMap } from '../route/RouteMap';
import type { PrivateDetails } from '../info/usePrivateDetails';
import { DayView } from './DayView';
import { ItineraryHeader } from './ItineraryHeader';

type Props = { trip: Trip; dayId?: DayId; statuses: Record<ActivityId, ActivityStatusDoc>; stays?: PrivateDetails['stays'] };

/** Every day's stops in order, without consecutive repeats. */
function tripStops(trip: Trip) {
  const ids = trip.days.flatMap((d) => d.routeStops).filter((id, i, a) => id !== a[i - 1]);
  return ids.map((id) => trip.places[id]).filter(Boolean);
}

export function ItineraryView({ trip, dayId, statuses, stays }: Props) {
  const now = useNow();
  const phase = tripPhase(trip, now);
  const todayId = phase.phase === 'during' ? phase.dayId : undefined;
  const selected = trip.days.find((d) => d.id === dayId) ?? trip.days.find((d) => d.id === todayId) ?? trip.days[0];
  const strip = useRef<HTMLDivElement>(null);
  const [mapOpen, setMapOpen] = useState(false);

  useEffect(() => {
    strip.current?.querySelector('[aria-selected="true"]')?.scrollIntoView?.({ inline: 'center', block: 'nearest' });
  }, [selected.id]);

  return (
    <div class="itinerary">
      <ItineraryHeader view="days" />
      <div class="day-strip" ref={strip} role="tablist" aria-label="日期">
        {trip.days.map((d, i) => {
          return (
            <a
              key={d.id}
              role="tab"
              href={toHash({ tab: 'itinerary', dayId: d.id })}
              aria-selected={d.id === selected.id}
              aria-current={d.id === todayId ? 'date' : undefined}
            >
              <span class="day-strip-n">D{i + 1}</span>
              <span>{d.id === todayId ? '今天' : `${md(d.date)} ${weekday(d.date)}`}</span>
            </a>
          );
        })}
      </div>
      <DayView
        trip={trip}
        day={selected}
        statuses={statuses}
        address={selected.stayId ? stays?.[selected.stayId]?.address : undefined}
        onShowMap={() => setMapOpen(true)}
      />
      <Sheet open={mapOpen} title="全程路線" onClose={() => setMapOpen(false)}>
        <RouteMap stops={tripStops(trip)} caption={`${trip.days.length} 天的完整路線`} />
        <button type="button" class="btn btn-secondary sheet-close" onClick={() => setMapOpen(false)}><Icon name="close" size={18} /> 關閉地圖</button>
      </Sheet>
    </div>
  );
}
