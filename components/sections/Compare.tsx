import { getContent } from "@/lib/lang";
import { ui } from "@/lib/ui";
import { LogoMark } from "@/components/ui/Logo";
import { Rich } from "@/components/ui/Rich";
import styles from "./Compare.module.css";

type CompareData = { eyebrow: string; title: string; lede: string; columns: string[]; rows: { label: string; them: string; us: string }[]; line: string };

/** The home page comparison; `data` replaces the copy on other pages (e.g. the "Elegix for…" pages). */
export async function Compare({ data }: { data?: CompareData } = {}) {
  const { lang, c } = await getContent();
  const COMPARE = data ?? c.COMPARE;
  const t = ui(lang);
  const [them, us] = COMPARE.columns;
  return (
    <section className={`section on-dark ${styles.compare}`} aria-labelledby="compare-title">
      <div className="container">
        <div className="section-head centered" data-reveal>
          <span className="label">{COMPARE.eyebrow}</span>
          <h2 id="compare-title" className="display h2"><Rich text={COMPARE.title} /></h2>
          <p className="lede">{COMPARE.lede}</p>
        </div>
        <div className={styles.table} role="table" aria-label={t.comparedWith(them, us)} data-reveal>
          <div role="row" className={`${styles.row} ${styles.headRow}`}>
            <span role="columnheader" className={styles.rowLabel}><span className="visually-hidden">{t.compared}</span></span>
            <span role="columnheader" className={styles.them}>{them}</span>
            <span role="columnheader" className={styles.us}><LogoMark className={styles.mark} />{us}</span>
          </div>
          {COMPARE.rows.map((r) => (
            <div role="row" key={r.label} className={styles.row}>
              <span role="rowheader" className={styles.rowLabel}>{r.label}</span>
              <span role="cell" className={styles.them}>{r.them}</span>
              <span role="cell" className={styles.us}>{r.us}</span>
            </div>
          ))}
        </div>
        <p className={`display h2 ${styles.line}`} data-reveal><Rich text={COMPARE.line} /></p>
      </div>
    </section>
  );
}
