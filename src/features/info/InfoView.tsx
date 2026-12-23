import { useState } from 'preact/hooks';
import { Tag } from '../../components/Tag';
import { Icon } from '../../components/Icon';
import { TripSwitcher } from '../../components/TripSwitcher';
import { md } from '../../lib/dates';
import type { Session, SessionStore } from '../../lib/session';
import { mapsUrl } from '../../trips/labels';
import type { Trip } from '../../trips/types';
import { StayCard } from '../stays/StayCard';
import { FlightCard } from './FlightCard';
import { lateNightWarning } from './flights';
import type { PrivateState } from './usePrivateDetails';

type Props = { trip: Trip; session: Session; priv: PrivateState; store: SessionStore; onSwitch(tripId: string): void; onAdd(): void };

function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      class="copy-btn"
      aria-label={`複製${label}`}
      onClick={() => {
        void navigator.clipboard?.writeText(text).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        });
      }}
    >
      {done ? '已複製 ✓' : '複製'}
    </button>
  );
}

function Secret({ value, label }: { value?: string; label: string }) {
  if (!value) return null;
  return (
    <p class="secret">
      {label}：<code>{value}</code> <CopyButton text={value} label={label} />
    </p>
  );
}

/** Everything to look up: help first, then flights, car, stays, bookings and driving rules. */
export function InfoView({ trip, session, priv, store, onSwitch, onAdd }: Props) {
  const data = priv.status === 'ready' ? priv.data : {};
  const [sos, ...others] = trip.emergency;
  const rental = trip.places[trip.car.placeId];

  return (
    <div class="info">
      <h1 class="page-title">資訊</h1>
      {priv.status === 'error' && (
        <p class="info-banner" role="status">
          <strong>訂位資料讀取失敗</strong>
          <span>連上網路後再打開一次，其他資訊照常。</span>
        </p>
      )}

      <section class="sos">
        <h2 class="visually-hidden">緊急電話</h2>
        <a class="sos-call" href={`tel:${sos.phone}`}>
          <span class="sos-icon"><Icon name="phone" size={22} /></span>
          <span class="sos-text"><strong>緊急撥 {sos.phone}</strong><span>{sos.label}，{sos.note}</span></span>
        </a>
        <details class="fold">
          <summary>其他求助電話 <Icon name="chevron" size={16} /></summary>
          <ul class="emergency">
            {others.map((e) => (
              <li key={e.phone}>
                <span>{e.label}<small>{e.note}</small></span>
                <a href={`tel:${e.phone}`} class="tel" aria-label={`撥打 ${e.label} ${e.phone}`}><Icon name="phone" size={18} /></a>
              </li>
            ))}
          </ul>
        </details>
      </section>

      <section class="section">
        <h2 class="section-title">航班</h2>
        {trip.flights.map((g) => (
          <div key={g.id} class="flight-group">
            <div class="panel flight-extra">
              <Secret value={data.flightPnr?.[g.id]} label="訂位代號" />
              <p>行李：{g.baggage}</p>
            </div>
            <FlightCard title="去程" legs={g.outbound} warning={lateNightWarning(g.outbound[0], trip.startDate.slice(0, 4))} />
            <FlightCard title="回程" legs={g.inbound} />
          </div>
        ))}
      </section>

      <section class="section">
        <h2 class="section-title">住宿</h2>
        <div class="panel stay-folds">
          {Object.values(trip.stays).map((s) => {
            const first = trip.days.find((d) => d.id === s.dayIds[0]);
            return (
              <details key={s.id} class="fold">
                <summary>
                  <span class="fold-date">{first && md(first.date)}</span>
                  <span class="fold-title">{s.city}<small>{s.dayIds.length} 晚{s.status === 'pending' ? '，等房東確認' : ''}</small></span>
                  <Icon name="chevron" size={16} />
                </summary>
                <StayCard trip={trip} stay={s} address={data.stays?.[s.id]?.address} />
              </details>
            );
          })}
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">租車</h2>
        <div class="panel">
          <p class="panel-title">{trip.car.company} {trip.car.status === 'pending' && <Tag variant="tentative">待確認</Tag>}</p>
          <p>{trip.car.model}</p>
          <dl class="pairs">
            <div><dt>取車</dt><dd>{trip.car.pickup}</dd></div>
            <div><dt>還車</dt><dd>{trip.car.dropoff}</dd></div>
            <div><dt>保險</dt><dd>{trip.car.insurance}</dd></div>
            <div><dt>證件</dt><dd>{trip.car.documents}</dd></div>
          </dl>
          <Secret value={data.car?.bookingRef} label="租車訂單" />
          {rental && (
            <a class="btn btn-secondary" href={mapsUrl(rental.mapsQuery)} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={16} /> 導航到取還車點</a>
          )}
        </div>
      </section>

      {data.activities && Object.keys(data.activities).length > 0 && (
        <section class="section">
          <h2 class="section-title">活動預訂</h2>
          <ul class="panel stays">
            {Object.entries(data.activities).map(([id, a]) => (
              <li key={id}>
                <p><strong>{trip.activities[id]?.name ?? id}</strong></p>
                {a.notes && <p class="muted">{a.notes}</p>}
                <Secret value={a.bookingRef} label="預訂代號" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section class="section">
        <h2 class="section-title">自駕規則</h2>
        <ul class="panel rules">{trip.drivingRules.map((r) => <li key={r}>{r}</li>)}</ul>
      </section>

      <section class="section">
        <h2 class="section-title">旅程</h2>
        <TripSwitcher store={store} onSwitch={onSwitch} onAdd={onAdd} />
        <p class="muted device-name">你用「{session.name}」加入這趟旅程</p>
      </section>
    </div>
  );
}
