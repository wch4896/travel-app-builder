import type { Trip } from '../trips/types';

/** Loads each linked photo once while there is a network, so the service worker has it when there is none. */
export function warmPhotos(trip: Trip): void {
  const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
  if (!navigator.onLine || saver || !navigator.serviceWorker?.controller) return;
  const queue = Object.values(trip.places).flatMap((p) => p.images ?? []).map((i) => i.src).filter((s) => !s.startsWith('/'));
  const next = () => {
    const src = queue.shift();
    if (!src) return;
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.onload = img.onerror = next;
    img.src = src;
  };
  next();
}
