import Image from "next/image";
import Link from "@/components/ui/Lang";
import { getLang } from "@/lib/lang";
import { ui } from "@/lib/ui";
import { appLanding } from "@/lib/app-landings";
import { APP_CARD_ORDER, APP_CARD_PHOTOS, APP_CARD_TEXT } from "@/lib/app-landing-cards";
import { Pill } from "@/components/ui/Pill";
import { Rich } from "@/components/ui/Rich";
import styles from "./ElegixFor.module.css";

const T = {
  en: { title: "Find the version that *sounds like you*", more: "Learn more" },
  uk: { title: "Знайди те, що *про тебе*", more: "Детальніше" },
};

/** Photo cards linking the home page to every "Elegix for…" app page. A grid on desktop, a swipeable row on phones;
 *  every card is a plain link in the HTML, so search engines see all of them. */
export async function ElegixFor() {
  const lang = await getLang();
  const t = T[lang];
  return (
    <section id="elegix-for" className="section" aria-labelledby="elegix-for-title">
      <div className="container">
        <div className="section-head centered" data-reveal>
          <span className="label">{ui(lang).elegixFor}…</span>
          <h2 id="elegix-for-title" className="display h2"><Rich text={t.title} /></h2>
        </div>
      </div>
      <ul className={styles.row}>
        {APP_CARD_ORDER.map((slug) => {
          const p = appLanding(lang, slug);
          const photo = APP_CARD_PHOTOS[slug];
          return (
            <li key={slug}>
              <Link href={`/${slug}`} className={styles.card}>
                <span className={styles.photo}>
                  <Image src={photo.src} alt={photo.alt[lang]} fill sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 380px" />
                  <Pill area={photo.area} strong className={styles.pill} />
                </span>
                <span className={styles.text}>
                  <h3>{p.label}</h3>
                  <p>{APP_CARD_TEXT[lang][slug]}</p>
                  <span className={`btn ghost ${styles.more}`}>{t.more}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
