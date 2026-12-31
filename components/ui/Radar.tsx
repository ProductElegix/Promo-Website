import { AREA_ORDER, type AreaKey } from "@/lib/content";
import styles from "./Radar.module.css";

type Props = {
  before: number[];
  after: number[];
  names: Record<AreaKey, string>;
  beforeLabel: string;
  afterLabel: string;
  lang: string;
};

/** The app's "Life Area" chart: the 6 areas on a hexagon, the earlier week as a dashed outline, the later one as a line with points,
 *  and each area's change in % next to its name (green up, red down). Draws in on scroll (Motion: [data-draw]). */
export function Radar({ before, after, names, beforeLabel, afterLabel, lang }: Props) {
  const W = 360, H = 300, cx = W / 2, cy = 150, R = 100, n = AREA_ORDER.length;
  const ang = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
  const pt = (i: number, r: number): [number, number] => [cx + r * Math.cos(ang(i)), cy + r * Math.sin(ang(i))];
  const poly = (r: (i: number) => number) => AREA_ORDER.map((_, i) => pt(i, r(i)).map((v) => v.toFixed(1)).join(" ")).join(" ");
  const shape = (s: number[]) => poly((i) => (R * s[i]) / 10);
  const fmt = new Intl.NumberFormat(lang === "uk" ? "uk-UA" : "en-US", { signDisplay: "exceptZero" });
  return (
    <figure className={styles.wrap}>
      <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} role="img" data-draw
        aria-label={`${beforeLabel}: ${before.join(", ")}. ${afterLabel}: ${after.join(", ")}.`}>
        <polygon points={poly(() => R)} className={styles.bg} />
        {[2 / 3, 1 / 3].map((k) => <polygon key={k} points={poly(() => R * k)} className={styles.ring} />)}
        {AREA_ORDER.map((_, i) => { const [x, y] = pt(i, R); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} className={styles.ring} />; })}
        <polygon points={shape(before)} className={styles.prev} />
        <polygon points={shape(after)} className={styles.cur} pathLength={1} data-draw-line />
        {after.map((v, i) => { const [x, y] = pt(i, (R * v) / 10); return <circle key={i} cx={x} cy={y} r={4} className={styles.dot} data-draw-point />; })}
        {AREA_ORDER.map((area, i) => {
          const [vx, vy] = pt(i, R);
          const side = Math.round(Math.cos(ang(i)) * 10) / 10, up = Math.sin(ang(i)) < 0;
          const x = vx + side * 8, y = up ? vy - (side ? 26 : 30) : vy + 20;
          const pct = before[i] ? Math.round(((after[i] - before[i]) / before[i]) * 100) : 0;
          return (
            <text key={area} x={x} y={y} textAnchor="middle" className={styles.label}>
              <tspan x={x} className={styles.name}>{names[area]}</tspan>
              <tspan x={x} dy={17} className={pct > 0 ? styles.up : pct < 0 ? styles.down : styles.flat}>{fmt.format(pct)}%</tspan>
            </text>
          );
        })}
      </svg>
      <figcaption className={styles.legend}>
        <span className={styles.keyPrev}><i />{beforeLabel}</span>
        <span className={styles.keyCur}><i />{afterLabel}</span>
      </figcaption>
    </figure>
  );
}
