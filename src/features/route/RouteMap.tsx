import { useEffect, useRef, useState } from 'preact/hooks';
import { useOnline } from '../../lib/useOnline';
import type { Place, Trip } from '../../trips/types';
import { RouteDiagram } from './RouteDiagram';
import { roadLines, shortLabel } from './routeDiagram';

type Props = { trip: Trip; stops: Place[]; caption?: string; /** The stops that get a dot and a name. */ marks: string[] };

/** Interactive map while online (Leaflet, loaded on demand); the offline diagram otherwise. */
export function RouteMap({ trip, stops, caption, marks }: Props) {
  const online = useOnline();
  const el = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const key = stops.map((p) => p.id).join('|');

  useEffect(() => {
    if (!online || failed || !el.current || stops.length === 0) return;
    let map: import('leaflet').Map | undefined;
    let cancelled = false;
    Promise.all([import('leaflet'), import('leaflet/dist/leaflet.css')])
      .then(([L]) => {
        if (cancelled || !el.current) return;
        map = L.map(el.current, { zoomControl: false, attributionControl: true, scrollWheelZoom: false });
        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
          maxZoom: 18,
          attribution: '© OpenStreetMap contributors © CARTO',
        }).addTo(map);
        const roads = roadLines(trip, stops).map((road) => road.map(([lng, lat]) => L.latLng(lat, lng)));
        L.polyline(roads, { color: '#fff', weight: 7, opacity: 0.9, interactive: false }).addTo(map);
        L.polyline(roads, { color: '#ff9000', weight: 4, interactive: false }).addTo(map);
        new Set(marks).forEach((id) => {
          const p = trip.places[id];
          L.circleMarker([p.lat, p.lng], { radius: 6, color: '#0f4f55', weight: 2.5, fillColor: '#fff', fillOpacity: 1 })
            .bindTooltip(shortLabel(p.name), { permanent: true, direction: 'right', offset: [6, 0], className: 'map-name' })
            .addTo(map!);
        });
        map.fitBounds(L.latLngBounds(roads.flat().concat(stops.map((p) => L.latLng(p.lat, p.lng)))), { padding: [24, 24] });
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [online, failed, key]);

  if (!online || failed) {
    return (
      <div class="route-map-offline">
        <RouteDiagram trip={trip} marks={marks} height={380} stops={stops} caption={caption} />
        {!online && <p class="muted">離線中，顯示路線示意圖</p>}
      </div>
    );
  }
  return (
    <figure class="route-map">
      <div ref={el} class="route-map-canvas" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
