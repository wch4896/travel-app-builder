import { useEffect, useState } from 'preact/hooks';
import { Icon } from '../../components/Icon';
import { Photo } from '../../components/Photo';
import { closedOnDate, mapsUrl, placeVisits, REGION_LABEL } from '../../trips/labels';
import type { Menu, Place, Trip } from '../../trips/types';
import type { Stamp } from '../stamps/passport';
import { StampCard } from '../stamps/StampCard';
import { addStamp, removeStamp } from '../stamps/useStamps';

type Props = { trip: Trip; place?: Place; me: { uid: string; name: string }; stamps: Stamp[]; onClose(): void };

type Slide = { src: string; credit: { name: string; href?: string; license?: string }; illustrative?: boolean; shows?: string };

/** Swipeable photos shipped with the app, each credited to its photographer. */
function Gallery({ place }: { place: Place }) {
  const [dead, setDead] = useState<string[]>([]);
  const slides: Slide[] = (place.images ?? []).filter((i) => !dead.includes(i.src)).map((i) => ({ src: i.src, credit: { name: i.author, href: i.sourceUrl, license: i.license }, illustrative: i.illustrative, shows: i.shows }));
  const [index, setIndex] = useState(0);
  useEffect(() => setIndex(0), [place.id, slides.length]);
  if (!slides.length) return <Photo place={place} eager />;
  const { credit, illustrative, shows } = slides[Math.min(index, slides.length - 1)];
  return (
    <>
      <div
        class="gallery"
        onScroll={(e) => {
          const el = e.currentTarget as HTMLElement;
          setIndex(Math.round(el.scrollLeft / el.clientWidth));
        }}
      >
        {slides.map((s, i) => (
          <img key={s.src} class="photo" src={s.src} alt="" loading={i === 0 ? 'eager' : 'lazy'} decoding="async" referrerpolicy="no-referrer" onError={() => setDead((d) => [...d, s.src])} />
        ))}
      </div>
      {slides.length > 1 && <span class="gallery-count">{index + 1} / {slides.length}</span>}
      <p class="gallery-credit">
        {illustrative ? '示意照片，非現場實景：' : shows ? `照片是${shows}，攝影：` : '照片：'}{credit.href ? <a href={credit.href} target="_blank" rel="noopener noreferrer">{credit.name}</a> : credit.name}
        {credit.license && `（${credit.license}）`}
      </p>
    </>
  );
}

/** What to order and why, when it is open, and what those picks rest on. */
function MenuSection({ menu }: { menu: Menu }) {
  return (
    <>
      <section class="detail-section">
        <h3 class="section-title">推薦點這些</h3>
        <ol class="dishes">
          {menu.dishes.map((d) => (
            <li key={d.name}>
              <p class="dish-zh">{d.zh}{d.price && <span class="dish-price">{d.price}</span>}</p>
              <p class="dish-name" lang="en">{d.name}</p>
              <p class="dish-why">{d.why}</p>
            </li>
          ))}
        </ol>
        <p class="dish-source">
          依據：{menu.sourceUrl ? <a href={menu.sourceUrl} target="_blank" rel="noopener noreferrer">{menu.source}</a> : menu.source}（{menu.checked.replace(/-/g, '/')} 查）。價格是紐幣，出發前可能會變。
        </p>
      </section>
      {(menu.hours || menu.booking) && (
        <dl class="pairs detail-section">
          {menu.hours && <div><dt>營業</dt><dd>{menu.hours}</dd></div>}
          {menu.booking && <div><dt>訂位</dt><dd>{menu.booking}</dd></div>}
        </dl>
      )}
    </>
  );
}

/** Full-screen place page: photos, the 30-second read, when you are there, the stamp, and directions. */
export function PlaceDetail({ trip, place, me, stamps, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);
  if (!place) return null;
  const visits = placeVisits(trip, place.id);
  return (
    <div class="detail" role="dialog" aria-modal="true" aria-label={place.name}>
      <div class="detail-scroll">
        <div class="detail-hero">
          <Gallery place={place} />
          <button type="button" class="detail-close" onClick={onClose} aria-label="關閉">
            <Icon name="close" size={20} />
          </button>
        </div>
        <div class="detail-body">
          <p class="detail-kicker">{REGION_LABEL[place.region]}</p>
          <h2 class="detail-title">{place.name}</h2>
          <p class="detail-en">{place.nameEn}</p>
          {(place.rating || (place.tags?.length ?? 0) > 0) && (
            <p class="detail-meta">
              {place.rating && <span class="score" aria-label={`Google 評分 ${place.rating.score.toFixed(1)}`}><Icon name="star" size={15} /><b>{place.rating.score.toFixed(1)}</b> {place.rating.count.toLocaleString('en-US')} 則</span>}
              {place.tags?.map((t) => <span key={t} class="chip">{t}</span>)}
            </p>
          )}

          {visits.length > 0 && (
            <ul class="visit-list">
              {visits.map((v) => {
                const [, m, d] = v.date.split('-').map(Number);
                return (
                  <li key={v.dayId}>
                    <a href={`#/itinerary/${v.dayId}`} class="visit">
                      <span class="visit-day">D{v.dayN}</span>
                      <span class="visit-text">
                        <strong>{m}/{d}{v.when && ` ${v.when}`}</strong>
                        <span>{v.food ? (closedOnDate(place, v.date) ? '這天推薦的餐廳，但當天公休' : '這天推薦的餐廳') : v.backup ? '下雨或停飛時的備案' : v.label}</span>
                      </span>
                      <Icon name="chevron" size={16} />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}

          {place.summary && <p class="detail-summary">{place.summary}</p>}

          {place.kind === 'spot' && (
            <StampCard
              trip={trip}
              place={place}
              me={me}
              stamps={stamps}
              onStamp={() => void addStamp(trip.id, me, place.id).catch(() => alert('蓋章沒有成功，請再試一次'))}
              onUndo={() => void removeStamp(trip.id, me.uid, place.id)}
            />
          )}

          {place.highlights?.length ? (
            <section class="detail-section">
              <h3 class="section-title">去之前知道</h3>
              <ul class="detail-highlights">
                {place.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </section>
          ) : null}
          {place.funFact && (
            <p class="callout"><strong>冷知識</strong> {place.funFact}</p>
          )}
          {place.menu && <MenuSection menu={place.menu} />}
          {place.longIntro && (
            <details class="detail-more">
              <summary>更多介紹</summary>
              <p>{place.longIntro}</p>
            </details>
          )}
          {place.rating && (
            <p class="dish-source">Google 評分是 {place.rating.checked.replace(/-/g, '/')} 從 {place.rating.source} 查到的，最新的看下面。</p>
          )}
          <a class="outline-link" href={mapsUrl(place.mapsQuery)} target="_blank" rel="noopener noreferrer">
            <Icon name="external" size={16} />
            {place.kind === 'food' ? '在 Google Maps 看菜單照片與評論' : '在 Google Maps 看更多照片與評論'}
          </a>
        </div>
      </div>
      <div class="detail-bar">
        {place.weatherUrl && (
          <a class="btn btn-secondary" href={place.weatherUrl} target="_blank" rel="noopener noreferrer">
            <Icon name="cloud" size={16} /> 天氣
          </a>
        )}
        <a class="btn btn-primary btn-grow" href={mapsUrl(place.mapsQuery)} target="_blank" rel="noopener noreferrer">
          <Icon name="pin" size={18} /> 導航
        </a>
      </div>
    </div>
  );
}
