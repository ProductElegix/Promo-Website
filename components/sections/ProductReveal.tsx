import { APP as APP_EN } from "@/lib/content";
import { getContent } from "@/lib/lang";
import { Phone } from "@/components/ui/Phone";
import { Words } from "./Opening";
import { ProductRevealMotion } from "./ProductRevealMotion";
import styles from "./ProductReveal.module.css";

/**
 * Second screen of the home page, inside the black opening: the "What is Elegix" statement lights up word by word,
 * then the phone with the real Life Area screen rises from below, turned away in 3D, straightens to face you and three notes appear around it.
 * Also opens the "Elegix for…" app pages, with that page's screen (`screenLabel`).
 * Scroll-scrubbed by ProductRevealMotion; without JavaScript or with reduced motion it's a plain stacked layout.
 */
export async function ProductReveal({ screenLabel }: { screenLabel?: string } = {}) {
  const { c: { OPENING, PRODUCT, APP } } = await getContent();
  const label = screenLabel ?? PRODUCT.screen;
  const screen = (APP.screens[APP_EN.screens.findIndex((s) => s.label === label)] ?? APP.screens[0]).media;
  return (
    <div className={styles.reveal} data-product>
      <div className={styles.stage}>
        <div className={styles.head} data-product-head>
          <span className="label">{OPENING.statement.label}</span>
          <p className={styles.statement}><Words text={OPENING.statement.lead + OPENING.statement.rest} /></p>
        </div>
        <div className={styles.device} data-product-device>
          <div className={styles.phoneWrap} data-product-phone>
            <Phone screen={screen} className={styles.phone} />
            <span className={styles.sheen} aria-hidden="true"><span data-product-sheen /></span>
          </div>
          <ul className={styles.notes}>
            {PRODUCT.callouts.map((n, i) => (
              <li key={n.title} className={`${styles.note} ${styles[`n${i + 1}`]}`} data-product-note>
                <b>{n.title}</b>
                <span>{n.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ProductRevealMotion />
    </div>
  );
}
