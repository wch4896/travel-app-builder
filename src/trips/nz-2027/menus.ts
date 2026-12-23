import type { Dish, Menu, Place } from '../types';

// Checked 2026-12-23. Dish names and prices come from each restaurant's own menu where `source` says so;
// otherwise from travel guides and diners' reviews. Prices are NZ$ on that date.
const CHECKED = '2026-12-23';
const OFFICIAL = '官方菜單';
const REVIEWS = '旅遊指南與食客評論';
const BOTH = '官方菜單，加上食客評論';

type Entry = { summary: string; tags: string[]; menu: Menu };

const d = (name: string, zh: string, why: string, price?: string): Dish => ({ name, zh, why, ...(price ? { price } : {}) });
const SUN = 0, MON = 1, TUE = 2, WED = 3;

export const menus: Record<Place['id'], Entry> = {
  // ---- Hokitika ----
  'food-fat-pipi': {
    summary: '海灘旁的手工薄皮披薩店，有面海的戶外座位。第一晚抵達得晚，先打電話點好再去拿最穩。',
    tags: ['披薩'],
    menu: {
      art: 'pizza', source: OFFICIAL, sourceUrl: 'https://www.fatpipipizza.co.nz/menus.html', checked: CHECKED, closedOn: [TUE, WED],
      hours: '晚餐大約 17:00–20:00，各平台寫的時間不一致', booking: '出發前先打 03 755 6373',
      dishes: [
        d('Whitebait Pizza', '銀魚披薩', '西海岸才有的吃法：銀魚拌蛋液鋪在蒜香奶油餅底上，擠檸檬吃。有貨才做', '$35'),
        d('Mexi', '牛肉培根辣味披薩', '自製塔可醬加墨西哥辣椒和酸奶油，重口味的人選這個', '$28.5 起'),
        d("Chicken Lick'in", '煙燻雞肉佐杏桃醬', '奶油乳酪加杏桃醬，鹹甜口味，不吃辣也適合', '$28.5 起'),
        d('Dessert Pizza', '蘋果焦糖奶酥甜披薩', '超薄餅皮配冰淇淋，五個人分一份剛好', '$20'),
      ],
    },
  },
  'food-hokitika-sandwich': {
    summary: '現切現做的厚三明治店，只開中午幾個小時。D2 早上離開霍基蒂卡前去買，帶在路上吃。',
    tags: ['三明治'],
    menu: {
      art: 'sandwich', source: REVIEWS, checked: CHECKED, closedOn: [SUN, MON], hours: '週二到週六 10:00–14:00', booking: '常要排 20 分鐘，賣完就關',
      dishes: [
        d('The Coaster', '招牌三明治', '西海岸人自稱 Coaster，拿來命名的招牌，第一次來先點它'),
        d('The French', '火腿與布里乳酪', '料單純，最吃得出麵包和火腿的品質'),
        d('The Italian', '義式三明治', '和上面兩款一起被食客提到最多，三款各買一個分著吃'),
      ],
    },
  },
  'food-pedros-lamb': {
    summary: '只賣一樣東西：慢烤整塊羊肩，一份附焗烤馬鈴薯，外帶。五個人可以帶一份到民宿當晚餐。',
    tags: ['烤羊肩'],
    menu: {
      art: 'meat', source: BOTH, sourceUrl: 'https://www.pedros.co.nz/our-lamb', checked: CHECKED,
      hours: '大約 16:00–20:00，出發前確認耶穌受難日有沒有開', booking: '先打 0800 69 5262 預訂',
      dishes: [
        d('Whole Lamb Shoulder', '迷迭香大蒜慢烤羊肩', '外銷等級的整塊羊肩烤到用叉子就能撥開，分量夠多人分'),
        d('Scalloped Potatoes', '焗烤馬鈴薯', '跟著羊肩一起附，吸滿肉汁，不用另外點配菜'),
      ],
    },
  },
  // ---- Glacier country ----
  'food-matheson-cafe': {
    summary: '在馬瑟森湖步道入口，天氣好時座位正對庫克山。走湖前後吃都順路。',
    tags: ['山景咖啡館'],
    menu: {
      art: 'cafe', source: REVIEWS, checked: CHECKED, hours: '早上 8:00 起，晚餐供應到三月底',
      dishes: [
        d('Merino Lamb Burger', '美麗諾羊肉漢堡', 'Lonely Planet 點名的一道，走完湖吃分量剛好'),
        d('Bratwurst Breakfast', '德式香腸早餐', '清晨來拍倒影，拍完回來正好吃熱的'),
        d('Brisket Bagel', '牛胸肉貝果', '拿著就能吃，趕時間選這個'),
        d('Carrot Cake', '胡蘿蔔蛋糕', '食客常提到的甜點，配咖啡看山'),
      ],
    },
  },
  'food-alice-may': {
    summary: '法蘭茲約瑟夫鎮上的家庭式餐館，做傳統紐西蘭家常菜，院子看得到山。（原本推薦的 SnakeBite 官網說暫停營業，換成這間。）',
    tags: ['紐西蘭家常菜'],
    menu: {
      art: 'meat', source: REVIEWS, sourceUrl: 'https://westcoast.co.nz/visit/operators/alice-may-restaurant', checked: CHECKED, hours: '約 16:30–20:30，夏季可能中午就開',
      dishes: [
        d('Seafood Chowder', '海鮮濃湯', '最多人稱讚的一道，從冰川下來先喝熱的'),
        d('Lamb Shank', '燉羊膝', '走了一下午，要吃飽就點它'),
        d('Beef Cheek', '燉牛頰', '燉到軟爛，不想吃羊的人選這個'),
      ],
    },
  },
  'food-betsey-jane': {
    summary: '在福克斯冰川鎮，不是法蘭茲約瑟夫。看完馬瑟森湖順路吃，吃完再開 30 分鐘回民宿。',
    tags: ['在福克斯鎮'],
    menu: {
      art: 'fish', source: REVIEWS, checked: CHECKED, booking: '不收訂位，早點到',
      dishes: [
        d('Blue Cod', '藍鱈魚', '南島的代表魚，肉細刺少'),
        d('Venison', '鹿肉', '西海岸常見的在地肉，腥味比羊淡'),
        d('Ribeye', '肋眼牛排', '不想冒險的人點這個'),
      ],
    },
  },
  // ---- Wanaka ----
  'food-francescas': {
    summary: '瓦納卡湖邊的義大利餐廳，柴燒披薩和手工麵都是現做。復活節連假會客滿，晚餐要先訂。',
    tags: ['義大利菜'],
    menu: {
      art: 'pizza', source: REVIEWS, sourceUrl: 'https://fransitalian.co.nz', checked: CHECKED, hours: '午餐 12:00–15:00，晚餐 17:00 起', booking: '03 443 5599，晚餐務必先訂',
      dishes: [
        d('Polenta Fries', '松露玉米糕薯條', '幾乎每桌都有，外脆內軟，五個人點兩份'),
        d('Tartufo Pizza', '松露披薩', '柴燒餅皮帶焦香，米其林指南也提到'),
        d('Gnocchi with Beef Cheeks', '燉牛頰麵疙瘩', '想吃主食又想吃肉，一道解決'),
        d('Tiramisu', '提拉米蘇', '店家自己也拿來招牌的收尾'),
      ],
    },
  },
  'food-kai-whakapai': {
    summary: '湖邊街角的餐酒館，16 支在地精釀每天換。不想正式吃一頓，來這裡曬太陽最好。',
    tags: ['湖景啤酒'],
    menu: {
      art: 'beer', source: OFFICIAL, sourceUrl: 'https://kaiwhakapai.nz', checked: CHECKED, hours: '每天營業，早餐到晚餐',
      dishes: [
        d('Salmon Pizza', '熱燻鮭魚披薩', '用醃檸檬和蒔蘿奶油，清爽不膩，配啤酒', '$33'),
        d('Beef & Haze Burger', '煙燻高達乳酪牛肉堡', '有培根和焦糖洋蔥，健行後吃的那種', '$30'),
        d('Teriyaki Pork Belly', '照燒脆皮豬五花', '配烤鳳梨沙拉，酸甜解膩', '$34'),
        d('Brisket Loaded Fries', '手撕牛胸薯條', '大家圍著喝酒時分著吃', '$22'),
      ],
    },
  },
  'food-big-fig': {
    summary: '選盤子大小，再指玻璃櫃裡要哪幾樣慢燉菜和沙拉，馬上能吃。菜色每天換。',
    tags: ['慢燉自選盤'],
    menu: {
      art: 'bowl', source: OFFICIAL, sourceUrl: 'https://bigfig.co.nz/big-fig-menu', checked: CHECKED, hours: '每天 8:00–20:30', booking: '不收訂位，但上菜快',
      dishes: [
        d('Beef Cheeks', '石榴紅椒慢燉牛頰', '官方菜單排第一道的肉，不是每天有，看到就拿'),
        d('Lamb & Beef Meatballs', '番茄燉羊牛肉丸', '酸甜帶一點辣，最下飯'),
        d('Chicken Tagine', '橄欖醃檸檬燉雞', '摩洛哥口味，在別間吃不到'),
        d('Medium Plate', '中盤', '可以混搭一肉兩菜，一個人吃剛好', '$25'),
      ],
    },
  },
  'food-pembroke': {
    summary: '就在 Albert Town 民宿附近的法式烘焙坊，跳傘那天早上順路買。2023 年拿過最佳法式烘焙坊的人氣獎。',
    tags: ['法式烘焙'],
    menu: {
      art: 'bakery', source: REVIEWS, checked: CHECKED, hours: '平日 7:30–14:00，週末 8:00–14:00',
      dishes: [
        d('Custard Square', '卡士達千層方塊', '紐西蘭經典甜點，這間用法式酥皮做'),
        d('Almond Croissant', '杏仁可頌', '下午兩點就關門，要吃就早點去'),
        d('Pie', '鹹派', '可以帶去羅伊峰當午餐'),
      ],
    },
  },
  'food-federal-diner': {
    summary: '藏在巷子裡的早午餐店，用有機蛋和自家菜園的菜。只收現場候位。',
    tags: ['早午餐'],
    menu: {
      art: 'brunch', source: OFFICIAL, sourceUrl: 'https://www.federaldiner.co.nz/wanaka-restaurant-menu-cafe-options/', checked: CHECKED, hours: '每天 7:00–15:00', booking: '不收訂位',
      dishes: [
        d('Cheese Scone', '起司司康', '自稱瓦納卡最好的司康，帶一個路上吃也行', '$7.5'),
        d('Comfort Kedgeree', '煙燻魚咖哩飯', '官網評論裡被點名最多，溫和的印度香料配水波蛋', '$29'),
        d('Sugar Load', '布里歐法式吐司', '草莓、開心果和檸檬糖漿，兩個人分剛好', '$25'),
        d('The Whole Shibang', '全套大早餐', '蛋、香腸、培根、薯塊都有，健行前吃這個', '$32'),
      ],
    },
  },
  'food-black-peak': {
    summary: '有八十多種配方輪流做，每天櫃上口味不同，看到想吃的別等明天。',
    tags: ['冰淇淋'],
    menu: {
      art: 'icecream', source: BOTH, checked: CHECKED, hours: '大約 11:00–18:00',
      dishes: [
        d('Salted Caramel', '海鹽焦糖', '食客提到最多次的口味'),
        d('Plum Sorbet', '中奧塔哥李子雪酪', '用當地水果做，不含奶，爬山後很解渴'),
        d('Feijoa Sorbet', '費約果雪酪', '三、四月正是產季，臺灣幾乎吃不到'),
      ],
    },
  },
  // ---- Te Anau ----
  'food-miles-better': {
    summary: '湖邊的外帶肉派小店，買了坐湖畔吃。通常下午三點左右就收，到鎮上晚了就留到隔天早上。',
    tags: ['肉派'],
    menu: {
      art: 'pie', source: REVIEWS, checked: CHECKED, hours: '大約到 15:00，天冷會提早',
      dishes: [
        d('Venison Pie', '鹿肉派', '峽灣區產鹿，這是來這裡吃派的理由'),
        d('Lamb & Mint Pie', '薄荷羊肉派', '紐西蘭人從小吃到大的搭配'),
        d('Steak Pie', '牛肉派', '最不會出錯的口味'),
      ],
    },
  },
  'food-la-toscana': {
    summary: '從 1990 年開到現在的披薩和義大利麵店，分量大，價格平實。（原本推薦的 Paradiso 多處顯示已停業，換成這間。）',
    tags: ['披薩與義大利麵'],
    menu: {
      art: 'pizza', source: REVIEWS, checked: CHECKED, hours: '約 17:30–21:00，中午不一定開', booking: '旺季先訂位，或線上點外帶',
      dishes: [
        d('Pizza', '薄皮披薩', '當地旅遊網誌說是南地區最好的披薩，五個人點三種分著吃'),
        d('Tiramisu', '自製提拉米蘇', '同一篇特別推薦的甜點'),
        d('Cheesecake', '自製起司蛋糕', '老闆的拿手甜點，每天口味不同'),
      ],
    },
  },
  'food-fat-duck': {
    summary: '2025 年 Hospitality NZ 全國最佳 gastropub，蒂阿瑙最好的一餐。但我們住的那晚是星期二，公休。',
    tags: ['餐酒館'],
    menu: {
      art: 'meat', source: OFFICIAL, sourceUrl: 'https://www.thefatduck.co.nz/dinner-menu/', checked: CHECKED, closedOn: [MON, TUE], hours: '週三到週日 17:00 起',
      dishes: [
        d('Duck Wontons', '手撕鴨肉餛飩', '菜單上自己寫「出名」的一道', '$26.5'),
        d('Lumina Lamb', '慢燉羊肩', '食材全來自南地區，配焗烤馬鈴薯和胡椒醬', '$56.5'),
        d('Twice Cooked Pork Belly', '兩次烹調豬五花', '先燉再烤，皮脆肉軟', '$45'),
      ],
    },
  },
  // ---- Queenstown ----
  'food-fergburger': {
    summary: '皇后鎮最有名的漢堡店，一個就能吃飽。中午常排 30–45 分鐘，先打電話點，從取餐口拿就不用排。',
    tags: ['漢堡'],
    menu: {
      art: 'burger', source: OFFICIAL, sourceUrl: 'https://fergburger.com', checked: CHECKED, hours: '每天 7:00–凌晨 2:30', booking: '先打電話點，走取餐口',
      dishes: [
        d('Sweet Bambi', '峽灣野生鹿肉堡', '配布里乳酪和波森莓醬，別的地方很難吃到鹿肉漢堡', '$19.5'),
        d('Tropical Swine', '培根起司鳳梨牛肉堡', '鹹甜都有，是食客最常推薦的牛肉款', '$20.9'),
        d('Chief Wiggum', '慢烤豬五花堡', '裡面夾一塊薯餅，不吃牛的人選這個', '$20.9'),
        d('The Codfather', '藍鱈魚堡', '南岸藍鱈配自製蒔蘿塔塔醬', '$21.9'),
        d('Hand-Cut Onion Rings', '手切洋蔥圈', '配蒜味美乃滋，五個人分兩份', '$10.5'),
      ],
    },
  },
  'food-fergbaker': {
    summary: 'Fergburger 隔壁的烘焙坊，隊伍短很多。去格倫諾基那天清早買派和三明治當午餐。',
    tags: ['派與麵包'],
    menu: {
      art: 'pie', source: BOTH, sourceUrl: 'https://fergburger.com', checked: CHECKED, hours: '每天 6:00–凌晨 2:00',
      dishes: [
        d('Pork Belly Pie', '豬五花派', '蘋果芥末醬解膩，美食評論點名的口味', '$8.9'),
        d('Venison & Portobello Pie', '紅酒燉鹿肉蘑菇派', '用峽灣區的鹿肩肉，比外面吃便宜很多', '$8.9'),
        d('Lamb Kumara & Horopito Pie', '羊肉地瓜派', '加了毛利香料 horopito，只有紐西蘭有', '$8.9'),
        d('Almond Croissant', '杏仁可頌', '早餐來一個，六點就開', '$6.2'),
      ],
    },
  },
  'food-mrs-ferg': {
    summary: '同一家開的義式冰淇淋店，可以先試吃。吃完漢堡走幾步就到。',
    tags: ['冰淇淋'],
    menu: {
      art: 'icecream', source: BOTH, sourceUrl: 'https://fergburger.com', checked: CHECKED, hours: 'Shotover St 店 6:00–23:00，Beach St 店 7:00–23:00',
      dishes: [
        d('Hazelnut', '榛果', '食客評價最好的一款'),
        d('Hokey Pokey', '蜂巢糖香草', '紐西蘭國民口味，第一次來一定要試'),
        d('Black Doris Plum Pie', '黑李派', '用紐西蘭的 Black Doris 李子，別處少見'),
        d('Passionfruit Sorbet', '百香果雪酪', '不含奶，酸得很清爽'),
      ],
    },
  },
  'food-eriks-fish': {
    summary: '全店無麩質的炸魚薯條，拿到湖邊吃。划船那天晚上懶得坐餐廳就吃這個。',
    tags: ['炸魚薯條'],
    menu: {
      art: 'fish', source: BOTH, sourceUrl: 'https://www.eriks.nz/menu/', checked: CHECKED, hours: '每天 11:30–20:30',
      dishes: [
        d('Blue Cod', '藍鱈魚', '南島最好的炸魚用魚，貴一點、塊頭小一點，但值得', '$18.5'),
        d('Hoki & Chips', '無鬚鱈配薯條套餐', '便宜又飽，食量大的人點這個', '$16'),
        d("Erik's Homemade Chips", '帶皮手切薯條', '比一般薯條多兩塊半，外脆內鬆', '$9.5'),
        d('Deep Fried Kiwifruit', '炸奇異果', '聽起來怪，卻是店裡最出名的甜點', '$5.5'),
      ],
    },
  },
  'food-botswana': {
    summary: '湖邊老屋裡的牛排館，全程最貴的一餐。想慶祝就選這間，先打電話訂位。',
    tags: ['高級牛排'],
    menu: {
      art: 'steak', source: OFFICIAL, sourceUrl: 'https://botswanabutchery.nz/queenstown/menus/', checked: CHECKED, hours: '每天 11:00–23:00', booking: '03 442 6994，線上訂位目前停用',
      dishes: [
        d('1.2kg Lamb Shoulder', '慢烤整塊羊肩', '中奧塔哥 Lumina 羊，三四個人分，平均下來比單點划算', '$139.95'),
        d('Fiordland Venison Loin', '峽灣鹿里肌', '配地瓜太妃泥，在地食材的代表', '$59.95'),
        d('Botswana Peking Duck', '餅皮鴨肉捲', '前菜，五個人先分一份', '$35.95'),
        d('Dry Aged Ribeye 500g', '帶骨乾式熟成肋眼', '兩個人分，牛肉味最濃', '$98.95'),
      ],
    },
  },
  'food-flame-grill': {
    summary: '碼頭二樓的炭烤餐廳，看得到湖。用南非式的醬邊烤邊刷，肋排是招牌。',
    tags: ['炭烤肋排'],
    menu: {
      art: 'steak', source: OFFICIAL, sourceUrl: 'https://www.flamegrill.co.nz/menu', checked: CHECKED, hours: '每天 12:00 起，最後訂位 21:45', booking: '訂位時說要陽台座位',
      dishes: [
        d('Flame Ribs, Full Rack', '招牌炭烤豬肋排', '菜單標明的招牌，附薯條；吃不完點半份 $43.5', '$59'),
        d("Flame's Feast", '多人分享餐', '肋眼、羊肉串、烤雞、肋排都有，五個人最省事', '$85／人'),
        d('Mozambique Prawns', '莫三比克辣蝦', '鐵板滋滋上桌，配迷迭香飯', '$28.5'),
        d('Cheese Balls', '現烤起司球', '等主菜時先吃，便宜又熱', '$8.5'),
      ],
    },
  },
  'food-bespoke-kitchen': {
    summary: '在天空纜車站附近的早午餐店，擺盤漂亮，素食和無麩質選擇多。彈性日睡晚一點來吃。',
    tags: ['早午餐'],
    menu: {
      art: 'brunch', source: OFFICIAL, sourceUrl: 'https://www.bespokekitchen.nz/menu', checked: CHECKED, hours: '每天 7:30–14:00',
      dishes: [
        d('Eggs Benedict', '班尼迪克蛋', '用蘋果酒做荷蘭醬，比一般清爽', '$30'),
        d('Vegan Benedict', '馬鈴薯煎餅班尼迪克', '麩質和奶蛋都不能吃也點得到，配芝麻脆豆腐', '$32'),
        d('Okonomiyaki Waffle', '大阪燒鬆餅', '把大阪燒做成鬆餅，別間沒有', '$29'),
        d('Chilli Scramble Roti', '辣醬炒蛋捲餅', '想吃有味道的早餐就點它', '$29'),
      ],
    },
  },
  'food-provisions': {
    summary: '箭鎮老礦工小屋改的咖啡館，院子裡秋葉正黃。去賞楓那天中午吃，廚房只到下午三點。（原本推薦的 The Chop Shop 已停業，換成這間。）',
    tags: ['早午餐'],
    menu: {
      art: 'brunch', source: OFFICIAL, sourceUrl: 'https://provisionsofarrowtown.co.nz/provisions-menu', checked: CHECKED, hours: '每天 8:00–16:00，廚房到 15:00', booking: '03 442 0714',
      dishes: [
        d('Sticky Bun', '焦糖肉桂捲', '很多人專程為它跑一趟箭鎮，賣完就沒了，一到先點'),
        d('Provisions Miners Burger', '礦工和牛堡', '官網主打的一道，和牛配煙燻切達和松露美乃滋', '$30'),
        d('Brisket On Toast', '慢燉牛胸吐司', '配水波蛋和辣根奶油，想吃飽就點它', '$32'),
        d('Buttermilk Waffle', '香蕉培根鬆餅', '味噌焦糖又甜又鹹，兩人分剛好', '$28'),
      ],
    },
  },
  'food-patagonia': {
    summary: '湖邊的巧克力和冰淇淋店，開到晚上九點。晚餐後散步過來。',
    tags: ['熱巧克力'],
    menu: {
      art: 'icecream', source: REVIEWS, checked: CHECKED, hours: '每天 9:00–21:00',
      dishes: [
        d('Hot Chocolate', '熱巧克力', '招牌，濃得像在喝融化的巧克力，湖邊晚上冷正好喝'),
        d('Churros', '吉拿棒', '現炸，沾巧克力醬吃'),
        d('Ice Cream', '巧克力冰淇淋', '本業是巧克力，就選巧克力口味'),
      ],
    },
  },
  // ---- Mt Cook & Mackenzie ----
  'food-high-country-salmon': {
    summary: '浮在水上的鮭魚養殖場，餐廳現在叫 Logans。可以免費餵魚，也能只買生魚片外帶。',
    tags: ['現撈鮭魚'],
    menu: {
      art: 'fish', source: OFFICIAL, sourceUrl: 'https://highcountrysalmon.co.nz/pages/cafe-menus', checked: CHECKED, hours: '每天 9:00–20:00，魚店到 19:00', booking: '不用訂位，人多時要等 40 分鐘',
      dishes: [
        d('Salmon Sashimi', '現切鮭魚生魚片', '每天現撈現切，10 點開始賣，賣完為止；225g 給兩人配飯', '$37'),
        d('Shake Aburi Roll', '炙燒鮭魚壽司捲', '不敢吃全生的人可以點這個', '$36'),
        d('Smoked Salmon Bruschetta', '冷熱燻鮭魚麵包', '一次吃到兩種煙燻和鮭魚抹醬', '$28'),
        d('Ultimate Salmon Platter', '鮭魚大拼盤', '四種做法一次吃齊，五個人當下午茶分', '$80'),
      ],
    },
  },
  'food-old-mountaineers': {
    summary: '庫克山村裡的老山屋餐館，窗外就是山。走完胡克谷回來坐下來吃熱的。',
    tags: ['山屋餐館'],
    menu: {
      art: 'brunch', source: REVIEWS, checked: CHECKED, closedOn: [MON, TUE], hours: '營業時間隨季節變，村裡選擇少，去前先確認',
      dishes: [
        d("Mountaineers' Breakfast", '登山客早餐', '全天供應，下午走完步道也點得到'),
        d('Seafood Chowder', '海鮮濃湯', '原行程頁推薦的，風大的日子最適合'),
        d('Burger', '漢堡', '分量大，補回走三小時的熱量'),
      ],
    },
  },
  'food-hermitage-resto': {
    summary: '隱士飯店裡面對庫克山的正式餐廳。觀星前想好好吃一頓就訂這裡，要趕在日落前入座。',
    tags: ['庫克山景'],
    menu: {
      art: 'steak', source: BOTH, checked: CHECKED, hours: '18:00–20:30', booking: '要先訂位，只收卡片',
      dishes: [
        d('Three-Course Dinner', '三道式晚餐', '只有套餐，菜色隨季節換。付的主要是窗外的庫克山', '$130'),
        d('Alpine Salmon', '高山鮭魚', '菜單上有鮭魚就選，魚就養在山下的運河'),
      ],
    },
  },
  'food-twizel-bakery': {
    summary: '特威澤爾鎮中心的烘焙咖啡館，早上七點就開，出發去特卡波前吃。（原本推薦的 Shawty’s 有網站寫已停業，換成這間。）',
    tags: ['早餐與麵包'],
    menu: {
      art: 'bakery', source: 'Mackenzie 觀光局介紹', sourceUrl: 'https://www.mackenzienz.com/visit/twizel-bakery-cafe', checked: CHECKED, hours: '每天 7:00–17:00',
      dishes: [
        d('All-Day Breakfast', '全日早餐', '不管冰川補考弄到幾點，回來都還點得到'),
        d('Fresh Baked Goods', '現烤麵包糕點', '帶上車，到約翰山當點心'),
      ],
    },
  },
  'food-dark-sky-diner': {
    summary: '特卡波湖邊，和觀星報到處在同一棟。週日有開，晚上看星星前在這裡吃最順。',
    tags: ['觀星前晚餐'],
    menu: {
      art: 'burger', source: BOTH, sourceUrl: 'https://darkskyproject.co.nz/eat/dark-sky-diner/', checked: CHECKED, hours: '每天 9:00–20:30',
      dishes: [
        d('Lamb Shank', '燉羊膝', '食客說分量特別大，觀星場很冷，先吃飽'),
        d('Burger', '漢堡', '全天供應，趕報到時間時上得快'),
      ],
    },
  },
  'food-kohan': {
    summary: '特卡波湖邊的日式老店，鮭魚料理最出名。週日常休，我們經過那天正好是星期日。',
    tags: ['日式料理'],
    menu: {
      art: 'bowl', source: BOTH, sourceUrl: 'https://kohannz.com', checked: CHECKED, closedOn: [SUN], hours: '午餐 11:30–14:00，另有晚餐', booking: '想碰運氣先打 03 680 6688',
      dishes: [
        d('Salmon Don', '鮭魚生魚片丼', '這間出名的原因，厚切鮭魚配醋飯', '$33.5'),
        d('Salmon Sashimi', '鮭魚生魚片', '不想吃飯就單點，兩人分', '$25'),
        d('Kohan Bento', '招牌便當', '生魚片、炸鮭魚、炸蝦、湯都有，一次試最多', '$44'),
      ],
    },
  },
  'food-astro-cafe': {
    summary: '約翰山頂的玻璃屋咖啡館，看得到整座特卡波湖。上山道路每車 $14，風大會關閉。',
    tags: ['山頂咖啡'],
    menu: {
      art: 'cafe', source: BOTH, sourceUrl: 'https://darkskyproject.co.nz/eat/astro-cafe/', checked: CHECKED, hours: '每天 9:00–16:00，打烊前 15 分鐘停止點餐',
      dishes: [
        d('Flat White', '小白咖啡', '紐西蘭人喝咖啡的標準選擇，坐戶外看湖'),
        d('Cabinet Cakes', '櫃台蛋糕', '甜鹹都有，隨當天出爐，當下午茶就好，正餐留在山下吃'),
      ],
    },
  },
  // ---- Way back & Christchurch ----
  'food-fairlie-pie': {
    summary: '小鎮上的派店，六點就開。最後一天出發前買早餐，多買幾個在回基督城的路上吃。',
    tags: ['肉派'],
    menu: {
      art: 'pie', source: BOTH, sourceUrl: 'https://www.fairliebakehouse.co.nz/menu', checked: CHECKED, hours: '每天 6:00–16:30',
      dishes: [
        d('Pork Belly & Apple Sauce Pie', '豬五花蘋果醬派', '全國都知道的那一個，上面還有一片脆豬皮', '約 $10'),
        d('Bacon & Salmon Pie', '培根鮭魚派', '另一個招牌，白醬口味，和豬五花各買一個分著吃', '約 $10'),
        d('Bee Sting', '蜂螫蛋糕', '焦糖杏仁脆面夾卡士達，官網特別提到'),
      ],
    },
  },
  'food-riverside-market': {
    summary: '基督城市區的室內市場，各吃各的最不用討論。最後一天還車前在這裡吃完、順便買伴手禮。',
    tags: ['室內市場'],
    menu: {
      art: 'market', source: BOTH, sourceUrl: 'https://riverside.nz', checked: CHECKED, hours: '週一到週三 7:30–20:00，攤位多在 10:00 前開',
      dishes: [
        d('Black Burger', '漢堡攤', '肉食派先去這攤'),
        d('Base', '柴燒披薩攤', '現點現烤，五個人好分'),
        d('Bellbird', '烘焙攤', '麵包和咖啡，也適合帶上飛機'),
      ],
    },
  },
  'food-c1-espresso': {
    summary: '老郵局改的咖啡館，漢堡從天花板的氣送管飛到桌上。吃的是這個過程，味道評價普通。',
    tags: ['氣送管漢堡'],
    menu: {
      art: 'burger', source: OFFICIAL, sourceUrl: 'https://www.c1espresso.co.nz', checked: CHECKED, hours: '平日 7:00–21:00，週末到 17:00',
      dishes: [
        d('Beef Burger', '氣送管牛肉堡', '有培根和切達，連薯條一起從管子送來', '$24.9'),
        d('Hawaiian Chicken Burger', '鳳梨炸雞堡', '甜辣醬配烤鳳梨，也是用管子送', '$24.9'),
        d('Crinkle Cut Fries', '波浪薯條', '不餓的人點這個，一樣看得到飛筒', '$11.9'),
      ],
    },
  },
};
