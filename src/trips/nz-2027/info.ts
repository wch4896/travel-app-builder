import type { CarRental, EmergencyContact, FlightGroup, Member } from '../types';

export const members: Member[] = [
  { id: 'paul', name: 'Paul', emoji: '🧭', color: '#FF9000' },
  { id: 'misky', name: 'Misky', emoji: '🌸', color: '#E4577A' },
  { id: 'mason', name: 'Mason', emoji: '🏔️', color: '#2F80ED' },
  { id: 'mickey', name: 'Mickey', emoji: '🐭', color: '#27AE60' },
  { id: 'charlie', name: 'Charlie', emoji: '🐑', color: '#8E5CD9' },
];

const toChc = { flightNo: 'NZ063', from: 'SIN 新加坡樟宜 T3', to: 'CHC 基督城', depart: '3/26 00:30', arrive: '3/26 15:25', note: '直飛 · 波音 787-9 · 五人同班' };
const homeViaAkl = [
  { flightNo: 'NZ574', from: 'CHC 基督城', to: 'AKL 奧克蘭', depart: '4/5 20:10', arrive: '4/5 21:30', note: '奧克蘭轉機 2h20m，行李直掛（奧克蘭時刻為推算，請核對電子機票）' },
  { flightNo: 'NZ282', from: 'AKL 奧克蘭', to: 'SIN 新加坡 T3', depart: '4/5 23:50', arrive: '4/6 06:45' },
];

export const flights: FlightGroup[] = [
  {
    id: 'sin',
    label: '新加坡出發',
    memberIds: members.map((m) => m.id),
    outbound: [toChc],
    inbound: homeViaAkl,
    baggage: '每人託運 2 件（每件 ≤ 23kg）＋ 手提 7kg',
  },
];

export const car: CarRental = {
  company: 'Snap Rentals',
  model: 'Mitsubishi Delica（透過 Planit 預訂）',
  pickup: '3/26 落地後到機場門市，17:30 前',
  dropoff: '4/5 16:30 機場門市，17:30 前',
  placeId: 'snap-rentals',
  insurance: '方案待確認。基本只含有限保障，零自負額要加購 Simply Better Cover',
  documents: '台灣駕照正本＋國際駕照，第二駕駛需登記',
  status: 'booked',
};

export const drivingRules: string[] = [
  '靠左行駛：駕駛人永遠靠近道路中線，轉彎不要切到對向車道。',
  '圓環讓右：進圓環前禮讓右側來車，順時針方向繞行。',
  '單線橋（One-lane Bridge）：看到紅色小箭頭的一方要停車，禮讓對向的大箭頭。',
  '山路與碎石路放慢速度，Kea 鸚鵡會咬車子，不要餵食。',
];

export const emergency: EmergencyContact[] = [
  { label: '紐西蘭緊急電話（警察、救護、消防）', phone: '111', note: '全天候免付費' },
  { label: '非緊急警政專線', phone: '105', note: '輕微事故、失物詢問' },
  { label: '租車公司 Snap Rentals', phone: '+6492752438', note: '班機延誤、趕不上 17:30 取車，或車子有狀況' },
  { label: '駐紐西蘭台北經濟文化辦事處（威靈頓）急難救助', phone: '+64274495300', note: '護照遺失、緊急領務' },
  { label: '駐奧克蘭台北經濟文化辦事處急難救助', phone: '+64272712700', note: '奧克蘭轉機時的急難' },
  { label: '外交部旅外國人急難救助專線', phone: '+886800085095', note: '24 小時中文接聽' },
];
