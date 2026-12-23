import type { Activity } from '../types';

const nzoneAlternative = '不跳傘的人：皇后鎮湖畔散步、逛街';
const skydivers = ['paul', 'misky', 'charlie'];

const list: Activity[] = [
  {
    id: 'glacier',
    name: '冰川直升機健行',
    placeId: 'fj-glacier-guides',
    weatherDependent: true,
    slots: [
      { id: 'glacier-1', dayId: 'd2', time: '下午', label: '第 1 次機會：Franz Josef 下午場', provider: 'Franz Josef Glacier Guides' },
      { id: 'glacier-2', dayId: 'd3', time: '上午', label: '第 2 次機會：Franz Josef 上午場', provider: 'Franz Josef Glacier Guides' },
      { id: 'glacier-3', dayId: 'd3', time: '下午', label: '第 3 次機會：Franz Josef 下午場', provider: 'Franz Josef Glacier Guides' },
      { id: 'glacier-4', dayId: 'd9', time: '下午', label: '第 4 次機會：庫克山 Tasman 冰川下午場', provider: 'Tasman Glacier' },
      { id: 'glacier-5', dayId: 'd10', time: '上午', label: '第 5 次機會：庫克山 Tasman 冰川上午場', provider: 'Tasman Glacier' },
    ],
  },
  {
    id: 'skydive',
    name: '高空跳傘',
    placeId: 'skydive-wanaka',
    weatherDependent: true,
    participants: skydivers,
    alternative: '不跳傘的人：迷惑世界、孤獨樹湖畔散步、Rippon 酒莊品酒（需官網預約）',
    slots: [
      { id: 'skydive-2', dayId: 'd4', time: '09:30', label: '正式場次：Skydive Wanaka 09:30，12,000 呎', provider: 'Skydive Wanaka' },
      { id: 'skydive-3', dayId: 'd4', time: '下午', label: '改期 1：Skydive Wanaka 同日下午場', provider: 'Skydive Wanaka' },
      { id: 'skydive-4', dayId: 'd5', time: '上午', label: '改期 2：Skydive Wanaka 上午場', provider: 'Skydive Wanaka' },
      { id: 'skydive-5', dayId: 'd8', time: '上午', label: '最後備案：NZONE 皇后鎮上午場', provider: 'NZONE', alternative: nzoneAlternative },
      { id: 'skydive-6', dayId: 'd8', time: '下午', label: '最後備案：NZONE 皇后鎮下午場', provider: 'NZONE', alternative: nzoneAlternative },
    ],
  },
  {
    id: 'stargazing',
    name: '觀星',
    placeId: 'mt-john',
    weatherDependent: true,
    tentative: true,
    slots: [
      { id: 'stars-1', dayId: 'd9', time: '晚上', label: '第 1 次機會：庫克山無光害觀星' },
      { id: 'stars-2', dayId: 'd10', time: '晚上', label: '第 2 次機會：約翰山天文台觀星團', provider: 'Dark Sky Project' },
    ],
  },
  {
    id: 'glowworm-caves',
    name: '蒂阿瑙螢火蟲洞',
    placeId: 'teanau-glowworm',
    weatherDependent: false,
    tentative: true,
    slots: [{ id: 'glowworm-1', dayId: 'd5', time: '晚上', label: 'RealNZ 晚場', provider: 'RealNZ' }],
  },
  {
    id: 'dart-river',
    name: 'Dart River Funyak＋噴射快艇',
    placeId: 'dart-river',
    weatherDependent: false,
    slots: [{ id: 'dart-1', dayId: 'd7', time: '全日', label: '全日行程', provider: 'Dart River Adventures' }],
  },
  {
    id: 'skyline',
    name: 'Skyline 纜車＋斜坡滑車',
    placeId: 'skyline',
    weatherDependent: false,
    slots: [{ id: 'skyline-1', dayId: 'd6', time: '下午', label: '官網買票，滑車選下午時段' }],
  },
];

export const activities: Record<string, Activity> = Object.fromEntries(list.map((a) => [a.id, a]));
