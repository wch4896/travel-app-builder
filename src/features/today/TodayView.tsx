import { Icon } from '../../components/Icon';
import { Photo } from '../../components/Photo';
import { RoadTrip } from '../../components/RoadTrip';
import { Scene } from '../../components/Scene';
import { RoadRibbon } from '../../components/RoadRibbon';
import { clock12, md, weekday as wd } from '../../lib/dates';
import { zonedTime } from '../../lib/nzTime';
import { useNow } from '../../lib/useNow';
import type { Session } from '../../lib/session';
import { toHash } from '../../router';
import { dayFood, mapsUrl, townStops, tripStops } from '../../trips/labels';
import type { ActivityId, Day, Place, Trip } from '../../trips/types';
import { ActivityStatusControl } from '../activity/ActivityStatusControl';
import type { ActivityStatusDoc } from '../activity/resolveActivity';
import { setActivityStatus } from '../activity/useActivityStatus';
import { DayItemList } from '../itinerary/DayItemList';
import { Carousel, PlaceTile } from '../itinerary/PlaceCard';
import { diaryState } from '../diary/diary';
import { DiaryCard, DiaryShelf, PracticeDiaryCard } from '../diary/DiaryList';
import { FlightCard } from '../info/FlightCard';
import { flightOn, lateNightWarning } from '../info/flights';
import type { PrivateState } from '../info/usePrivateDetails';
import { RouteDiagram } from '../route/RouteDiagram';
import { balances, type Expense, settleUp } from '../split/settle';
import type { Stamp } from '../stamps/passport';
import { StayCard } from '../stays/StayCard';
import { selectToday } from './selectToday';

type Props = { trip: Trip; session: Session; statuses: Record<ActivityId, ActivityStatusDoc>; stamps: Stamp[]; expenses: Expense[]; priv: PrivateState };

/** From this hour the diary asks to be written. */
const EVENING = '17:00';

/** The photo that best stands for a day: its first sight with a photo, else the destination. Spare slots do not count. */
export function dayCover(trip: Trip, day: Day): Place | undefined {
  const planned = day.items.filter((i) => !i.activityId || trip.activities[i.activityId]?.slots[0].id === i.slotId);
  const ids = [...planned.map((i) => i.placeId), ...day.routeStops.slice().reverse()];
  const places = ids.map((id) => (id ? trip.places[id] : undefined)).filter((p): p is Place => !!p);
  return places.find((p) => p.kind === 'spot' && p.images?.length) ?? places.find((p) => p.images?.length) ?? places[0];
}

function Hero({ place, children, compact }: { place?: Place; children: preact.ComponentChildren; compact?: boolean }) {
  return (
    <section class={`hero${compact ? ' hero-compact' : ''}`}>
      {place && <Photo place={place} class="hero-photo" eager />}
      <div class="hero-shade" />
      <div class="hero-content">{children}</div>
    </section>
  );
}

