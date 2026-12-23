const WEEKDAY = ['日', '一', '二', '三', '四', '五', '六'];

/** 2027-03-28 → 3/28 */
export const md = (iso: string) => `${Number(iso.slice(5, 7))}/${Number(iso.slice(8, 10))}`;
/** 2027-03-28 → 日 */
export const weekday = (iso: string) => WEEKDAY[new Date(`${iso}T12:00:00Z`).getUTCDay()];
/** 21:00 → 9 點; the diary only ever closes in the evening, so callers say 今晚 or 晚上. */
export const clock12 = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return `${h % 12 || 12} 點${m === 30 ? '半' : m ? ` ${m} 分` : ''}`;
};
