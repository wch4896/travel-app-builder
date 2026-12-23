import { Icon } from '../../components/Icon';
import type { FlightLeg } from '../../trips/types';
import { when } from './flights';

function End({ place, at, side }: { place: string; at: string; side: 'from' | 'to' }) {
  const [code, ...name] = place.split(' ');
  const { date, time } = when(at);
  return (
    <div class={`flight-end is-${side}`}>
      <span class="flight-code">{code}</span>
      <span class="flight-time">{time}</span>
      <span class="flight-place">{date} {name.join(' ')}</span>
    </div>
  );
}

/** Boarding-pass style card for one direction, one strip per leg. */
export function FlightCard({ title, legs, warning }: { title: string; legs: FlightLeg[]; warning?: string | null }) {
  return (
    <article class="flight">
      <h3 class="flight-title">{title}</h3>
      {legs.map((l) => (
        <div class="flight-leg" key={l.flightNo}>
          <End place={l.from} at={l.depart} side="from" />
          <div class="flight-mid">
            <Icon name="plane" size={18} />
            <span>{l.flightNo}</span>
          </div>
          <End place={l.to} at={l.arrive} side="to" />
          {l.note && <p class="flight-note">{l.note}</p>}
        </div>
      ))}
      {warning && <p class="flight-warning"><Icon name="clock" size={16} /> {warning}</p>}
    </article>
  );
}
