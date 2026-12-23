type Props = { total: number; /** Index of today; -1 before the trip, `total` after it. */ current: number };

const W = 320;
const H = 34;
const PAD = 10;

/** The trip as a winding road with one stop per day: driven days solid, today lit, the rest ahead. */
export function RoadRibbon({ total, current }: Props) {
  const pts = Array.from({ length: total }, (_, i) => ({
    x: PAD + (i * (W - PAD * 2)) / Math.max(1, total - 1),
    y: H / 2 + Math.sin(i * 1.25) * 9,
  }));
  const road = (list: typeof pts) =>
    list.map((p, i) => {
      if (i === 0) return `M${p.x} ${p.y}`;
      const q = list[i - 1];
      const mx = (p.x + q.x) / 2;
      return `C${mx} ${q.y} ${mx} ${p.y} ${p.x} ${p.y}`;
    }).join(' ');
  const label = current < 0 ? `${total} 天的路，還沒出發` : current >= total ? `${total} 天全部走完` : `第 ${current + 1} 天，共 ${total} 天`;
  return (
    <svg class="ribbon" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      <path class="ribbon-ahead" d={road(pts)} />
      {current > 0 && <path class="ribbon-driven" d={road(pts.slice(0, current + 1))} />}
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={i === current ? 6 : 3.5} class={i === current ? 'ribbon-now' : i < current ? 'ribbon-done' : 'ribbon-stop'} />
      ))}
    </svg>
  );
}
