import { getContent } from "@/lib/lang";
import { ui } from "@/lib/ui";
import { LogoMark } from "@/components/ui/Logo";
import { NavLink } from "@/components/ui/NavLink";
import { appLandingsOf } from "@/lib/app-landings";
import { SEO_PAGE_KIND, SEO_PAGE_PATHS, seoPage } from "@/lib/seo-pages";
import styles from "./Footer.module.css";

/** Black footer: the about block and four link columns, a thin bar with socials and legal links, the logo mark, and a giant wordmark with a faded echo above it. */
export async function Footer() {
  const { lang, c: { FOOTER } } = await getContent();
  const t = ui(lang);
  const seo = (kind: "tools" | "compare") => SEO_PAGE_PATHS.filter((p) => SEO_PAGE_KIND[p] === kind).map((p) => ({ href: p, label: seoPage(lang, p).short }));
  const columns = [
    { title: t.navigation, links: FOOTER.nav },
    { title: t.elegixFor, links: appLandingsOf(lang).map((p) => ({ href: `/${p.slug}`, label: p.label })) },
    { title: t.freeTools, links: seo("tools") },
    // the roundup and the first comparisons; the rest are on /compare
    { title: t.comparisons, links: [...seo("compare").filter((l) => !l.href.startsWith("/compare/")), ...seo("compare").filter((l) => l.href.startsWith("/compare/")).slice(0, 3), { href: "/compare", label: t.allComparisons }] },
  ];
  return (
    <footer className={`on-dark ${styles.footer}`} data-theme="dark">
      {/* one grid of plain vertical lists: who we are, then where to go; socials and legal sit in a thin bar under it */}
      <div className={`${styles.top} caption`}>
        <div className={styles.about}>
          <h2 className={styles.head}>{FOOTER.caption}</h2>
          <p>{FOOTER.about}</p>
          <p className={styles.name}>{FOOTER.name}</p>
          <a href={`mailto:${FOOTER.email}`} className={styles.email}>{t.emailUs}</a>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className={styles.head}>{col.title}</h2>
            <ul>{col.links.map((l) => <li key={l.href}><NavLink href={l.href}>{l.label}</NavLink></li>)}</ul>
          </nav>
        ))}
      </div>

      <div className={`${styles.bar} caption`}>
        <nav aria-label={t.social}>
          <ul>{FOOTER.socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener">{s.label}</a></li>)}</ul>
        </nav>
        <ul className={styles.legal}>
          {FOOTER.legal.map((l) => <li key={l.href}><NavLink href={l.href}>{l.label}</NavLink></li>)}
          <li><a href="#top">{t.backToTop}</a></li>
          <li className={styles.copy}>© {new Date().getFullYear()} Elegix. {t.rightsReserved}</li>
        </ul>
      </div>

      <div className={styles.mark} aria-hidden="true"><LogoMark /></div>

      <div className={styles.wordmark} aria-hidden="true">
        <span className={styles.echo} data-rise>{FOOTER.wordmark}</span>
        <span className={styles.solid} data-rise>{FOOTER.wordmark}</span>
      </div>
    </footer>
  );
}
