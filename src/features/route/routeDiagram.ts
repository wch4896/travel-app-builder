import type { Place, PlaceId } from '../../trips/types';

export type DiagramNode = { placeId: PlaceId; label: string; x: number; y: number };
export type RouteView = { project(lng: number, lat: number): [number, number] };
type Box = { x: number; y: number; w: number; h: number };

/**
 * One uniform scale (longitude shrunk by cos(lat)) that centres the stops inside the padding.
 * `minSpan` (degrees of latitude) keeps a short hop from being blown up beyond recognition.
 */
export function routeView(stops: Place[], width: number, height: number, padding: number, minSpan = 0): RouteView {
  const midLat = stops.reduce((s, p) => s + p.lat, 0) / Math.max(1, stops.length);
  const k = Math.cos((midLat * Math.PI) / 180);
  const xs = stops.map((p) => p.lng * k);
  const ys = stops.map((p) => -p.lat); // further south → larger y
  const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const spanX = maxX - minX;
  const spanY = maxY - minY;
  const innerW = width - 2 * padding;
  const innerH = height - 2 * padding;
  const scale = Math.min(
    spanX > 0 ? innerW / spanX : Infinity,
    spanY > 0 ? innerH / spanY : Infinity,
    minSpan > 0 ? Math.min(innerW, innerH) / minSpan : Infinity,
  );
  const s = Number.isFinite(scale) ? scale : 0;
  const offX = padding + (innerW - spanX * s) / 2;
  const offY = padding + (innerH - spanY * s) / 2;
  return { project: (lng, lat) => [offX + (lng * k - minX) * s, offY + (-lat - minY) * s] };
}

/** Projects stops onto a canvas so the route keeps its real shape. */
export function layoutRouteDiagram(stops: Place[], width: number, height: number, padding: number, view = routeView(stops, width, height, padding)): DiagramNode[] {
  return stops.map((p) => {
    const [x, y] = view.project(p.lng, p.lat);
    return { placeId: p.id, label: p.name, x, y };
  });
}

/** A place name short enough for a map: the town, without what there is to do in it. */
export const shortLabel = (name: string) =>
  /^[\x20-\x7e]+$/.test(name) ? name : name.split(/[ （(]/)[0].replace(/(冰川)?小鎮.*$|國際機場$|遊船$|市區$/, '');

const SIZE = 12;
const textWidth = (s: string) => [...s].reduce((w, c) => w + (c.charCodeAt(0) > 0x2e80 ? SIZE : SIZE * 0.58), 0);
const hits = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** Where each stop's name fits without covering another name, a stop or the edge; null when nowhere does. */
export function placeLabels(nodes: DiagramNode[], width: number, height: number): (Box | null)[] {
  const dots = nodes.map((n) => ({ x: n.x - 6, y: n.y - 6, w: 12, h: 12 }));
  const taken: Box[] = [];
  const seen = new Set<string>();
  const out: (Box | null)[] = nodes.map(() => null);
  // The ends of the day matter most, so they choose first.
  const order = nodes.map((_, i) => i).sort((a, b) => Number(b === 0 || b === nodes.length - 1) - Number(a === 0 || a === nodes.length - 1));
  for (const i of order) {
    const n = nodes[i];
    if (seen.has(n.placeId)) continue;
    const w = textWidth(shortLabel(n.label));
    const h = SIZE + 4;
    const spots = [
      { x: n.x + 11, y: n.y - h / 2 },
      { x: n.x - 11 - w, y: n.y - h / 2 },
      { x: n.x - w / 2, y: n.y - 11 - h },
      { x: n.x - w / 2, y: n.y + 11 },
    ].map((p) => ({ ...p, w, h }));
    const free = spots.find(
      (b) => b.x >= 4 && b.y >= 4 && b.x + b.w <= width - 4 && b.y + b.h <= height - 4 && !taken.some((t) => hits(t, b)) && !dots.some((d, j) => nodes[j].placeId !== n.placeId && hits(d, b)),
    );
    if (!free) continue;
    seen.add(n.placeId);
    taken.push(free);
    out[i] = free;
  }
  return out;
}
