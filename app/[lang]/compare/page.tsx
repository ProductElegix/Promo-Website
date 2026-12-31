import type { Metadata } from "next";
import Link from "@/components/ui/Lang";
import type { Lang } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { langMeta, pageMeta, paramsLang } from "@/lib/meta";
import { getLang } from "@/lib/lang";
import { SEO_PAGE_KIND, SEO_PAGE_PATHS, seoPage, type SeoPagePath } from "@/lib/seo-pages";
import { Breadcrumbs, JsonLd } from "@/components/ui/JsonLd";
import { BrandMark } from "@/components/ui/SeoPage";
import { Join } from "@/components/sections/Join";
import a from "@/components/ui/Article.module.css";
import styles from "@/components/ui/SeoPage.module.css";

const PAGE: Record<Lang, { title: string; description: string; crumb: string; label: string; h1: string; lede: string; roundup: string; open: string }> = {
  en: {
    title: "Elegix compared with other habit and planner apps",
    description: "How Elegix compares with Notion, Todoist, TickTick, Things, Griply, Habitify, Habitica, Finch, Daylio, Fabulous, Sunsama and Obsidian. Honest, side by side.",
    crumb: "Comparisons",
    label: "Comparisons",
    h1: "Elegix compared with other apps",
    lede: "Side-by-side comparisons with the apps people use for tasks, habits, goals and notes. We make Elegix, so we say where each app is better too.",
    roundup: "The whole list in one place, with who each app is for.",
    open: "Read the comparison",
  },
  uk: {
    title: "Elegix у порівнянні з іншими застосунками",
    description: "Як Elegix виглядає поруч із Notion, Todoist, TickTick, Things, Griply, Habitify, Habitica, Finch, Daylio, Fabulous, Sunsama й Obsidian. Чесно, пліч-о-пліч.",
    crumb: "Порівняння",
    label: "Порівняння",
    h1: "Elegix у порівнянні з іншими застосунками",
    lede: "Порівняння пліч-о-пліч із застосунками, якими користуються для задач, звичок, цілей і нотаток. Elegix робимо ми, тож пишемо й те, у чому інші кращі.",
    roundup: "Увесь список в одному місці: кому який застосунок підходить.",
    open: "Читати порівняння",
  },
};

const COMPARES = SEO_PAGE_PATHS.filter((p) => p.startsWith("/compare/")) as SeoPagePath[];
const ROUNDUP = SEO_PAGE_PATHS.find((p) => SEO_PAGE_KIND[p] === "compare" && !p.startsWith("/compare/"))!;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await paramsLang(params);
  return pageMeta(lang, "/compare", { title: PAGE[lang].title, description: PAGE[lang].description });
}

/** Every "Elegix vs …" page as a grid of cards, with the roundup of life balance apps first. */
export default async function Compare() {
  const lang = await getLang();
  const T = PAGE[lang];
  const url = `${SITE_URL}${langMeta(lang, "/compare").url}`;
  const cards = COMPARES.map((path) => {
    const p = seoPage(lang, path);
    const table = "table" in p.top[0] ? p.top[0].table : null;
    return { path, name: table?.head[1] ?? p.crumb, h: p.short, text: table?.rows[0]?.[1] ?? p.description };
  });
  const roundup = seoPage(lang, ROUNDUP);
  return (
    <main>
      <Breadcrumbs name={T.crumb} path={langMeta(lang, "/compare").url} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: T.title,
        description: T.description,
        url,
        inLanguage: lang,
        mainEntity: { "@type": "ItemList", itemListElement: [ROUNDUP, ...COMPARES].map((p, i) => ({ "@type": "ListItem", position: i + 1, name: seoPage(lang, p).short, url: `${SITE_URL}${langMeta(lang, p).url}` })) },
      }} />
      <article className={`section ${a.article}`} aria-labelledby="article-title">
        <header className={`container ${a.head} ${styles.wide}`}>
          <nav aria-label="Breadcrumb" className={a.crumbs}><Link href="/">Elegix</Link></nav>
          <span className="label">{T.label}</span>
          <h1 id="article-title" className={`display ${a.title}`}>{T.h1}</h1>
          <p className={a.lede}>{T.lede}</p>
        </header>
        <div className={`container ${styles.wide}`}>
          <Link href={ROUNDUP} className={styles.hubFeature}>
            <span className={styles.hubTitle}>{roundup.short}</span>
            <span className={styles.hubText}>{T.roundup}</span>
          </Link>
          <ul className={styles.hubGrid}>
            {cards.map((c) => (
              <li key={c.path}>
                <Link href={c.path} className={styles.hubCard}>
                  <span className={styles.hubTile}><BrandMark name={c.name} className={styles.hubMark} /></span>
                  <span className={styles.hubTitle}>{c.h}</span>
                  <span className={styles.hubText}>{c.text}</span>
                  <span className={styles.hubMore}>{T.open}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </article>
      <Join />
    </main>
  );
}
