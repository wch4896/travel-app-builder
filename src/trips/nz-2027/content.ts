import type { Place, Stay } from '../types';

// Descriptions and tags, from the original trip page and checked again on 2026-12-23.
export const placeContent: Record<string, Pick<Place, 'summary' | 'tags'>> = {
  "chc-airport": {
    "summary": "紐航 NZ063 班機著陸，提取行李並完成動植物檢疫申報。請務必將機上未吃完的生鮮水果棄置於檢疫箱！"
  },
  "snap-rentals": {
    "summary": "領取 Mitsubishi Delica。門市不在航廈內：入境後走到國內線航廈 2 號門外，上官網叫免費接駁車，車程約 5 分鐘。門市每天 08:00–17:30，取車時付尾款，並拍下外觀刮痕。"
  },
  "chc-supermarket": {
    "summary": "採買建議：先買齊整箱紐西蘭鮮奶、大瓶飲用水、新鮮水果、洋芋片、車上零食與防蚊液！"
  },
  "chc-botanic": {
    "summary": "佔地廣袤的百年英國莊園風花園，巨木參天、綠意盎然。在回國前最後感受「花園城市」的寧靜與優雅。"
  },
  "cardboard-cathedral": {
    "summary": "日本建築巨擘坂茂運用硬紙管建造的震後臨時教堂，彩色玻璃透出光影，莊嚴溫暖。",
    "tags": [
      "基督城",
      "抗震紙建築"
    ]
  },
  "arthurs-pass": {
    "summary": "橫貫南阿爾卑斯山脈東西海岸，沿途欣賞壯麗高山峽谷、編織河流與金色晚霞。"
  },
  "otira-viaduct": {
    "summary": "亞瑟通道途中最佳展望點，俯瞰橫跨巨石河谷的高架橋，也是高山啄羊鸚鵡 Kea 經常出沒之處。",
    "tags": [
      "公路工程奇蹟"
    ]
  },
  "hokitika": {
    "summary": "漫步海灘欣賞純淨海浪與著名漂流木大字，並在歷史悠久的標誌性鐘樓拍照留念。"
  },
  "glowworm-dell": {
    "summary": "步道步行1分鐘即可進入天然樹穴，近距離欣賞滿天藍色螢光星海！請關閉手電筒保護生態。"
  },
  "hokitika-gorge": {
    "summary": "若亞瑟通道車程順暢提前抵達，可順路探訪夢幻奶藍色冰川河谷與雙吊橋，步道平緩好走。",
    "tags": [
      "冰川融水奇景"
    ]
  },
  "fj-glacier-guides": {
    "summary": "搭直升機降落在冰川上，跟著嚮導穿冰爪走藍冰，碰上冰洞和裂縫就鑽進去看。"
  },
  "lake-matheson": {
    "summary": "無風的清晨或黃昏，湖面會映出庫克山和塔斯曼山。",
    "tags": [
      "馬瑟森湖",
      "雪山倒影"
    ]
  },
  "okarito-boat": {
    "summary": "直升機若因風雨取消，開車約 25 分鐘到奧卡里托潟湖搭船，在雨林水道裡找白鷺。",
    "tags": [
      "天候延誤備案"
    ]
  },
  "fj-valley-walk": {
    "summary": "穿過雨林走到觀景點，遠望法蘭茲約瑟夫冰川與懷霍河谷。來回只要半小時，直升機停飛時也能走。",
    "tags": [
      "地面健行免費"
    ]
  },
  "wildlife-centre": {
    "summary": "直升機停飛時的室內備案，可以在夜行館裡看到活的奇異鳥 rōwi。",
    "tags": [
      "西海岸",
      "雨天首選",
      "雨天室內首選"
    ]
  },
  "haast-pass": {
    "summary": "穿越原始櫸木森林與吊橋，欣賞清澈見底的藍綠色冰川溪流，河底石頭歷歷可數！"
  },
  "skydive-wanaka": {
    "summary": "俯瞰瓦納卡湖與哈威亞湖雙湖山色，從 12,000 呎跳下，自由落體約 45 秒。",
    "tags": [
      "瓦納卡",
      "高空跳傘"
    ]
  },
  "that-wanaka-tree": {
    "summary": "長在湖水裡的一棵柳樹，水位和光線每天不同，黃昏最好看。",
    "tags": [
      "瓦納卡",
      "打卡秘境"
    ]
  },
  "roys-peak": {
    "summary": "沿山脊往上走，俯瞰整座瓦納卡湖。要走一整天，跳完傘的下午出發會太趕。",
    "tags": [
      "瓦納卡",
      "世界級展望"
    ]
  },
  "diamond-lake": {
    "summary": "比 Roys Peak 更平易近人的絕佳步道！來回僅 2.5 小時，沿途俯瞰鑽石湖和瓦納卡湖。",
    "tags": [
      "瓦納卡",
      "輕鬆景觀步道"
    ]
  },
  "lavender-farm": {
    "summary": "吃薰衣草冰淇淋、餵羊駝。三月底去花多半謝了，別衝著花海來。",
    "tags": [
      "瓦納卡",
      "薰衣草冰淇淋",
      "療癒草泥馬"
    ]
  },
  "puzzling-world": {
    "summary": "瓦納卡最經典的搞怪視覺錯覺景點！挑戰雙層巨型大迷宮、傾斜幻覺屋，拍照超吸睛。",
    "tags": [
      "瓦納卡",
      "搞怪迷宮打卡",
      "雨天室內熱門"
    ]
  },
  "rippon": {
    "summary": "不跳傘組的浪漫首選！事先官網預約品酒，坐在葡萄園第一排飽覽瓦納卡湖與白雪山峰全景。",
    "tags": [
      "瓦納卡",
      "世界級湖景酒莊",
      "世界級湖景"
    ]
  },
  "wanaka-lakefront": {
    "summary": "沿著湖畔步道散步，享受南島最舒適愜意的度假小鎮氛圍，準備享用豐盛晚餐。"
  },
  "teanau-glowworm": {
    "summary": "搭雙體船過湖進入神秘萬年溶洞，換乘小木船在靜謐黑暗中仰望岩壁上萬千閃爍藍光星海。",
    "tags": [
      "蒂阿瑙",
      "溶洞星海"
    ]
  },
  "teanau-bird": {
    "summary": "湖畔免費開放的保育園區，親眼目睹一度被認為滅絕的極珍稀紐西蘭國寶「南秧雞 (Takahē)」！",
    "tags": [
      "蒂阿瑙",
      "免費生態園區",
      "國寶瀕危鳥類"
    ]
  },
  "glenorchy": {
    "summary": "坐落於瓦卡蒂普湖最北端的小木屋，背景是倒映湖中的壯麗雪山，是無數明信片取景經典。"
  },
  "dart-river": {
    "summary": "搭快艇深入國家公園辮狀河川，換乘充氣獨木舟在綠松石色隱世水域划行，宛如走入魔戒中土世界。",
    "tags": [
      "格倫諾基",
      "魔戒獨木舟"
    ]
  },
  "qt-waterfront": {
    "summary": "穿梭於熱鬧的 Queenstown Mall，選購高品質美麗諾羊毛製品、麥蘆卡蜂蜜與戶外機能裝備。"
  },
  "skyline": {
    "summary": "搭纜車上鮑伯峰眺望瓦卡蒂普湖與雪山全景，連續玩重力斜坡滑車過彎狂飆！",
    "tags": [
      "皇后鎮",
      "斜坡滑車"
    ]
  },
  "arrowtown": {
    "summary": "三月底秋葉開始轉黃，漫步十九世紀淘金木屋老街、古老華人聚落，品嚐手作烘焙與咖啡。",
    "tags": [
      "箭鎮",
      "金秋楓紅"
    ]
  },
  "shotover-jet": {
    "summary": "在狹窄的沙特歐瓦岩石峽谷中以時速 85 公里貼壁疾馳，著名的 360 度水上大迴旋，腎上腺素狂飆！",
    "tags": [
      "皇后鎮",
      "噴射快艇",
      "360 度迴旋"
    ]
  },
  "onsen": {
    "summary": "俯瞰沙特歐瓦河谷的日式獨立景觀湯屋，電動落地窗緩緩打開面對壯麗雪山，需提前數月預約。",
    "tags": [
      "皇后鎮",
      "IG 爆紅雪山溫泉",
      "雨天極致奢華"
    ]
  },
  "cromwell": {
    "summary": "穿過吉布斯頓葡萄酒谷地，沿途山勢雄奇，前往以甜美溫帶水果聞名的克倫威爾果園小鎮。"
  },
  "mt-cook-village": {
    "summary": "庫克山腳下的小村，胡克谷步道、遊船和直升機都從這一帶出發。晚上光害少，抬頭就是銀河。"
  },
  "hooker-valley": {
    "summary": "走過三座吊橋到終點的冰湖，正對庫克山和湖上浮冰。第二座是 2026 年 7 月才啟用的新橋，長 189 公尺，全國最長。",
    "tags": [
      "庫克山",
      "庫克山必走"
    ]
  },
  "hermitage": {
    "summary": "隱士飯店辦的觀星團，用望遠鏡看南天的星星，有人解說。"
  },
  "glacier-explorers": {
    "summary": "搭乘專業快艇穿梭於塔斯曼冰河融水形成的灰色終磧湖，近看漂在湖上的巨大浮冰。",
    "tags": [
      "庫克山",
      "近看浮冰"
    ]
  },
  "kea-point": {
    "summary": "若胡克谷時間有限的最佳替代！來回約 1 小時，終點平台看得到穆勒冰川湖、塞夫頓山和庫克山。",
    "tags": [
      "庫克山",
      "輕鬆平緩短步道"
    ]
  },
  "lake-pukaki": {
    "summary": "湖水因懸浮微細冰川岩粉而呈現不可思議的夢幻乳藍色，盡頭正對著高聳入雲的庫克雪山群峰！"
  },
  "tekapo": {
    "summary": "特卡波湖水呈現如綠松石般的迷人色澤，坐在湖畔野餐、踩踩冰涼湖水，享受無比放鬆的午後時光。"
  },
  "good-shepherd": {
    "summary": "石造教堂窗櫺框住綠松石色湖泊與遠方雪山，更是國際暗空保護區的最佳拍攝前景。",
    "tags": [
      "特卡波湖",
      "星空石教堂"
    ]
  },
  "mt-john": {
    "summary": "重頭戲登場！搭乘接駁車登上約翰山 (Mt John) 天文台，透過專業巨型天文望遠鏡仰望璀璨南十字星與星團！"
  },
  "tekapo-springs": {
    "summary": "特卡波湖畔的三座戶外熱水池，水溫約 36–40 度，邊泡邊看湖。",
    "tags": [
      "湖畔雪山泡湯"
    ]
  },
  "chc-city": {
    "summary": "地震後重建的花園城市：紙教堂、港灣藝術、雅芳河與 Riverside Market 都在步行範圍內。",
    "tags": [
      "城市漫步"
    ]
  },
  "avon-punting": {
    "summary": "穿上愛德華時代船夫服的撐篙手帶你沿雅芳河緩緩漂過植物園，約 30 分鐘，很適合倒時差。",
    "tags": [
      "悠閒必玩"
    ]
  },
  "franz-josef": {
    "summary": "西海岸雨林中的冰川小鎮，直升機基地、溫泉、超市都在主街上，晚上很安靜。",
    "tags": [
      "冰川小鎮"
    ]
  },
  "waiho-hot-tubs": {
    "summary": "雨林裡的私人柴燒浴桶，一組人一桶泡 60 分鐘，毛巾和飲水都附。原本排的冰川溫泉已經停業，換成對街這間。",
    "tags": [
      "雨林泡湯"
    ]
  },
  "wanaka": {
    "summary": "比皇后鎮安靜的湖畔小鎮，孤獨樹、Roys Peak、跳傘與湖畔餐廳都集中在這裡。",
    "tags": [
      "湖畔小鎮"
    ]
  },
  "albert-town": {
    "summary": "瓦納卡市區東北約 10 分鐘車程的寧靜小鎮，位於克魯薩河畔，晚上星空清楚。",
    "tags": [
      "安靜住宿區"
    ]
  },
  "te-anau": {
    "summary": "南島最大湖邊的安靜小鎮，湖畔步道、螢火蟲洞碼頭與超市都在鎮中心。",
    "tags": [
      "湖畔小鎮"
    ]
  },
  "teanau-lakeside": {
    "summary": "沿著蒂阿瑙湖畔的平坦步道，可走到鳥類保護區，看夕陽很漂亮。",
    "tags": [
      "免費散步"
    ]
  },
  "queenstown": {
    "summary": "南島冒險之都，湖畔市區步行可達 Fergburger、纜車站、碼頭與各大餐廳。",
    "tags": [
      "冒險之都"
    ]
  },
  "nzone": {
    "summary": "皇后鎮的高空跳傘，在瓦卡蒂普湖與卓越山脈上方自由落體，是瓦納卡跳傘的備案。",
    "tags": [
      "極限體驗"
    ]
  },
  "ice-bar": {
    "summary": "全室零下約 12 度的冰酒吧，吧台、雕塑、杯子都是冰做的，入場借外套和手套。",
    "tags": [
      "雨天室內"
    ]
  },
  "tasman-glacier": {
    "summary": "搭直升機降落在紐西蘭最長的塔斯曼冰河上健行，受天候影響，有多次備援時段。",
    "tags": [
      "天候備援"
    ]
  },
  "twizel": {
    "summary": "庫克山與普卡基湖之間的小鎮，超市、加油、餐廳齊全，是庫克山區最方便的據點。",
    "tags": [
      "庫克山據點"
    ]
  },
  "fairlie": {
    "summary": "回基督城路上的小鎮，以冠軍肉派 Fairlie Bakehouse 聞名，離特卡波湖約 30 分鐘。",
    "tags": [
      "肉派小鎮"
    ]
  }
};

