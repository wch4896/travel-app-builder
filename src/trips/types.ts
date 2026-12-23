export type DayId = `d${number}`;
export type MemberId = string;
export type PlaceId = string;
export type ActivityId = string;
export type StayId = string;

export type RegionId = 'chc' | 'westcoast' | 'glacier' | 'wanaka' | 'teanau' | 'queenstown' | 'mtcook' | 'tekapo';
export type Currency = 'NZD' | 'TWD' | 'SGD';
/** Rough part of day, used when the itinerary has no exact time. */
export type Period = '上午' | '下午' | '晚上';

/** Each traveller is one of these in the drawings. */
export type Animal = 'giraffe' | 'bunny' | 'bear' | 'mouse' | 'sheep';
export interface Member { id: MemberId; name: string; animal: Animal; color: string }

export interface PlaceImage { src: string; author: string; license: string; sourceUrl: string; /** Shows the kind of thing, not this very place. */ illustrative?: true; /** What it shows, when that is the surroundings and not the place itself. */ shows?: string }

/** Outlines to draw routes on without any network: rings of lng, lat, lng, lat… */
export interface Basemap { credit: string; land: number[][]; lakes: number[][] }

/** What a restaurant's drawing shows when there is no photo of the place itself. */
export type FoodArt = 'burger' | 'pie' | 'pizza' | 'sandwich' | 'cafe' | 'brunch' | 'bakery' | 'icecream' | 'fish' | 'meat' | 'steak' | 'bowl' | 'beer' | 'market';

export interface Dish { /** As printed on the menu, to point at when ordering. */ name: string; zh: string; why: string; price?: string }

export interface Menu {
  dishes: Dish[];
  art: FoodArt;
  /** What the picks rest on, in words the reader can judge. */
  source: string;
  sourceUrl?: string;
  /** Date the dishes, prices and hours were looked up. */
  checked: string;
  hours?: string;
  booking?: string;
  /** Weekdays it is shut, 0 = Sunday. */
  closedOn?: number[];
}

export interface Place {
  id: PlaceId;
  kind: 'spot' | 'food' | 'stay' | 'transport' | 'shop';
  name: string;
  nameEn: string;
  region: RegionId;
  lat: number;
  lng: number;
  mapsQuery: string;
  summary?: string;
  /** Google's score, where it was read and when (YYYY-MM-DD). */
  rating?: { score: number; count: number; source: string; checked: string };
  tags?: string[];
  highlights?: string[];
  funFact?: string;
  longIntro?: string;
  images?: PlaceImage[];
  /** Stands in for a sight nobody has published an open photo of. */
  drawing?: 'glowworm';
  menu?: Menu;
  weatherUrl?: string;
}

export interface ActivitySlot { id: string; dayId: DayId; time: string; label: string; provider?: string; /** Overrides the activity's own `alternative`. */ alternative?: string }

export interface Activity {
  id: ActivityId;
  name: string;
  placeId: PlaceId;
  weatherDependent: boolean;
  slots: ActivitySlot[];
  participants?: MemberId[];
  tentative?: boolean;
  /** What non-participants do instead. */
  alternative?: string;
}

export interface DayItem {
  time?: string;
  period?: Period;
  label: string;
  placeId?: PlaceId;
  activityId?: ActivityId;
  /** Which slot of the activity this item stands for. */
  slotId?: string;
  tentative?: boolean;
  participants?: MemberId[];
  note?: string;
}

/** The drawing on a day's diary cover. */
export type CoverArt = 'van' | 'glacier' | 'tree' | 'parachute' | 'glowworm' | 'gondola' | 'raft' | 'leaves' | 'peak' | 'church' | 'plane' | 'practice';

export interface Day {
  id: DayId;
  cover?: CoverArt;
  date: string;
  title: string;
  driveHours?: number;
  driveKm?: number;
  weatherUrl?: string;
  items: DayItem[];
  backups: PlaceId[];
  food: PlaceId[];
  stayId?: StayId;
  routeStops: PlaceId[];
  diaryCloseTime?: string;
  note?: string;
}

export interface Stay {
  id: StayId;
  placeId: PlaceId;
  city: string;
  dayIds: DayId[];
  checkIn: string;
  checkOut: string;
  platform: string;
  bedrooms?: number;
  status: 'booked' | 'pending';
  note?: string;
  title?: string;
  subtitle?: string;
  summary?: string;
  address?: string;
}

export interface FlightLeg { flightNo: string; from: string; to: string; depart: string; arrive: string; note?: string }

export interface FlightGroup {
  id: string;
  label: string;
  memberIds: MemberId[];
  outbound: FlightLeg[];
  inbound: FlightLeg[];
}

export interface CarRental {
  company: string;
  model: string;
  pickup: string;
  dropoff: string;
  placeId: PlaceId;
  insurance: string;
  documents: string;
  status: 'booked' | 'pending';
}

export interface EmergencyContact { label: string; phone: string; note: string }

export interface Trip {
  id: string;
  title: string;
  /** Country name in English, printed on stamps. */
  countryEn: string;
  /** Hello, the local way. */
  greeting: string;
  timeZone: string;
  startDate: string;
  endDate: string;
  invitePrefix: string;
  currencies: Currency[];
  members: Member[];
  days: Day[];
  places: Record<PlaceId, Place>;
  stays: Record<StayId, Stay>;
  activities: Record<ActivityId, Activity>;
  flights: FlightGroup[];
  car: CarRental;
  drivingRules: string[];
  basemap?: Basemap;
  /** Roads between stops, keyed by the two place ids in alphabetical order: lng, lat, lng, lat… from the first to the second. */
  roads?: Record<string, number[]>;
  emergency: EmergencyContact[];
  /** Name of the book series the daily diaries make up. */
  diarySeries?: string;
}
