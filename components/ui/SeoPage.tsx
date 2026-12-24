import type { Metadata } from "next";
import Link from "@/components/ui/Lang";
import { getLang } from "@/lib/lang";
import { langMeta, pageMeta, paramsLang } from "@/lib/meta";
import { ui } from "@/lib/ui";
import { SITE_URL } from "@/lib/site";
import { SEO_PAGE_KIND, SEO_PAGE_UPDATED, seoPage, type SeoBlock, type SeoPage as SeoPageData, type SeoPagePath } from "@/lib/seo-pages";
import type { Block } from "@/lib/guides";
import { BlockView } from "./Article";
import { Breadcrumbs, JsonLd } from "./JsonLd";
import { Inline, plainText } from "./Inline";
import { SeoTool } from "./SeoTools";
import { LogoMark } from "./Logo";
import { Faq } from "@/components/sections/Faq";
import { Join } from "@/components/sections/Join";
import a from "./Article.module.css";
import styles from "./SeoPage.module.css";

const T = {
  en: { updated: "Updated", date: (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) },
  uk: { updated: "Оновлено", date: (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("uk-UA", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) },
};

/** generateMetadata for app/[lang]/<path>/page.tsx */
export function seoPageMetadata(path: SeoPagePath) {
  return async ({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> => {
    const lang = await paramsLang(params);
    const p = seoPage(lang, path);
    return pageMeta(lang, path, { title: p.title, description: p.description });
  };
}

function Piece({ b, wide = false, tones = false }: { b: SeoBlock; wide?: boolean; tones?: boolean }) {
  if ("tool" in b) return <div data-tool={b.tool}><SeoTool name={b.tool} /></div>;
  if (wide && "table" in b && b.table.head.length === 3) {
    const [, h2, h3] = b.table.head;
    return (
      <div className={styles.bands}>
        {b.table.rows.map((row, i) => (
          <div key={row[0]} className={`${styles.bandCard} ${tones ? styles[`tone${i}`] : ""}`}>
            <p className={styles.bandRange}><Inline text={row[0]} /></p>
            <p className={styles.bandWhat}><span className="visually-hidden">{h2}: </span><Inline text={row[1]} /></p>
            <p className={styles.bandNext}><span className={styles.bandLabel}>{h3}</span><Inline text={row[2]} /></p>
          </div>
        ))}
      </div>
    );
  }
  if (wide && "steps" in b) {
    return (
      <ol className={styles.stepGrid}>
        {b.steps.map((st, i) => (
          <li key={st.title} className={styles.stepCard}>
            <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
            <p className={styles.stepTitle}>{st.title}</p>
            <p className={styles.stepText}><Inline text={st.text} /></p>
          </li>
        ))}
      </ol>
    );
  }
  if ("table" in b) {
    return (
      <figure className={styles.tableWrap}>
        <div className={styles.scroll}>
          <table className={styles.table}>
            <thead><tr>{b.table.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {b.table.rows.map((r) => (
                <tr key={r[0]}>{r.map((cell, i) => (i === 0 ? <th key={i} scope="row"><Inline text={cell} /></th> : <td key={i}><Inline text={cell} /></td>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
        {b.table.caption && <figcaption className={styles.caption}>{b.table.caption}</figcaption>}
      </figure>
    );
  }
  return <BlockView b={b} />;
}

type Table = Extract<SeoBlock, { table: unknown }>["table"];
type Section = SeoPageData["sections"][number];
const paras = (s: Section) => s.blocks.filter((b): b is Extract<Block, { p: string }> => "p" in b).map((b) => b.p);
const items = (s: Section) => s.blocks.flatMap((b) => ("list" in b ? b.list : []));

/**
 * A /compare/… page reads its own data by shape: a two-product table on top, then "the short answer" (one paragraph per
 * product), then "where they are better" and "where we are better" (one list each). Those become a verdict pair, a dark
 * comparison band and two strength cards; anything after them renders as a normal article. Pages of another shape get null.
 */
function compareLayout(p: SeoPageData) {
  const first = p.top[0];
  const table = first && "table" in first && first.table.head.length === 3 ? first.table : null;
  const [answer, themBetter, usBetter, ...rest] = p.sections;
  if (!table || !answer || !themBetter || !usBetter) return null;
  const verdict = paras(answer);
  if (verdict.length !== 2 || items(themBetter).length === 0 || items(usBetter).length === 0) return null;
  return { table, answer, verdict, themBetter, usBetter, rest };
}

/**
 * Other products' marks, from Simple Icons (CC0, simpleicons.org), shown only to name the product being compared.
 * The trademarks stay their owners'. A product without one here gets its initial.
 */
/** App icons from each app's own site, for products Simple Icons doesn't have (public/brands). */
const BRAND_IMAGES: Record<string, string> = {
  Griply: "/brands/griply.png",
  Finch: "/brands/finch.svg",
  Fabulous: "/brands/fabulous.png",
  Sunsama: "/brands/sunsama.png",
};

const BRANDS: Record<string, { path: string; color: string; box?: string }> = {
  Notion: { color: "#000000", path: "M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" },
  Todoist: { color: "#E44332", path: "M21 0H3C1.35 0 0 1.35 0 3v3.858s3.854 2.24 4.098 2.38c.31.18.694.177 1.004 0 .26-.147 8.02-4.608 8.136-4.675.279-.161.58-.107.748-.01.164.097.606.348.84.48.232.134.221.502.013.622l-9.712 5.59c-.346.2-.69.204-1.048.002C3.478 10.907.998 9.463 0 8.882v2.02l4.098 2.38c.31.18.694.177 1.004 0 .26-.147 8.02-4.609 8.136-4.676.279-.16.58-.106.748-.008.164.096.606.347.84.48.232.133.221.5.013.62-.208.121-9.288 5.346-9.712 5.59-.346.2-.69.205-1.048.002C3.478 14.951.998 13.506 0 12.926v2.02l4.098 2.38c.31.18.694.177 1.004 0 .26-.147 8.02-4.609 8.136-4.676.279-.16.58-.106.748-.009.164.097.606.348.84.48.232.133.221.502.013.622l-9.712 5.59c-.346.199-.69.204-1.048.001C3.478 18.994.998 17.55 0 16.97V21c0 1.65 1.35 3 3 3h18c1.65 0 3-1.35 3-3V3c0-1.65-1.35-3-3-3z" },
  TickTick: { color: "#4772FA", path: "M12 0C5.383 0 0 5.383 0 12s5.383 12 12 12 12-5.383 12-12h-2.7c0 5.128-4.172 9.3-9.3 9.3-5.128 0-9.3-4.172-9.3-9.3 0-5.128 4.172-9.3 9.3-9.3V0Zm7.4 2.583-7.505 9.371L8.388 9.08l-2.002 2.436 4.741 3.888a1.573 1.573 0 0 0 2.231-.233l8.504-10.617L19.4 2.583Z" },
  Things: { color: "#2473E7", path: "m15.815 0 1.099.003c.492.01 1.138.013 1.856.165.713.147 1.489.49 2.086 1.04a3.94 3.94 0 0 1 1.167 1.911c.178.664.193 1.264.211 1.722l.021 1.026.016.905.047 2.685.049 2.71.016.925.016 1.055v.071c0 .338-.004.741-.062 1.193l-.636 4.978-.089.495a3.8 3.8 0 0 1-1.064 1.902c-.56.55-1.303.896-1.99 1.044-.693.153-1.32.158-1.796.167L15.698 24H8.3l-1.065-.003c-.477-.01-1.102-.014-1.795-.167-.687-.148-1.43-.494-1.991-1.044a3.8 3.8 0 0 1-1.064-1.902l-.088-.495-.637-4.978a9 9 0 0 1-.06-1.193v-.072l.015-1.054.016-.926.048-2.709.047-2.685.016-.905.02-1.026c.019-.458.034-1.059.212-1.722.173-.658.56-1.37 1.166-1.911.6-.55 1.376-.893 2.089-1.04C5.947.016 6.593.012 7.085.003L8.183 0zm1.625 4.203H6.196c-.149.003-.346.005-.566.051a1.35 1.35 0 0 0-.636.32c-.173.157-.295.36-.353.584-.055.203-.058.386-.063.526l-.005.335-.129 10.284-.003.16.018.017q.135.127.292.229l.039.025.198.105.359.139.344.084.397.064.396.049.257.031.25.035.408.076.188.046.173.052.102.036.098.037c.258.104.421.228.507.341.106.143.114.27.124.368l.011.217.012.255.038.887.039.86.009.2.005.103c.005.046.009.105.06.17s.16.138.335.19l.043.013q.276.072.561.09l.537.017h3.514l.537-.016c.19-.014.397-.044.563-.092l.039-.012c.176-.052.288-.124.337-.19.051-.065.055-.124.06-.17l.006-.104.008-.2.038-.859.038-.887.01-.255.013-.217c.01-.098.018-.225.125-.368.085-.114.25-.238.51-.342l.095-.037.102-.035.174-.052.186-.047.411-.075.247-.035.256-.03.399-.051.399-.063.341-.083.358-.138.195-.104.042-.026q.168-.11.314-.249l-.002-.159-.131-10.284-.006-.335c-.005-.141-.008-.323-.061-.526a1.2 1.2 0 0 0-.353-.584c-.18-.162-.4-.272-.636-.32-.22-.046-.418-.048-.567-.05zm-2.941 13.986-.009.182-.082 1.893h-.003l-.138.017-.023.001-.505.016h-3.485l-.504-.016-.161-.018h-.004l-.082-1.893-.01-.182zm1.427-11.177a.78.78 0 0 1 .722.093.67.67 0 0 1 .251.641c-.045.229-.232.421-.48.723a50 50 0 0 0-3.836 5.257c-.308.575-.593.808-.9.844-.308.037-.64-.123-1.087-.613l-1.824-1.755c-.29-.28-.488-.456-.57-.692a.66.66 0 0 1 .175-.72c.2-.182.512-.233.764-.16.253.074.445.27.741.539l1.546 1.417a51 51 0 0 1 3.844-4.982c.261-.293.425-.502.654-.592" },
  Obsidian: { color: "#7C3AED", path: "M19.355 18.538a68.967 68.959 0 0 0 1.858-2.954.81.81 0 0 0-.062-.9c-.516-.685-1.504-2.075-2.042-3.362-.553-1.321-.636-3.375-.64-4.377a1.707 1.707 0 0 0-.358-1.05l-3.198-4.064a3.744 3.744 0 0 1-.076.543c-.106.503-.307 1.004-.536 1.5-.134.29-.29.6-.446.914l-.31.626c-.516 1.068-.997 2.227-1.132 3.59-.124 1.26.046 2.73.815 4.481.128.011.257.025.386.044a6.363 6.363 0 0 1 3.326 1.505c.916.79 1.744 1.922 2.415 3.5zM8.199 22.569c.073.012.146.02.22.02.78.024 2.095.092 3.16.29.87.16 2.593.64 4.01 1.055 1.083.316 2.198-.548 2.355-1.664.114-.814.33-1.735.725-2.58l-.01.005c-.67-1.87-1.522-3.078-2.416-3.849a5.295 5.295 0 0 0-2.778-1.257c-1.54-.216-2.952.19-3.84.45.532 2.218.368 4.829-1.425 7.531zM5.533 9.938c-.023.1-.056.197-.098.29L2.82 16.059a1.602 1.602 0 0 0 .313 1.772l4.116 4.24c2.103-3.101 1.796-6.02.836-8.3-.728-1.73-1.832-3.081-2.55-3.831zM9.32 14.01c.615-.183 1.606-.465 2.745-.534-.683-1.725-.848-3.233-.716-4.577.154-1.552.7-2.847 1.235-3.95.113-.235.223-.454.328-.664.149-.297.288-.577.419-.86.217-.47.379-.885.46-1.27.08-.38.08-.72-.014-1.043-.095-.325-.297-.675-.68-1.06a1.6 1.6 0 0 0-1.475.36l-4.95 4.452a1.602 1.602 0 0 0-.513.952l-.427 2.83c.672.59 2.328 2.316 3.335 4.711.09.21.175.43.253.653z" },
  // the gryphon from Habitica's own logo (github.com/HabitRPG/habitica, website/client/src/assets/svg/logo.svg)
  Habitica: { color: "#6133B4", box: "0 -1 27 30", path: "M24.052 26.3c-.832-.09-.841-.462-.832-5.421 0 0-.083-.312.395-.582.477-.27 1.93-2.679 1.037-4.734-.892-2.056-.248-1.952.125-1.744.374.208.554-.055.332-1.183-.457-2.325-1.17-3.113-2.851-4.162-1.104-.69-.704-1.94.866-1.848.766.045.766.046.862-.555.152-.947-.15-2.565-1.327-2.788-.81-.154-1.817.713-3.015.109-1.198-.604-3.178.904-3.988 1.254s-1.479.354-2.403.331c-.925-.022.49 1.531 1.906 1.881 1.216.3.743.516.674 1.51-.078 1.113.24 1.59-.279 1.707-.796.178-1.686-1.961-3.052-2.857C9.4 5.183 7.56 6.152 2.15.201 1.211-.83 1.592 2.36 2.17 4.063c1.543 4.55 4.532 5.153 5.942 5.29 1.18.116 1.984-.158 1.984.297 0 .33-1.391.48-1.93.482a9.469 9.469 0 0 1-1.762-.173c-1.073-.2.569 2.535 1.624 3.402 1.78 1.465 3.818 2.014 5.456 2.18.473.048 1.146.04 1.146.41 0 .352-.354.438-.773.441-2.294.017-3.612 1.849-3.986 3.967-.237 1.346-.06 2.868-.035 4.005l.09.812c.18 1.426-4.948 1.975-5.627-.322-.743-2.51 3.309-3.837 3.383-6.232.047-1.509-1.333-2.194-1.333-2.194V14.224H4.76v-1.587H3.174V11.05H1.587v4.761h1.587V17.4h2.613c.594 0 1.07.392 1.015 1.24-.137 2.093-4.589 3.379-3.365 6.716.884 2.41 4.696 2.441 8.513 2.441l7.118-.006c.222 0 .534-.107.08-1.255-.367-.927-1.632-.276-2.706-.276-1.137 0-1.176-.96-.446-1.973.446-.618 1.014-1.078 1.979-1.527 1.486-.693 2.617.198 3.174.963.8 1.099 1.054 2.355.348 2.552-.851.238-1.113.27-1.141 1.08-.022.581.256.422 1.595.422h4.445c.688 0 .637-.53-.055-1.45-.491-.653-1.028.11-2.289-.027z" },
};

export function BrandMark({ name, className }: { name: string; className?: string }) {
  const b = BRANDS[name];
  // eslint-disable-next-line @next/next/no-img-element
  if (!b && BRAND_IMAGES[name]) return <img className={className} src={BRAND_IMAGES[name]} alt="" aria-hidden="true" />;
  if (!b) return <span className={className} aria-hidden="true">{name[0]}</span>;
  return <svg className={className} viewBox={b.box ?? "0 0 24 24"} aria-hidden="true" style={{ color: b.color }}><path fill="currentColor" d={b.path} /></svg>;
}

function Name({ name, us }: { name: string; us: boolean }) {
  return <span className={`${styles.name} ${us ? styles.nameUs : ""}`}>{us ? <LogoMark className={styles.mark} /> : <span className={styles.initial}><BrandMark name={name} className={styles.initialMark} /></span>}{name}</span>;
}

function CompareBand({ table }: { table: Table }) {
  const [, them, us] = table.head;
  return (
    <section className={`on-dark ${styles.band}`} aria-label={`${them} / ${us}`}>
      <div className={`container ${styles.wide}`}>
        <div className={styles.grid} role="table">
          <div role="row" className={`${styles.gridRow} ${styles.gridHead}`}>
            <span role="columnheader" className={styles.gridLabel}><span className="visually-hidden">{table.head[0]}</span></span>
            <span role="columnheader" className={styles.gridThem}><Name name={them} us={false} /></span>
            <span role="columnheader" className={styles.gridUs}><Name name={us} us /></span>
          </div>
          {table.rows.map((r) => (
            <div role="row" key={r[0]} className={styles.gridRow}>
              <span role="rowheader" className={styles.gridLabel}>{r[0]}</span>
              <span role="cell" className={styles.gridThem}><Inline text={r[1]} /></span>
              <span role="cell" className={styles.gridUs}><Inline text={r[2]} /></span>
            </div>
          ))}
        </div>
        {table.caption && <p className={styles.bandCaption}>{table.caption}</p>}
      </div>
    </section>
  );
}

function Strengths({ s, name, us }: { s: Section; name: string; us: boolean }) {
  return (
    <section className={`${styles.card} ${us ? styles.cardUs : ""}`}>
      <Name name={name} us={us} />
      <h2 className={styles.cardTitle}>{s.h2}</h2>
      <ul className={styles.checks}>{items(s).map((i) => <li key={i}><Inline text={i} /></li>)}</ul>
    </section>
  );
}

/**
 * A free tool page (/tools/…), a comparison (/compare/…) or the roundup of life balance apps: a plain article with the tool
 * or the comparison table first, the sections, then the FAQ and early access sections.
 */
export async function SeoPage({ path }: { path: SeoPagePath }) {
  const lang = await getLang();
  const t = T[lang];
  const u = ui(lang);
  const p = seoPage(lang, path);
  const kind = SEO_PAGE_KIND[path];
  const cmp = path.startsWith("/compare/") ? compareLayout(p) : null;
  const tool = kind === "tools";
  const url = `${SITE_URL}${langMeta(lang, path).url}`;
  const parents = kind === "tools"
    ? [{ name: u.guides, path: langMeta(lang, "/guides").url }, { name: u.tools, path: langMeta(lang, "/tools").url }]
    : cmp ? [{ name: u.comparisons, path: langMeta(lang, "/compare").url }] : [];

  return (
    <main>
      <Breadcrumbs name={p.crumb} path={langMeta(lang, path).url} parents={parents} />
      <JsonLd data={kind === "tools"
        ? { "@context": "https://schema.org", "@type": "WebApplication", name: p.h1, description: p.description, url, inLanguage: lang, applicationCategory: "LifestyleApplication", operatingSystem: "Any", browserRequirements: "Requires JavaScript", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@id": `${SITE_URL}/#organization` } }
        : { "@context": "https://schema.org", "@type": "Article", headline: p.h1, description: p.description, url, inLanguage: lang, dateModified: SEO_PAGE_UPDATED, author: { "@id": `${SITE_URL}/#organization` }, publisher: { "@id": `${SITE_URL}/#organization` } }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
      }} />
      <article className={`section ${a.article}`} aria-labelledby="article-title">
        <header className={`container ${a.head} ${cmp || tool ? styles.wide : ""}`}>
          <nav aria-label={u.breadcrumb} className={a.crumbs}>
            <Link href="/">Elegix</Link>
            {kind === "tools" && <><span aria-hidden="true">/</span><Link href="/guides">{u.guides}</Link><span aria-hidden="true">/</span><Link href="/tools">{u.tools}</Link></>}
            {cmp && <><span aria-hidden="true">/</span><Link href="/compare">{u.comparisons}</Link></>}
          </nav>
          <span className="label">{p.label}</span>
          <h1 id="article-title" className={`display ${a.title}`}>{p.h1}</h1>
          <p className={a.lede}><Inline text={p.lede} /></p>
          {p.facts && <ul className={styles.facts}>{p.facts.map((f) => <li key={f}>{f}</li>)}</ul>}
          <p className={a.meta}>{t.updated} <time dateTime={SEO_PAGE_UPDATED}>{t.date(SEO_PAGE_UPDATED)}</time></p>
        </header>
        {tool && (
          <>
            <div className={`container ${styles.wide} ${styles.toolTop}`}>{p.top.map((b, i) => <Piece key={i} b={b} />)}</div>
            <div className={`container ${styles.wide} ${styles.toolBody}`}>
              {p.sections.map((s) => (
                <section key={s.h2} className={styles.toolRow}>
                  <h2 className={styles.sectionTitle}>{s.h2}</h2>
                  <div className={`${a.body} ${styles.toolCol}`}>{s.blocks.map((b, i) => <Piece key={i} b={b} wide tones={path === "/tools/burnout-test"} />)}</div>
                </section>
              ))}
            </div>
          </>
        )}
        {cmp && (
          <div className={`container ${styles.wide}`}>
            <div className={styles.banner} aria-hidden="true">
              <LogoMark className={styles.bannerArt} />
              <div className={styles.versus}>
                <span className={`${styles.tile} ${styles.tileUs}`}><LogoMark className={styles.tileMark} /></span>
                <span className={styles.vs}>vs</span>
                <span className={styles.tile}><BrandMark name={cmp.table.head[1]} className={styles.tileBrand} /></span>
              </div>
            </div>
          </div>
        )}
        {cmp && (
          <>
            <section className={`container ${styles.wide} ${styles.verdict}`} aria-labelledby="verdict-title">
              <h2 id="verdict-title" className={styles.sectionTitle}>{cmp.answer.h2}</h2>
              <div className={styles.pair}>
                {cmp.verdict.map((v, i) => (
                  <div key={i} className={`${styles.card} ${i === 1 ? styles.cardUs : ""}`}>
                    <Name name={cmp.table.head[i + 1]} us={i === 1} />
                    <p className={styles.cardText}><Inline text={v} /></p>
                  </div>
                ))}
              </div>
            </section>
            <CompareBand table={cmp.table} />
            <div className={`container ${styles.wide} ${styles.pair} ${styles.strengths}`}>
              <Strengths s={cmp.themBetter} name={cmp.table.head[1]} us={false} />
              <Strengths s={cmp.usBetter} name={cmp.table.head[2]} us />
            </div>
          </>
        )}
        {!tool && <div className={`container ${a.head} ${styles.wrap} ${cmp ? styles.wide : ""}`}>
          <div className={a.body}>
            {!cmp && p.top.length > 0 && <div className={a.intro}>{p.top.map((b, i) => <Piece key={i} b={b} />)}</div>}
            {(cmp ? cmp.rest : p.sections).map((s) => (
              <section key={s.h2}>
                <h2>{s.h2}</h2>
                {s.blocks.map((b, i) => <Piece key={i} b={b} />)}
              </section>
            ))}
          </div>
        </div>}
      </article>
      <Faq items={p.faq} />
      <Join source={`seo-${path.split("/").pop()}`} />
    </main>
  );
}