export const stayContent: Record<string, Pick<Stay, 'title' | 'subtitle' | 'summary' | 'address'>> = {
  "stay-hokitika": {
    "title": "Hokitika 霍基蒂卡民宿包棟",
    "subtitle": "Hokitika Airbnb 5 Bedrooms",
    "summary": "5 間臥室寬敞舒適，距小鎮中心與海灘極近，自駕停車方便。首日安頓調整時差最佳據點，步行即可前往 Glow Worm Dell 欣賞免費藍光螢火蟲！",
    "address": "Hokitika 小鎮中心周邊（離海灘與市區約 3 分鐘車程）"
  },
  "stay-franz-josef": {
    "title": "Franz Josef 冰川小鎮民宿",
    "subtitle": "Franz Josef Glacier Airbnb",
    "summary": "位於法蘭茲約瑟夫冰川小鎮，附帶完善廚房設備與壁爐，自煮晚餐方便。離明日南下出發點與冰川直升機基地僅數分鐘車程。",
    "address": "Franz Josef Glacier Village（法蘭茲約瑟夫冰川村核心）"
  },
  "stay-albert-town": {
    "title": "Wanaka / Albert Town 「安靜綠洲」民宿",
    "subtitle": "Albert Town Wanaka Airbnb",
    "summary": "環境清幽優美，距瓦納卡市區開車僅 10 分鐘，連住兩晚免去每天收拾行李的繁瑣！走路還能買Pembroke Patisserie 的千層派。",
    "address": "Albert Town, Wanaka（距瓦納卡市中心約 10 分鐘車程）"
  },
  "stay-te-anau": {
    "title": "Te Anau 蒂阿瑙溫馨住宅",
    "subtitle": "Te Anau Lakeside Residence",
    "summary": "安靜舒適住宅，位置極佳，步行即可抵達 RealNZ 蒂阿瑙螢火蟲遊船碼頭與湖畔餐廳，隔天睡飽再出發。",
    "address": "Te Anau 小鎮湖畔街區（離螢火蟲遊船碼頭步行 5 分鐘）"
  },
  "stay-queenstown": {
    "title": "Queenstown 皇后鎮山丘景觀公寓",
    "subtitle": "Queenstown Hillside Apartment",
    "summary": "位在皇后鎮市區旁的山丘上，可俯瞰瓦卡蒂普湖，開車幾分鐘就到湖畔與各大名店。全行程最精華的 3 晚連住，盡享南島冒險之都！",
    "address": "Queenstown 市區旁山丘（開車約 5 分鐘到市中心）"
  },
  "stay-twizel": {
    "title": "Twizel / Mt Cook 庫克山區景觀住宿",
    "subtitle": "Twizel Holiday Home",
    "summary": "特威澤爾是進入庫克山的最佳補給與住宿門戶，環境靜謐，空間寬敞，自駕停車方便，夜間抬頭即是滿天繁星。",
    "address": "Twizel 庫克山門戶小鎮中心（距庫克山村約 1 小時車程）"
  },
  "stay-fairlie": {
    "title": "Fairlie 費爾利鄉村民宿",
    "subtitle": "Fairlie Airbnb 3 Bedrooms",
    "summary": "最後一晚住在麥肯齊盆地東側的小鎮，離特卡波湖約 30 分鐘，晚上光害少看得到星空。隔天早上先去 Fairlie Bakehouse 買肉派再回基督城。",
    "address": "Fairlie 小鎮周邊"
  }
};
