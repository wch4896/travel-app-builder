import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { BottomNav } from './components/BottomNav';
import { OfflineBanner } from './components/OfflineBanner';
import { TripSwitcher } from './components/TripSwitcher';
import { useActivityStatuses } from './features/activity/useActivityStatus';
import { InfoView } from './features/info/InfoView';
import { usePrivateDetails } from './features/info/usePrivateDetails';
import { ItineraryView } from './features/itinerary/ItineraryView';
import { PlaceDetail } from './features/itinerary/PlaceDetail';
import { JoinView } from './features/join/JoinView';
import { joinTrip } from './features/join/joinTrip';
import { ExploreView } from './features/explore/ExploreView';
import { TodayView } from './features/today/TodayView';
import { useRates } from './features/split/fx';
import { SplitView } from './features/split/SplitView';
import { saveExpense, setExpenseDeleted, useExpenses } from './features/split/useExpenses';
import { StaysView } from './features/stays/StaysView';
import { useStamps } from './features/stamps/useStamps';
import { DiaryScreen } from './features/diary/DiaryScreen';
import { UsView } from './features/us/UsView';
import { currentUid } from './lib/firebase';
import { useOnline } from './lib/useOnline';
import { type Session, type SessionStore, useSessions } from './lib/session';
import { warmPhotos } from './lib/warmPhotos';
import { pruneStore } from './lib/sessionGuard';
import { type Route, toHash, useRoute } from './router';
import { memberByName } from './trips/labels';
import { useTrip } from './trips/useTrip';

type TripAppProps = {
  session: Session;
  store: SessionStore;
  route: Route;
  onSwitch(tripId: string): void;
  onAdd(): void;
};

function TripApp({ session, store, route, onSwitch, onAdd }: TripAppProps) {
  const tripState = useTrip(session.tripId);
  const { statuses, pendingWrites, error } = useActivityStatuses(session.tripId);
  const stamps = useStamps(session.tripId);
  const expenses = useExpenses(session.tripId);
  const online = useOnline();
  const me = { uid: session.uid, name: session.name };
  const priv = usePrivateDetails(session.tripId);

  // A place opens on top of the page it was tapped on, so closing it returns to the same spot.
  const under = useRef<Route>({ tab: 'itinerary' });
  if (route.tab !== 'place') under.current = route;
  const page = under.current;
  const pageKey = page.tab === 'split' ? '#/split' : toHash(page);
  const shown = useRef(pageKey);
  useLayoutEffect(() => {
    if (shown.current === pageKey) return;
    shown.current = pageKey;
    window.scrollTo(0, 0);
  }, [pageKey]);

  const ready = tripState.status === 'ready' ? tripState.trip : undefined;
  useEffect(() => {
    if (!ready || !online) return;
    const id = setTimeout(() => warmPhotos(ready), 4000);
    return () => clearTimeout(id);
  }, [ready, online]);

  if (tripState.status !== 'ready') {
    return (
      <>
        <main class="app-main placeholder">
          <p>{tripState.status === 'loading' ? '載入旅程中…' : '這趟旅程載入失敗，連上網路後再打開一次'}</p>
          {tripState.status !== 'loading' && <TripSwitcher store={store} onSwitch={onSwitch} onAdd={onAdd} />}
        </main>
      </>
    );
  }

  const { trip } = tripState;

  let view;
  const stays = priv.status === 'ready' ? priv.data.stays : undefined;
  switch (page.tab) {
    case 'itinerary':
      view = <ItineraryView trip={trip} dayId={page.dayId} statuses={statuses} stays={stays} />;
      break;
    case 'explore':
      view = page.kind === 'stay' ? <StaysView trip={trip} stays={stays} /> : <ExploreView trip={trip} key={page.kind} kind={page.kind} />;
      break;
    case 'split':
      view = (
        <SplitWithRates
          trip={trip}
          me={memberByName(trip, session.name)?.id ?? trip.members[0].id}
          expenses={expenses}
          online={online}
          adding={page.add}
          onAdded={() => location.replace('#/split')}
          onSave={(draft, id) => void saveExpense(trip.id, me, draft, id)}
          onDelete={(id) => void setExpenseDeleted(trip.id, me, id, true)}
          onRestore={(id) => void setExpenseDeleted(trip.id, me, id, false)}
        />
      );
      break;
    case 'diary': {
      const day = trip.days.find((d) => d.id === page.dayId);
      view =
        day || page.dayId === 'practice' ? (
          <DiaryScreen key={page.dayId} trip={trip} day={day} me={me} online={online} />
        ) : (
          <UsView trip={trip} me={me} stamps={stamps} />
        );
      break;
    }
    case 'us':
      view = <UsView trip={trip} me={me} stamps={stamps} />;
      break;
    case 'info':
      view = <InfoView trip={trip} session={session} priv={priv} store={store} onSwitch={onSwitch} onAdd={onAdd} />;
      break;
    default:
      view = <TodayView trip={trip} session={session} statuses={statuses} stamps={stamps} expenses={expenses} priv={priv} />;
  }
  return (
    <>
      <OfflineBanner pendingWrites={pendingWrites} />
      {error && <div class="sync-error" role="status">天候狀態同步失敗，請確認網路後重新打開 app</div>}
      <main class="app-main">{view}</main>
      {route.tab === 'place' && (
        <PlaceDetail trip={trip} place={trip.places[route.placeId]} me={me} stamps={stamps} onClose={() => (history.length > 1 ? history.back() : (location.hash = '#/itinerary'))} />
      )}
      <BottomNav route={page} />
    </>
  );
}

function SplitWithRates({ online, ...rest }: Omit<Parameters<typeof SplitView>[0], 'rates'> & { online: boolean }) {
  const rates = useRates(rest.trip.currencies, online);
  return <SplitView {...rest} rates={rates} />;
}

export function App() {
  const s = useSessions();
  const [route] = useRoute();
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (s.store.sessions.length === 0) return;
    void pruneStore(s.store, currentUid).then((next) => next !== s.store && s.replace(next));
  }, []);

  if (!s.current || adding) {
    return (
      <JoinView
        onJoined={(session) => {
          s.add(session);
          setAdding(false);
          location.hash = '#/today';
        }}
        join={joinTrip}
        onCancel={s.current ? () => setAdding(false) : undefined}
      />
    );
  }
  const session = s.current;
  return (
    <TripApp
      key={session.tripId}
      session={session}
      store={s.store}
      route={route}
      onSwitch={(tripId) => {
        s.switchTo(tripId);
        location.hash = '#/today';
      }}
      onAdd={() => setAdding(true)}
    />
  );
}
