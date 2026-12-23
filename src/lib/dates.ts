const WEEKDAY = ['日', '一', '二', '三', '四', '五', '六'];

/** 2027-03-28 → 3/28 */
export const md = (iso: string) => `${Number(iso.slice(5, 7))}/${Number(iso.slice(8, 10))}`;
/** 2027-03-28 → 日 */
export const weekday = (iso: string) => WEEKDAY[new Date(`${iso}T12:00:00Z`).getUTCDay()];
