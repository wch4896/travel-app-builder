/** Title of the 行程 tab with its two views: day by day, or all places. */
export function ItineraryHeader({ view }: { view: 'days' | 'places' }) {
  return (
    <header class="page-head">
      <h1 class="page-title">行程</h1>
      <nav class="switch" aria-label="檢視方式">
        <a href="#/itinerary" aria-current={view === 'days' ? 'true' : undefined}>每天</a>
        <a href="#/explore/spot" aria-current={view === 'places' ? 'true' : undefined}>找地點</a>
      </nav>
    </header>
  );
}
