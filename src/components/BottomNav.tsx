import type { Route } from '../router';
import { Icon, type IconName } from './Icon';

const TABS: { tab: Route['tab']; href: string; label: string; icon: IconName }[] = [
  { tab: 'today', href: '#/today', label: '今天', icon: 'today' },
  { tab: 'itinerary', href: '#/itinerary', label: '行程', icon: 'itinerary' },
  { tab: 'split', href: '#/split', label: '分帳', icon: 'wallet' },
  { tab: 'us', href: '#/us', label: '回憶', icon: 'book' },
  { tab: 'info', href: '#/info', label: '資訊', icon: 'ticket' },
];

export function BottomNav({ route }: { route: Route }) {
  const current = route.tab === 'place' || route.tab === 'explore' ? 'itinerary' : route.tab === 'diary' ? 'us' : route.tab;
  return (
    <nav class="bottom-nav" aria-label="主要分頁">
      {TABS.map((t) => (
        <a key={t.tab} href={t.href} aria-current={current === t.tab ? 'page' : undefined}>
          <Icon name={t.icon} size={22} />
          <span>{t.label}</span>
        </a>
      ))}
    </nav>
  );
}
