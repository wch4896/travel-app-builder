import type { ComponentChildren } from 'preact';
import { type Sky, skyAt } from '../lib/sky';
import { useNow } from '../lib/useNow';

/** A drawn landscape whose colours follow the time of day. */
export function Scene({ class: cls, now, children }: { class: string; now?: Date; children(sky: Sky): ComponentChildren }) {
  const clock = useNow();
  const sky = skyAt(now ?? clock);
  return <section class={`scene ${cls}`} data-sky={sky}>{children(sky)}</section>;
}
