const VIEWS = [
  { view: 'days', href: '#/itinerary', label: '每天' },
  { view: 'spot', href: '#/explore/spot', label: '景點' },
  { view: 'food', href: '#/explore/food', label: '美食' },
  { view: 'stay', href: '#/explore/stay', label: '住宿' },
] as const;

/** Title of the 行程 tab with its four views: day by day, all sights, all food, all stays. */
export function ItineraryHeader({ view }: { view: (typeof VIEWS)[number]['view'] }) {
  return (
    <header class="page-head">
      <h1 class="page-title">行程</h1>
      <nav class="switch" aria-label="檢視方式">
        {VIEWS.map((v) => (
          <a key={v.view} href={v.href} aria-current={v.view === view ? 'true' : undefined}>{v.label}</a>
        ))}
      </nav>
    </header>
  );
}
