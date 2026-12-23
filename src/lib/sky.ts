export type Sky = 'dawn' | 'day' | 'dusk' | 'night';

/** What the sky looks like at this hour where the phone is. */
export function skyAt(now: Date): Sky {
  const h = now.getHours();
  if (h < 5 || h >= 19) return 'night';
  if (h < 7) return 'dawn';
  return h < 17 ? 'day' : 'dusk';
}
