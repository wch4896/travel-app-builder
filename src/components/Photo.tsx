import { useState } from 'preact/hooks';
import type { Place } from '../trips/types';
import { FoodArt } from './FoodArt';
import { GlowwormArt } from './GlowwormArt';
import { Icon } from './Icon';

export const TINT: Record<string, string> = {
  chc: '#5b7c99', westcoast: '#2f6d5f', glacier: '#4f7ea8', wanaka: '#3d7fa3',
  teanau: '#36667a', queenstown: '#6a5f8f', mtcook: '#4c6f8c', tekapo: '#2f8a9a',
};

/** A place's own photo (the next one if it will not load), a drawing of the food for restaurants without one, or a calm tinted tile with an icon when no open-licensed photo exists. */
export function Photo({ place, class: cls = '', eager = false }: { place: Place; class?: string; eager?: boolean }) {
  const [broken, setBroken] = useState(0);
  const src = place.images?.[broken]?.src;
  if (src) {
    return <img class={`photo ${cls}`} src={src} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" referrerpolicy="no-referrer" onError={() => setBroken((n) => n + 1)} />;
  }
  if (place.drawing) return <GlowwormArt class={cls} />;
  if (place.menu) return <FoodArt kind={place.menu.art} class={cls} />;
  return (
    <div class={`photo photo-empty ${cls}`} style={{ '--tint': TINT[place.region] ?? '#5b7c99' }} aria-hidden="true">
      <Icon name={place.kind === 'stay' ? 'bed' : 'explore'} size={28} />
    </div>
  );
}
