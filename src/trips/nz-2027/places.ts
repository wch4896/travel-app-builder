import type { Place, RegionId } from '../types';
import { placeContent } from './content';
import { images } from './images';
import { officialPhotos } from './officialPhotos';
import { intros } from './intros';
import { menus } from './menus';
import { ratings, RATINGS_CHECKED } from './ratings';

type Extra = Partial<Pick<Place, 'weatherUrl' | 'drawing'>>;

function place(
  id: string,
  kind: Place['kind'],
  name: string,
  nameEn: string,
  region: RegionId,
  lat: number,
  lng: number,
  mapsQuery: string,
  extra: Extra = {},
): Place {
  return { id, kind, name, nameEn, region, lat, lng, mapsQuery, ...extra };
}

const food = (id: string, name: string, nameEn: string, region: RegionId, lat: number, lng: number) =>
  place(id, 'food', name, nameEn, region, lat, lng, nameEn);

const list: Place[] = [
  // ---- Christchurch ----
  place('chc-airport', 'transport', '基督城國際機場', 'Christchurch International Airport', 'chc', -43.4895, 172.5323, 'Christchurch Airport'),
  place('snap-rentals', 'transport', 'Snap Rentals 機場門市', 'Snap Rentals Christchurch Airport', 'chc', -43.4741, 172.5570, '170 Orchard Road, Harewood, Christchurch'),
  place('chc-supermarket', 'shop', '基督城超市採買', "Pak'nSave Riccarton", 'chc', -43.5309, 172.5927, "Pak'nSave Riccarton Christchurch"),
  place('chc-city', 'spot', '基督城市區', 'Christchurch Central City', 'chc', -43.5321, 172.6362, 'Christchurch Central City'),
  place('avon-punting', 'spot', '雅芳河撐篙船', 'Punting on the Avon', 'chc', -43.5306, 172.6268, 'Punting on the Avon Christchurch'),
  place('chc-botanic', 'spot', '基督城植物園', 'Christchurch Botanic Gardens', 'chc', -43.5308, 172.6219, 'Christchurch Botanic Gardens'),
  place('cardboard-cathedral', 'spot', '基督城紙教堂', 'Cardboard Cathedral', 'chc', -43.5337, 172.6418, 'Cardboard Cathedral Christchurch'),

  // ---- Arthur's Pass & West Coast ----
  place('arthurs-pass', 'spot', '亞瑟通道 73 號景觀公路', "Arthur's Pass", 'westcoast', -42.9431, 171.5647, "Arthur's Pass Village"),
  place('otira-viaduct', 'spot', '奧蒂拉高架橋觀景台', 'Otira Viaduct Lookout', 'westcoast', -42.8597, 171.5711, 'Otira Viaduct Lookout'),
  place('hokitika', 'spot', '霍基蒂卡小鎮與海灘', 'Hokitika Town & Beach', 'westcoast', -42.7167, 170.9667, 'Hokitika Sign Beach', {
    weatherUrl: 'https://www.metservice.com/towns-cities/locations/hokitika',
  }),
  place('glowworm-dell', 'spot', '霍基蒂卡螢火蟲幽谷', 'Hokitika Glow-worm Dell', 'westcoast', -42.7106, 170.9706, 'Glow Worm Dell Hokitika', { drawing: 'glowworm' }),
  place('hokitika-gorge', 'spot', '霍基蒂卡峽谷', 'Hokitika Gorge', 'westcoast', -42.9564, 171.0099, 'Hokitika Gorge'),

  // ---- Glacier country ----
  place('franz-josef', 'spot', '法蘭茲約瑟夫冰川小鎮', 'Franz Josef Glacier Village', 'glacier', -43.3889, 170.1833, 'Franz Josef Glacier Village', {
    weatherUrl: 'https://www.metservice.com/towns-cities/locations/franz-josef',
  }),
  place('fj-glacier-guides', 'spot', '法蘭茲約瑟夫冰川直升機健行', 'Franz Josef Glacier Guides', 'glacier', -43.3866, 170.1830, 'Franz Josef Glacier Guides'),
  place('lake-matheson', 'spot', '馬瑟森湖', 'Lake Matheson', 'glacier', -43.4427, 169.9665, 'Lake Matheson Walk'),
  place('waiho-hot-tubs', 'spot', '雨林私人浴桶', 'Waiho Hot Tubs', 'glacier', -43.3880, 170.1836, 'Waiho Hot Tubs Franz Josef'),
  place('okarito-boat', 'spot', 'Okarito 生態遊船', 'Okarito Eco Boat Tour', 'glacier', -43.2236, 170.1616, 'Okarito Boat Eco Tours'),
  place('fj-valley-walk', 'spot', '法蘭茲約瑟夫冰川谷步道', 'Franz Josef Glacier Valley Walk', 'glacier', -43.4296, 170.1774, 'Franz Josef Glacier Valley Walk car park'),
  place('wildlife-centre', 'spot', '西海岸奇異鳥館', 'West Coast Wildlife Centre', 'glacier', -43.3885, 170.1826, 'West Coast Wildlife Centre'),
  place('haast-pass', 'spot', '哈斯特隘口與藍池', 'Haast Pass & Blue Pools', 'wanaka', -44.1604, 169.287, 'Blue Pools Track'),

  // ---- Wanaka ----
  place('wanaka', 'spot', '瓦納卡', 'Wanaka', 'wanaka', -44.6943, 169.1321, 'Wanaka', {
    weatherUrl: 'https://www.metservice.com/towns-cities/locations/wanaka',
  }),
  place('albert-town', 'stay', 'Albert Town', 'Albert Town', 'wanaka', -44.6826, 169.1918, 'Albert Town Wanaka'),
  place('skydive-wanaka', 'spot', 'Skydive Wanaka 高空跳傘', 'Skydive Wanaka', 'wanaka', -44.7222, 169.2459, 'Skydive Wanaka'),
  place('that-wanaka-tree', 'spot', '瓦納卡孤獨樹', 'That Wanaka Tree', 'wanaka', -44.6996, 169.1187, 'That Wanaka Tree'),
  place('roys-peak', 'spot', '羅伊峰步道', 'Roys Peak Track', 'wanaka', -44.6849, 169.0805, 'Roys Peak Track Carpark'),
  place('diamond-lake', 'spot', '鑽石湖與洛磯山步道', 'Diamond Lake & Rocky Mountain', 'wanaka', -44.6475, 168.9632, 'Diamond Lake Conservation Area'),
  place('lavender-farm', 'spot', '瓦納卡薰衣草農場', 'Wanaka Lavender Farm', 'wanaka', -44.6823, 169.2032, 'Wanaka Lavender Farm'),
  place('puzzling-world', 'spot', '迷惑世界', 'Puzzling World', 'wanaka', -44.6956, 169.1640, 'Puzzling World Wanaka'),
  place('rippon', 'spot', 'Rippon 湖景酒莊', 'Rippon Vineyard', 'wanaka', -44.7047, 169.0919, 'Rippon Wanaka'),
  place('wanaka-lakefront', 'spot', '瓦納卡湖畔', 'Wanaka Lakefront', 'wanaka', -44.6997, 169.1356, 'Wanaka Lakefront'),

  // ---- Te Anau & Fiordland ----
  place('te-anau', 'spot', '蒂阿瑙', 'Te Anau', 'teanau', -45.4145, 167.7180, 'Te Anau', {
    weatherUrl: 'https://www.metservice.com/towns-cities/locations/te-anau',
  }),
  place('teanau-glowworm', 'spot', '蒂阿瑙螢火蟲洞', 'Te Anau Glowworm Caves (RealNZ)', 'teanau', -45.4159, 167.7187, 'RealNZ Te Anau Visitor Centre'),
  place('teanau-bird', 'spot', '蒂阿瑙鳥類保護區', 'Te Anau Bird Sanctuary', 'teanau', -45.4241, 167.7140, 'Te Anau Bird Sanctuary'),
  place('teanau-lakeside', 'spot', '蒂阿瑙湖畔步道', 'Te Anau Lakeside Walk', 'teanau', -45.4170, 167.7160, 'Te Anau Lakefront'),

  // ---- Queenstown ----
  place('queenstown', 'spot', '皇后鎮', 'Queenstown', 'queenstown', -45.0312, 168.6626, 'Queenstown', {
    weatherUrl: 'https://www.metservice.com/towns-cities/locations/queenstown',
  }),
  place('glenorchy', 'spot', '格倫諾基', 'Glenorchy', 'queenstown', -44.8500, 168.3870, 'Glenorchy'),
  place('dart-river', 'spot', 'Dart River 充氣獨木舟＋噴射快艇', 'Dart River Funyak & Jet', 'queenstown', -44.8507, 168.3867, 'Dart River Adventures Glenorchy'),
  place('qt-waterfront', 'spot', '皇后鎮碼頭', 'Queenstown Waterfront', 'queenstown', -45.0338, 168.6588, 'Steamer Wharf Queenstown'),
  place('nzone', 'spot', 'NZONE 皇后鎮跳傘', 'NZONE Skydive Queenstown', 'queenstown', -45.0329, 168.6601, 'NZONE Skydive Queenstown'),
  place('skyline', 'spot', 'Skyline 纜車與斜坡滑車', 'Skyline Queenstown & Luge', 'queenstown', -45.0315, 168.6503, 'Skyline Queenstown'),
  place('arrowtown', 'spot', '箭鎮', 'Arrowtown', 'queenstown', -44.9425, 168.8356, 'Buckingham Street Arrowtown'),
  place('shotover-jet', 'spot', 'Shotover 峽谷噴射快艇', 'Shotover Jet', 'queenstown', -44.9927, 168.7051, 'Shotover Jet Queenstown'),
  place('onsen', 'spot', 'Onsen 景觀溫泉', 'Onsen Hot Pools', 'queenstown', -44.981, 168.6854, 'Onsen Hot Pools Queenstown'),
  place('ice-bar', 'spot', 'Below Zero 冰吧', 'Below Zero Ice Bar', 'queenstown', -45.0322, 168.6603, 'Below Zero Ice Bar Queenstown'),
  place('cromwell', 'spot', '克倫威爾', 'Cromwell', 'queenstown', -45.0394, 169.1978, 'Cromwell'),

  // ---- Mt Cook & Mackenzie ----
  place('mt-cook-village', 'spot', '庫克山村', 'Aoraki / Mount Cook Village', 'mtcook', -43.7342, 170.0961, 'Aoraki Mount Cook Village', {
    weatherUrl: 'https://www.metservice.com/national-parks/aoraki-mount-cook',
  }),
  place('hooker-valley', 'spot', '胡克谷步道', 'Hooker Valley Track', 'mtcook', -43.7189, 170.0937, 'Hooker Valley track car park'),
  place('tasman-glacier', 'spot', '塔斯曼冰川直升機健行', 'Tasman Glacier Heli Hike', 'mtcook', -43.7348, 170.0977, 'The Helicopter Line Mount Cook'),
  place('hermitage', 'spot', '隱士飯店觀星', 'Big Sky Stargazing, The Hermitage', 'mtcook', -43.7363, 170.0972, 'The Hermitage Hotel Mount Cook'),
  place('glacier-explorers', 'spot', '塔斯曼冰河湖遊船', 'Glacier Explorers', 'mtcook', -43.7363, 170.0972, 'Glacier Explorers Mount Cook'),
  place('kea-point', 'spot', '啄羊鸚鵡步道', 'Kea Point Track', 'mtcook', -43.7280, 170.0898, 'Kea Point Track'),
  place('lake-pukaki', 'spot', '普卡基湖', 'Lake Pukaki', 'mtcook', -44.1800, 170.1500, 'Lake Pukaki Viewpoint'),
  place('twizel', 'stay', '特威澤爾', 'Twizel', 'mtcook', -44.2575, 170.0989, 'Twizel'),
  place('tekapo', 'spot', '特卡波湖', 'Lake Tekapo', 'tekapo', -44.0047, 170.4772, 'Lake Tekapo', {
    weatherUrl: 'https://www.metservice.com/towns-cities/locations/lake-tekapo',
  }),
  place('good-shepherd', 'spot', '好牧羊人教堂', 'Church of the Good Shepherd', 'tekapo', -44.0048, 170.4853, 'Church of the Good Shepherd Lake Tekapo'),
  place('mt-john', 'spot', '約翰山天文台觀星', 'Dark Sky Project, Mt John Observatory', 'tekapo', -43.9864, 170.4646, 'Dark Sky Project Lake Tekapo'),
  place('tekapo-springs', 'spot', '特卡波溫泉', 'Tekapo Springs', 'tekapo', -44.0021, 170.4699, 'Tekapo Springs'),
  place('fairlie', 'stay', '費爾利', 'Fairlie', 'tekapo', -44.0990, 170.8290, 'Fairlie'),

  // ---- Food (dishes and hours in menus.ts) ----
  food('food-fat-pipi', 'Fat Pipi Pizza 海灘披薩', 'Fat Pipi Pizza Hokitika', 'westcoast', -42.7174, 170.9670),
  food('food-hokitika-sandwich', 'Hokitika Sandwich Company 手作三明治', 'Hokitika Sandwich Company', 'westcoast', -42.7178, 170.9681),
  food('food-pedros-lamb', "Pedro's 慢烤羊肩排（外帶）", "Pedro's House of Lamb Christchurch", 'chc', -43.5317, 172.6000),
  food('food-matheson-cafe', 'Matheson Cafe 景觀咖啡館', 'Matheson Cafe', 'glacier', -43.4445, 169.9707),
  food('food-alice-may', 'Alice May 家常餐館', 'Alice May Restaurant Franz Josef', 'glacier', -43.3883, 170.1829),
  food('food-betsey-jane', 'Betsey Jane 餐館（福克斯鎮）', 'Betsey Jane Eatery', 'glacier', -43.464, 170.0143),
  food('food-francescas', "Francesca's 義大利餐廳", "Francesca's Italian Kitchen Wanaka", 'wanaka', -44.6983, 169.1378),
  food('food-kai-whakapai', 'Kai Whakapai 湖畔餐酒館', 'Kai Whakapai Wanaka', 'wanaka', -44.6996, 169.1350),
  food('food-pembroke', 'Pembroke Pâtisserie 法式烘焙', 'Pembroke Patisserie Albert Town', 'wanaka', -44.6826, 169.1925),
  food('food-big-fig', 'Big Fig 慢燉自選盤', 'Big Fig Wanaka', 'wanaka', -44.6987, 169.1372),
  food('food-federal-diner', 'Federal Diner 早午餐', 'Federal Diner Wanaka', 'wanaka', -44.6985, 169.1361),
  food('food-black-peak', 'Black Peak Gelato 手工冰淇淋', 'Black Peak Gelato Wanaka', 'wanaka', -44.6994, 169.1353),
  food('food-miles-better', 'Miles Better Pies 鹿肉派', 'Miles Better Pies Te Anau', 'teanau', -45.4167, 167.7124),
  food('food-fat-duck', 'The Fat Duck 餐酒館', 'The Fat Duck Te Anau', 'teanau', -45.4143, 167.7177),
  food('food-la-toscana', 'La Toscana 披薩', 'La Toscana Te Anau', 'teanau', -45.415, 167.7168),
  food('food-fergburger', 'Fergburger 巨無霸漢堡', 'Fergburger Queenstown', 'queenstown', -45.0318, 168.6588),
  food('food-fergbaker', 'Fergbaker 烘焙坊', 'Fergbaker Queenstown', 'queenstown', -45.0318, 168.6590),
  food('food-mrs-ferg', 'Mrs Ferg 義式冰淇淋', 'Mrs Ferg Gelateria Queenstown', 'queenstown', -45.0334, 168.6596),
  food('food-flame-grill', 'Flame Bar & Grill 炭烤肋排', 'Flame Bar & Grill Queenstown', 'queenstown', -45.0325, 168.6613),
  food('food-bespoke-kitchen', 'Bespoke Kitchen 早午餐', 'Bespoke Kitchen Queenstown', 'queenstown', -45.0302, 168.6576),
  food('food-eriks-fish', "Erik's Fish and Chips 炸魚薯條", "Erik's Fish and Chips Queenstown", 'queenstown', -45.0332, 168.6592),
  food('food-botswana', 'Botswana Butchery 湖畔肉舖', 'Botswana Butchery Queenstown', 'queenstown', -45.0336, 168.6604),
  food('food-patagonia', 'Patagonia Chocolates 巧克力', 'Patagonia Chocolates Queenstown', 'queenstown', -45.0336, 168.6598),
  food('food-provisions', 'Provisions 箭鎮老屋咖啡館', 'Provisions of Arrowtown', 'queenstown', -44.9378, 168.8300),
  food('food-high-country-salmon', 'High Country Salmon 鮭魚農場', 'High Country Salmon Twizel', 'mtcook', -44.2911, 170.0845),
  food('food-hermitage-resto', 'Hermitage Panorama 景觀餐廳', 'Panorama Room The Hermitage', 'mtcook', -43.7363, 170.0972),
  food('food-old-mountaineers', 'Old Mountaineers Cafe', "The Old Mountaineers' Cafe Mount Cook", 'mtcook', -43.7347, 170.0966),
  food('food-twizel-bakery', '特威澤爾烘焙咖啡館', 'Twizel Bakery Cafe', 'mtcook', -44.2573, 170.0983),
  food('food-dark-sky-diner', 'Dark Sky Diner 觀星餐廳', 'Dark Sky Diner Lake Tekapo', 'tekapo', -44.0044, 170.4766),
  food('food-kohan', 'Kohan 湖畔日式料理', 'Kohan Restaurant Lake Tekapo', 'tekapo', -44.0045, 170.4781),
  food('food-astro-cafe', 'Astro Cafe 天文台咖啡', 'Astro Cafe Mt John', 'tekapo', -43.9864, 170.4646),
  food('food-fairlie-pie', 'Fairlie Bakehouse 肉派', 'Fairlie Bakehouse', 'tekapo', -44.0985, 170.8279),
  food('food-riverside-market', 'Riverside Market 河畔市集', 'Riverside Market Christchurch', 'chc', -43.5340, 172.6327),
  food('food-c1-espresso', 'C1 Espresso 飛天漢堡', 'C1 Espresso Christchurch', 'chc', -43.5357, 172.6381),
];

function withContent(p: Place): Place {
  const photos = [...(officialPhotos[p.id] ?? []), ...(images[p.id] ?? [])];
  const score = ratings[p.id];
  const rating = score && { score: score[0], count: score[1], source: 'Wanderlog', checked: RATINGS_CHECKED };
  return { ...p, ...(rating ? { rating } : {}), ...placeContent[p.id], ...intros[p.id], ...(photos.length ? { images: photos } : {}), ...menus[p.id] };
}

export const places: Record<string, Place> = Object.fromEntries(list.map((p) => [p.id, withContent(p)]));
