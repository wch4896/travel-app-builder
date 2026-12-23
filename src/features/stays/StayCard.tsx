import { Icon } from '../../components/Icon';
import { Photo } from '../../components/Photo';
import { mapsUrl } from '../../trips/labels';
import { md } from '../../lib/dates';
import type { Stay, Trip } from '../../trips/types';

/** A night's lodging: photo of the town, booking state, check-in times, and directions. */
export function StayCard({ trip, stay, address, bare }: { trip: Trip; stay: Stay; address?: string; /** Without the photo, when the list row above already shows it. */ bare?: boolean }) {
  const place = trip.places[stay.placeId];
  const idx = stay.dayIds.map((id) => trip.days.findIndex((d) => d.id === id));
  const first = trip.days[idx[0]];
  const days = idx.length > 1 ? `D${idx[0] + 1}–D${idx[idx.length - 1] + 1}` : `D${idx[0] + 1}`;
  const where = address ?? stay.address;
  return (
    <article class={`stay${bare ? ' stay-bare' : ''}`}>
      {place && !bare && <Photo place={place} class="stay-photo" />}
      <div class="stay-body">
        <p class={`stay-status${stay.status === 'pending' ? ' is-pending' : ''}`}>
          {stay.status === 'booked' ? <><Icon name="check" size={14} /> 已訂好 · {stay.platform}</> : `等房東確認 · ${stay.platform}`}
        </p>
        <h3 class="stay-title">{stay.title ?? stay.city}</h3>
        {stay.summary && <p class="stay-desc">{stay.summary}</p>}
        <dl class="facts">
          <div><dt>入住</dt><dd>{first ? md(first.date) : ''} {stay.checkIn} 後</dd></div>
          <div><dt>退房</dt><dd>{stay.checkOut} 前</dd></div>
        </dl>
        <p class="stay-where"><Icon name="bed" size={15} /> 住 {idx.length} 晚（{days}）{stay.bedrooms ? `，${stay.bedrooms} 房` : ''}</p>
        {where && <p class="stay-where"><Icon name="pin" size={15} /> {where}</p>}
        {stay.note && <p class="stay-note">{stay.note}</p>}
        <a class="btn btn-secondary" href={mapsUrl(address ?? place?.mapsQuery ?? stay.city)} target="_blank" rel="noopener noreferrer" aria-label={`導航到 ${stay.city} 住宿`}>
          <Icon name="pin" size={16} /> 導航到住宿
        </a>
      </div>
    </article>
  );
}
