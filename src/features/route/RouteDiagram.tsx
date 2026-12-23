import type { ComponentChildren } from 'preact';
import type { Basemap, Place } from '../../trips/types';
import { layoutRouteDiagram, placeLabels, routeView, shortLabel } from './routeDiagram';

const W = 340;

type Props = {
  stops: Place[];
  basemap?: Basemap;
  /** The whole trip, drawn faintly behind the day's leg. */
  trip?: Place[];
  caption?: ComponentChildren;
  height?: number;
  /** Smallest stretch of land to show, in degrees of latitude. */
  minSpan?: number;
  /** Only these stops get a dot and a name; the line still passes through all. */
  marks?: string[];
};

/** The route on an outline map drawn from coordinates alone, so it works with no network. */
export function RouteDiagram({ stops, basemap, trip = [], caption, height: H = 210, minSpan = 0.9, marks }: Props) {
  if (stops.length === 0) return null;
  const view = routeView(stops, W, H, 30, minSpan);
  const nodes = layoutRouteDiagram(stops, W, H, 30, view);
  const shown = marks ? nodes.filter((n, i) => marks.includes(n.placeId) && nodes.findIndex((o) => o.placeId === n.placeId) === i) : nodes;
  const labels = placeLabels(shown, W, H);
  const line = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
  const ring = (flat: number[]) => {
    const pts: [number, number][] = [];
    for (let i = 0; i < flat.length; i += 2) pts.push(view.project(flat[i], flat[i + 1]));
    return `${line(pts)}Z`;
  };
  const path = line(nodes.map((n) => [n.x, n.y]));
  const last = marks ? -1 : shown.length - 1;
  return (
    <figure class="route-diagram">
      <div class="route-frame">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`路線：${nodes.map((n) => n.label).join(' → ')}`}>
          {basemap && (
            <>
              <path class="map-land" d={basemap.land.map(ring).join('')} />
              <path class="map-lake" d={basemap.lakes.map(ring).join('')} />
            </>
          )}
          {trip.length > 0 && <path class="map-trip" d={line(trip.map((p) => view.project(p.lng, p.lat)))} />}
          <path class="map-casing" d={path} />
          <path class="map-route" d={path} />
          {shown.map((n, i) => (
            <circle key={i} class={i === last ? 'map-stop is-end' : 'map-stop'} cx={n.x} cy={n.y} r={i === 0 || i === last ? 6 : 4.5} />
          ))}
          {labels.map((b, i) => b && (
            <text key={i} class="map-label" x={b.x} y={b.y + b.h - 4}>{shortLabel(shown[i].label)}</text>
          ))}
        </svg>
      </div>
      {(caption || basemap) && (
        <figcaption>{caption}{basemap && <small>{basemap.credit}</small>}</figcaption>
      )}
    </figure>
  );
}
