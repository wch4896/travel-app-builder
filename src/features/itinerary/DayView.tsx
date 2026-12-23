import { Icon } from '../../components/Icon';
import { md, weekday } from '../../lib/dates';
import { tripStops } from '../../trips/labels';
import type { ActivityId, Day, Trip } from '../../trips/types';
import type { ActivityStatusDoc } from '../activity/resolveActivity';
import { RouteDiagram } from '../route/RouteDiagram';
import { StayCard } from '../stays/StayCard';
import { type ResolvedItem, resolveDay } from '../today/selectToday';
import { DayItemList } from './DayItemList';
import { Carousel, PlaceTile } from './PlaceCard';

type Props = { trip: Trip; day: Day; statuses: Record<ActivityId, ActivityStatusDoc>; address?: string; onShowMap?(): void };

/** Not a spare slot, nor one that was moved or called off. */
const happening = (i: ResolvedItem) => !i.slotState || !['standby', 'superseded', 'unneeded', 'cancelled'].includes(i.slotState);

export function DayView({ trip, day, statuses, address, onShowMap }: Props) {
  const items = resolveDay(trip, day, statuses);
  const stay = day.stayId ? trip.stays[day.stayId] : undefined;
  const alternatives = [...new Set(items.filter(happening).map((i) => {
    const activity = trip.activities[i.activityId ?? ''];
    return activity?.slots.find((s) => s.id === i.slotId)?.alternative ?? activity?.alternative;
  }).filter(Boolean))];
  const backups = day.backups.map((id) => trip.places[id]).filter(Boolean);
  const food = day.food.map((id) => trip.places[id]).filter(Boolean);
  return (
    <article class="day-view">
      <header class="day-head">
        <p class="kicker">D{trip.days.indexOf(day) + 1}，{md(day.date)} 星期{weekday(day.date)}</p>
        <h2 class="day-title">{day.title}</h2>
        <p class="day-meta">
          {(day.driveHours || day.driveKm) && (
            <span class="meta-item"><Icon name="car" size={16} /> 開車 {day.driveHours ? `${day.driveHours} 小時` : ''}{day.driveKm ? ` · ${day.driveKm} km` : ''}</span>
          )}
          {day.weatherUrl && (
            <a class="meta-item meta-link" href={day.weatherUrl} target="_blank" rel="noopener noreferrer"><Icon name="cloud" size={16} /> 天氣預報</a>
          )}
        </p>
        {day.note && <p class="day-note">{day.note}</p>}
      </header>

      <RouteDiagram
        stops={day.routeStops.map((id) => trip.places[id]).filter(Boolean)}
        basemap={trip.basemap}
        trip={tripStops(trip)}
        caption={onShowMap && <button type="button" class="text-link" onClick={onShowMap}>看全程地圖</button>}
      />

      <section class="section">
        <h3 class="section-title">行程</h3>
        <DayItemList trip={trip} items={items} />
        {alternatives.map((a) => (
          <p key={a} class="callout">{a}</p>
        ))}
      </section>

      {backups.length > 0 && (
        <section class="section">
          <h3 class="section-title">下雨或停飛時</h3>
          <p class="section-sub">附近的替代去處</p>
          <Carousel label="備案">{backups.map((p) => <PlaceTile key={p.id} place={p} />)}</Carousel>
        </section>
      )}

      {food.length > 0 && (
        <section class="section">
          <h3 class="section-title">今天吃什麼</h3>
          <Carousel label="美食">{food.map((p) => <PlaceTile key={p.id} place={p} />)}</Carousel>
        </section>
      )}

      <section class="section">
        <h3 class="section-title">今晚住宿</h3>
        {stay ? <StayCard trip={trip} stay={stay} address={address} /> : <p class="callout">今晚在飛機上，回家囉</p>}
      </section>
    </article>
  );
}