export function TodayView({ trip, session, statuses, stamps, expenses, priv }: Props) {
  const now = useNow();
  const model = selectToday(trip, now, statuses);

  const totalKm = trip.days.reduce((n, d) => n + (d.driveKm ?? 0), 0);

  if (model.phase === 'before') {
    const flight = trip.flights[0];
    return (
      <div class="today">
        <Scene class="scene-count">
          {(sky) => <><RoadTrip sky={sky} />
          <div class="scene-text">
          <p class="hero-kicker">{trip.greeting}，{session.name}</p>
          <h1 class="hero-title">
            <span class="hero-num">{model.daysToGo}</span>
            <span class="hero-unit">天後出發</span>
          </h1>
          <p class="hero-sub">{md(trip.startDate)}–{md(trip.endDate)} · {trip.days.length} 天 · 自駕約 {totalKm.toLocaleString()} km</p>
          </div></>}
        </Scene>

        {flight && (
          <section class="section">
            <div class="section-head">
              <h2 class="section-title">出發航班</h2>
              <a class="text-link" href="#/info">訂位與回程 <Icon name="chevron" size={15} /></a>
            </div>
            <FlightCard title="去程" legs={flight.outbound} warning={lateNightWarning(flight.outbound[0], trip.startDate.slice(0, 4))} />
          </section>
        )}

        <section class="section">
          <h2 class="section-title">出發前先玩玩看</h2>
          <PracticeDiaryCard />
        </section>

        <section class="section">
          <h2 class="section-title">十一天繞南島一圈</h2>
          <RouteDiagram trip={trip} stops={tripStops(trip)} height={400} marks={townStops(trip)} />
          <div class="carousel" role="list" aria-label="每日預覽">
            {trip.days.map((d, i) => {
              const c = dayCover(trip, d);
              return (
                <a key={d.id} class="tile day-tile" href={toHash({ tab: 'itinerary', dayId: d.id })}>
                  <span class="tile-media">
                    {c && <Photo place={c} />}
                    <span class="tile-badge">D{i + 1} · {md(d.date)} {wd(d.date)}</span>
                  </span>
                  <span class="tile-title">{d.title}</span>
                  <span class="tile-sub">{d.driveHours ? `開車 ${d.driveHours} 小時` : '市區與機場'}</span>
                </a>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  if (model.phase === 'after') {
    const transfers = settleUp(balances(expenses, trip.members.map((m) => m.id))).length;
    const mine = stamps.filter((s) => s.uid === session.uid).length;
    return (
      <div class="today">
        <Hero place={trip.places['tekapo'] ?? dayCover(trip, trip.days[trip.days.length - 1])}>
          <h1 class="hero-title">歡迎回家</h1>
          <p class="hero-sub">{trip.days.length} 天，開了約 {totalKm.toLocaleString()} km，你蓋了 {mine} 個郵戳</p>
          <RoadRibbon total={trip.days.length} current={trip.days.length} />
        </Hero>
        <section class="section">
          <h2 class="section-title">分帳</h2>
          <a class="row-link" href="#/split">
            <Icon name="wallet" size={20} />
            <span>{transfers ? `還要轉 ${transfers} 筆帳才會打平` : '目前沒有要轉的帳'}</span>
            <Icon name="chevron" size={16} />
          </a>
        </section>
        <section class="section">
          <h2 class="section-title">一起寫的日記</h2>
          <DiaryShelf trip={trip} now={now} wrap />
        </section>
      </div>
    );
  }

  const { day, items, nextItem, stay } = model;
  const dayNumber = trip.days.indexOf(day) + 1;
  const flight = flightOn(trip, day, now);
  const waiting = flight?.way === 'outbound'; // still flying in: nothing to drive to yet
  const diary = diaryState(trip, day, now);
  const out = diary.phase === 'sealed' && !waiting;
  const evening = diary.phase === 'open' && !waiting && zonedTime(now, trip.timeZone) >= EVENING;
  const address = stay && priv.status === 'ready' ? priv.data.stays?.[stay.id]?.address : undefined;
  const nextPlace = nextItem?.placeId ? trip.places[nextItem.placeId] : undefined;
  const food = waiting ? [] : dayFood(trip, day);
  const weatherActivities = [
    ...new Set(items.filter((i) => i.activityId && trip.activities[i.activityId]?.weatherDependent).map((i) => i.activityId!)),
  ].map((id) => trip.activities[id]);

  const tonight = (
    <section class="section">
      <h2 class="section-title">今晚住哪</h2>
      {stay ? <StayCard trip={trip} stay={stay} address={address} /> : <p class="callout">今晚搭機回家，一路順風</p>}
    </section>
  );

  return (
    <div class="today">
      <Hero place={dayCover(trip, day)} compact>
        <p class="hero-kicker">第 {dayNumber} 天，{md(day.date)} 星期{wd(day.date)}</p>
        <h1 class="hero-title hero-title-text">{day.title}</h1>
        <p class="hero-sub">
          {day.driveHours ? `開車約 ${day.driveHours} 小時${day.driveKm ? ` · ${day.driveKm} km` : ''}` : ''}
        </p>
        <RoadRibbon total={trip.days.length} current={dayNumber - 1} />
      </Hero>

      {flight && (
        <section class="section">
          <h2 class="section-title">{waiting ? '先飛到紐西蘭' : '今晚的飛機'}</h2>
          <FlightCard title={waiting ? '去程' : '回程'} legs={flight.group[flight.way]} warning={waiting ? lateNightWarning(flight.group.outbound[0], trip.startDate.slice(0, 4)) : null} />
          <a class="text-link" href="#/info">訂位代號 <Icon name="chevron" size={15} /></a>
        </section>
      )}

      {!waiting && nextItem && (
        <section class="next-card" aria-label="接下來">
          <p class="next-when">接下來 · {nextItem.time ?? nextItem.period}</p>
          <p class="next-what">{nextItem.label}</p>
          {nextPlace && nextPlace.name !== nextItem.label && <p class="next-where">{nextPlace.name}</p>}
          {nextPlace && (
            <div class="next-actions">
              <a class="btn btn-primary btn-grow" href={mapsUrl(nextPlace.mapsQuery)} target="_blank" rel="noopener noreferrer" aria-label={`導航到 ${nextPlace.name}`}>
                <Icon name="pin" size={18} /> 開始導航
              </a>
              <a class="btn btn-secondary" href={toHash({ tab: 'place', placeId: nextPlace.id })}>介紹</a>
            </div>
          )}
        </section>
      )}

      {!waiting && !nextItem && (
        <section class="next-card" aria-label="接下來">
          <p class="next-what">今天的行程都走完了，好好休息</p>
        </section>
      )}

      {evening && (
        <section class="evening">
          <DiaryCard href={toHash({ tab: 'diary', dayId: day.id })} title="今天的接龍日記" text={`換你接一段，今晚 ${clock12(diary.closeTime)}一起看`} />
        </section>
      )}

      {out && (
        <section class="evening">
          <DiaryCard href={toHash({ tab: 'diary', dayId: day.id })} title={`第 ${dayNumber} 集出刊了`} text="今天的日記封筆了，翻開來看" icon="book" />
        </section>
      )}

      <nav class="quick" aria-label="常用">
        <a href="#/split/new"><Icon name="plus" size={20} />記一筆</a>
        {day.weatherUrl && <a href={day.weatherUrl} target="_blank" rel="noopener noreferrer"><Icon name="cloud" size={20} />天氣預報</a>}
        <a href={toHash({ tab: 'itinerary', dayId: day.id })}><Icon name="itinerary" size={20} />雨天備案</a>
      </nav>

      {(evening || out) && tonight}

      <section class="section">
        <h2 class="section-title">今天的行程</h2>
        <DayItemList trip={trip} items={items} highlight={nextItem} />
      </section>

      {weatherActivities.map((a) => (
        <details class="panel weather-panel fold" key={a.id}>
          <summary>
            <Icon name="cloud" size={20} />
            <span class="fold-title">{a.name}<small>更新狀態或改期</small></span>
            <Icon name="chevron" size={16} />
          </summary>
          <ActivityStatusControl
            trip={trip}
            activity={a}
            status={statuses[a.id]}
            me={{ uid: session.uid, name: session.name }}
            onSet={(next) => setActivityStatus(trip.id, a.id, next)}
          />
        </details>
      ))}

      {food.length > 0 && !out && (
        <section class="section">
          <h2 class="section-title">今天吃什麼</h2>
          <Carousel label="美食">{food.map((p) => <PlaceTile key={p.id} place={p} date={day.date} />)}</Carousel>
        </section>
      )}

      {!evening && !out && tonight}

      <section class="section">
        <h2 class="section-title">今天的路線</h2>
        <RouteDiagram stops={day.routeStops.map((id) => trip.places[id]).filter(Boolean)} trip={trip} />
      </section>
    </div>
  );
}
