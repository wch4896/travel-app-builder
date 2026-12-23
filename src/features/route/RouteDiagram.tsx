import type { ComponentChildren } from 'preact';
import type { Place, Trip } from '../../trips/types';
import { tripStops } from '../../trips/labels';
import { layoutRouteDiagram, type LngLat, mergeStops, placeLabels, roadLines, routeView, shortLabel } from './routeDiagram';

const W = 340;

/** Points every few pixels along the drawn roads, so labels can keep clear of them. */
const dots = (lines: LngLat[][]) =>
  lines.flatMap((l) => l.flatMap(([x, y], i) => {
    if (!i) return [[x, y] as LngLat];
    const [px, py] = l[i - 1];
    const n = Math.max(1, Math.ceil(Math.hypot(x - px, y - py) / 4));
    return Array.from({ length: n }, (_, k): LngLat => [px + ((x - px) * (k + 1)) / n, py + ((y - py) * (k + 1)) / n]);
  }));

type Props = {
  trip: Pick<Trip, 'basemap' | 'roads' | 'days' | 'places'>;
  stops: Place[];
  caption?: ComponentChildren;
  height?: number;
  /** Smallest stretch of land to show, in degrees of latitude. */
  minSpan?: number;
  /** Only these stops get a dot and a name; the line still passes through all. */
  marks?: string[];
};

/** The roads driven, on an outline map drawn from stored data alone, so it works with no network. */
export function RouteDiagram({ trip, stops, caption, height: H = 210, minSpan = 0.2, marks }: Props) {
  if (stops.length === 0) return null;
  const { basemap } = trip;
  const roads = roadLines(trip, stops);
  const view = routeView([...stops, ...roads.flat().map(([lng, lat]) => ({ lng, lat }))], W, H, 34, minSpan);
  const nodes = layoutRouteDiagram(stops, W, H, 34, view);
  const shown = marks ? nodes.filter((n, i) => marks.includes(n.placeId) && nodes.findIndex((o) => o.placeId === n.placeId) === i) : mergeStops(nodes);
  const labels = placeLabels(shown, W, H, dots(roads.map((r) => r.map(([lng, lat]) => view.project(lng, lat)))));
  const line = (pts: LngLat[]) => pts.map((p, i) => { const [x, y] = view.project(p[0], p[1]); return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; }).join('');
  const ring = (flat: number[]) => {
    const pts: LngLat[] = [];
    for (let i = 0; i < flat.length; i += 2) pts.push([flat[i], flat[i + 1]]);
    return `${line(pts)}Z`;
  };
  const path = roads.map(line).join('');
  const last = marks ? -1 : shown.findIndex((n) => n.placeId === nodes[nodes.length - 1].placeId);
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
          {!marks && <path class="map-trip" d={roadLines(trip, tripStops(trip)).map(line).join('')} />}
          <path class="map-casing" d={path} />
          <path class="map-route" d={path} />
          {shown.map((n, i) => (
            <circle key={i} class={i === last ? 'map-stop is-end' : 'map-stop'} cx={n.x} cy={n.y} r={i === last ? 6 : 4.5} />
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
