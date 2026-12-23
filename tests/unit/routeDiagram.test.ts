import { layoutRouteDiagram, mergeStops, placeLabels, roadBetween, roadLines, routeView, shortLabel } from '../../src/features/route/routeDiagram';
import { nz2027 } from '../../src/trips/nz-2027';
import type { Place } from '../../src/trips/types';

const place = (id: string, lat: number, lng: number) => ({ id, name: id, nameEn: id, lat, lng }) as Place;
const stops = [place('chc-airport', -43.4895, 172.5323), place('arthurs-pass', -42.9431, 171.5647), place('hokitika', -42.7167, 170.9667)];

test('nodes stay inside the padding and keep their geography', () => {
  const nodes = layoutRouteDiagram(stops, 300, 200, 20);
  for (const n of nodes) {
    expect(n.x).toBeGreaterThanOrEqual(20);
    expect(n.x).toBeLessThanOrEqual(280);
    expect(n.y).toBeGreaterThanOrEqual(20);
    expect(n.y).toBeLessThanOrEqual(180);
  }
  const by = Object.fromEntries(nodes.map((n) => [n.placeId, n]));
  expect(Math.min(...nodes.map((n) => n.x))).toBe(by.hokitika.x);
  expect(Math.max(...nodes.map((n) => n.y))).toBe(by['chc-airport'].y);
});

test('a single stop is centred', () => {
  expect(layoutRouteDiagram([stops[0]], 300, 200, 20)[0]).toMatchObject({ x: 150, y: 100 });
});

test('no stops, no nodes', () => {
  expect(layoutRouteDiagram([], 300, 200, 20)).toEqual([]);
});

test('the basemap is drawn in the same projection as the stops', () => {
  const v = routeView(stops, 320, 200, 24);
  const nodes = layoutRouteDiagram(stops, 320, 200, 24, v);
  expect(v.project(stops[1].lng, stops[1].lat)).toEqual([nodes[1].x, nodes[1].y]);
});

test('a short day still shows enough land to recognise where it is', () => {
  const near = [place('a', -45.03, 168.66), place('b', -45.02, 168.67)];
  const v = routeView(near, 320, 200, 24, 0.8);
  const [x1] = v.project(168, -45);
  const [x2] = v.project(169, -45);
  expect(x2 - x1).toBeLessThan(320);
});

test('labels never sit on top of each other', () => {
  const crowded = [place('皇后鎮', -45.03, 168.66), place('箭鎮景點', -45.0, 168.75), place('格倫諾基', -45.05, 168.6)];
  const nodes = layoutRouteDiagram(crowded, 320, 200, 24, routeView(crowded, 320, 200, 24, 2));
  const boxes = placeLabels(nodes, 320, 200).filter((b) => b !== null);
  for (const a of boxes) for (const b of boxes) if (a !== b) expect(a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h).toBe(false);
});

test('map names are towns: descriptions dropped, English names kept whole', () => {
  expect(shortLabel('霍基蒂卡小鎮與海灘')).toBe('霍基蒂卡');
  expect(shortLabel('基督城國際機場')).toBe('基督城機場');
  expect(shortLabel('Albert Town')).toBe('Albert Town');
});

test('every leg of every day has a real road to follow, starting and ending at its stops', () => {
  for (const d of nz2027.days) {
    d.routeStops.forEach((id, i, a) => {
      if (!i) return;
      const road = roadBetween(nz2027, nz2027.places[a[i - 1]], nz2027.places[id]);
      expect(road.length, `${a[i - 1]} → ${id}`).toBeGreaterThan(4);
      // The road runs the way the day is driven, whichever way it is stored.
      const near = (p: [number, number], q: { lng: number; lat: number }) => Math.hypot(p[0] - q.lng, p[1] - q.lat) < 0.05;
      expect(near(road[0], nz2027.places[a[i - 1]]), `${a[i - 1]} → ${id} start`).toBe(true);
      expect(near(road[road.length - 1], nz2027.places[id]), `${a[i - 1]} → ${id} end`).toBe(true);
    });
  }
});

test('a name keeps off the road when another side is free', () => {
  const n = { placeId: 'a', label: '瓦納卡', x: 100, y: 50 };
  const road = Array.from({ length: 20 }, (_, i): [number, number] => [100 + i * 4, 50]);
  expect(placeLabels([n], 300, 200, road)[0]!.x).toBeLessThan(100);
});

test('a leg with no stored road falls back to a straight line', () => {
  const bare = { ...nz2027, roads: undefined };
  expect(roadBetween(bare, nz2027.places.queenstown, nz2027.places.arrowtown)).toHaveLength(2);
});

test('a road driven there and back is drawn once', () => {
  const p = nz2027.places;
  expect(roadLines(nz2027, [p.queenstown, p.glenorchy, p.queenstown])).toHaveLength(1);
});

test('stops too close to tell apart share one dot; the day’s end wins the name', () => {
  const at = (id: string, x: number) => ({ placeId: id, label: id, x, y: 50 });
  expect(mergeStops([at('a', 10), at('b', 14), at('c', 60), at('d', 64)]).map((n) => n.placeId)).toEqual(['a', 'd']);
});
