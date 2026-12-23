import { Icon } from '../../components/Icon';
import { Tag } from '../../components/Tag';
import type { Trip } from '../../trips/types';
import type { SlotState } from '../activity/resolveActivity';
import type { ResolvedItem } from '../today/selectToday';
import { PlaceRow } from './PlaceCard';

export const SLOT_TAG: Partial<Record<SlotState, string>> = {
  superseded: '已改期',
  unneeded: '不需要了',
  cancelled: '已取消',
  done: '完成',
};

const participantNames = (trip: Trip, item: ResolvedItem) =>
  (item.participants ?? trip.activities[item.activityId ?? '']?.participants)?.map((id) => trip.members.find((m) => m.id === id)?.name ?? id).join('、');

export function ItemTags({ trip, item }: { trip: Trip; item: ResolvedItem }) {
  const activity = item.activityId ? trip.activities[item.activityId] : undefined;
  const names = participantNames(trip, item);
  const slotTag = item.slotState && SLOT_TAG[item.slotState];
  if (!item.tentative && !item.movedIn && !slotTag && !activity?.weatherDependent && !names) return null;
  return (
    <>
      {item.tentative && <Tag variant="tentative">待定</Tag>}
      {item.movedIn && <Tag variant="status">改到今天</Tag>}
      {slotTag && <Tag variant="status">{slotTag}</Tag>}
      {activity?.weatherDependent && !slotTag && <Tag variant="weather">看天氣</Tag>}
      {names && <Tag variant="participants">{names}</Tag>}
    </>
  );
}

/** A day's stops as a road: photos on the line, and each part of the day named once. Unused backups share one line. */
export function DayItemList({ trip, items, highlight }: { trip: Trip; items: ResolvedItem[]; highlight?: ResolvedItem }) {
  const when = (i: ResolvedItem) => i.time ?? i.period;
  const stops = items.filter((i) => i.slotState !== 'standby');
  const backups = new Map<string, ResolvedItem[]>();
  for (const i of items) if (i.slotState === 'standby') backups.set(i.activityId!, [...(backups.get(i.activityId!) ?? []), i]);
  return (
    <ol class="timeline">
      {stops.map((item, i) => {
        const crossed = item.slotState === 'superseded' || item.slotState === 'unneeded' || item.slotState === 'cancelled';
        const place = item.placeId ? trip.places[item.placeId] : undefined;
        const state = item === highlight ? 'next' : crossed ? 'muted' : item.slotState === 'done' ? 'done' : undefined;
        return (
          <PlaceRow
            key={i}
            place={place}
            title={item.label}
            time={i > 0 && !item.time && when(stops[i - 1]) === when(item) ? undefined : when(item)}
            note={item.note}
            tags={ItemTags({ trip, item })}
            state={state}
          />
        );
      })}
      {[...backups].map(([id, slots]) => (
        <li key={id} class="row-backup">
          <Icon name="cloud" size={18} />
          <span>
            備案：<strong>{trip.activities[id]?.name}</strong>若因天氣取消，今天{slots.map(when).filter(Boolean).join('或')}可以補
            {participantNames(trip, slots[0]) && <small>{participantNames(trip, slots[0])}</small>}
          </span>
        </li>
      ))}
    </ol>
  );
}
