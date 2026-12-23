import { layoutRouteDiagram, placeLabels, routeView, shortLabel } from '../../src/features/route/routeDiagram';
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
  expect(shortLabel('基督城國際機場')).toBe('基督城');
  expect(shortLabel('Albert Town')).toBe('Albert Town');
});
