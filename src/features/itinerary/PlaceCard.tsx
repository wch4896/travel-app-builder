import type { ComponentChildren } from 'preact';
import { Icon } from '../../components/Icon';
import { Photo } from '../../components/Photo';
import { toHash } from '../../router';
import { closedOnDate, mapsUrl } from '../../trips/labels';
import type { Menu, Place } from '../../trips/types';

const dishNames = (menu: Menu, n: number) => `推薦 ${menu.dishes.slice(0, n).map((d) => d.zh).join('、')}`;

export function NavIconButton({ place }: { place: Place }) {
  return (
    <a class="icon-btn" href={mapsUrl(place.mapsQuery)} target="_blank" rel="noopener noreferrer" aria-label={`導航到 ${place.name}`}>
      <Icon name="pin" size={18} />
    </a>
  );
}

type RowProps = {
  place?: Place;
  title: string;
  time?: string;
  tags?: ComponentChildren;
  note?: string;
  state?: 'next' | 'muted' | 'done';
};

/** True when the title already says where it is, so the place name would only repeat it. */
const says = (title: string, name: string) => title.includes(name) || name.includes(title.replace(/（.*?）/g, ''));

/** Keeps "約 3 小時" on one line. */
const unbroken = (s: string) => s.replace(/約 ([\d.]+) 小時/g, '約\u00a0$1\u00a0小時');

/** One stop in a day: time, thumbnail, what happens, and a one-tap route there. */
export function PlaceRow({ place, title, time, tags, note, state }: RowProps) {
  const body = (
    <>
      {place ? <Photo place={place} class="row-thumb" /> : <div class="row-thumb row-thumb-dot" aria-hidden="true" />}
      <span class="row-text">
        {time && <span class="row-time">{time}</span>}
        <span class="row-title">{unbroken(title)}</span>
        {place && !says(title, place.name) && <span class="row-sub">{place.name}</span>}
        {note && <span class="row-note">{note}</span>}
        {tags && <span class="row-tags">{tags}</span>}
      </span>
    </>
  );
  return (
    <li class={`row${state ? ` is-${state}` : ''}`}>
      {place ? (
        <a class="row-main" href={toHash({ tab: 'place', placeId: place.id })}>{body}</a>
      ) : (
        <div class="row-main">{body}</div>
      )}
      {place && <NavIconButton place={place} />}
    </li>
  );
}

/** Photo-first card for carousels and the explore lists. */
export function PlaceTile({ place, wide, date }: { place: Place; wide?: boolean; /** The day it is offered for, to warn when it is shut. */ date?: string }) {
  const shut = date && closedOnDate(place, date);
  return (
    <a class={`tile${wide ? ' tile-wide' : ''}`} href={toHash({ tab: 'place', placeId: place.id })}>
      <span class="tile-media">
        <Photo place={place} />
        {shut ? <span class="tile-badge is-shut">當天公休</span> : place.tags?.[0] && <span class="tile-badge">{place.tags[0]}</span>}
        {place.images?.[0]?.illustrative && <span class="photo-note">示意照</span>}
      </span>
      <span class="tile-head">
        <span class="tile-title">{place.name}</span>
      </span>
      {place.menu ? (
        <span class="tile-sub">{dishNames(place.menu, 2)}</span>
      ) : (
        <span class="tile-sub">{place.summary ?? place.nameEn}</span>
      )}
    </a>
  );
}

/** Compact list entry: thumbnail and the facts that decide where to eat. */
export function PlaceListItem({ place }: { place: Place }) {
  return (
    <a class="list-item" href={toHash({ tab: 'place', placeId: place.id })}>
      <span class="list-media">
        <Photo place={place} class="list-thumb" />
        {place.images?.[0]?.illustrative && <span class="photo-note">示意照</span>}
      </span>
      <span class="list-text">
        <span class="list-title">{place.name}</span>
        <span class="list-meta">
            {place.tags?.[0] && <span>{place.tags[0]}</span>}
        </span>
        <span class="list-sub">{place.menu ? dishNames(place.menu, 3) : place.summary}</span>
      </span>
    </a>
  );
}

export function Carousel({ children, label }: { children: ComponentChildren; label: string }) {
  return (
    <div class="carousel" role="list" aria-label={label}>
      {children}
    </div>
  );
}
