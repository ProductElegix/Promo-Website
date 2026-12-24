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
  en: { updated: "Updated", sources: "Sources", date: (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) },
  uk: { updated: "Оновлено", sources: "Джерела", date: (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("uk-UA", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) },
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
const BRANDS: Record<string, { path: string; color: string }> = {
  Notion: { color: "#000000", path: "M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" },
  Todoist: { color: "#E44332", path: "M21 0H3C1.35 0 0 1.35 0 3v3.858s3.854 2.24 4.098 2.38c.31.18.694.177 1.004 0 .26-.147 8.02-4.608 8.136-4.675.279-.161.58-.107.748-.01.164.097.606.348.84.48.232.134.221.502.013.622l-9.712 5.59c-.346.2-.69.204-1.048.002C3.478 10.907.998 9.463 0 8.882v2.02l4.098 2.38c.31.18.694.177 1.004 0 .26-.147 8.02-4.609 8.136-4.676.279-.16.58-.106.748-.008.164.096.606.347.84.48.232.133.221.5.013.62-.208.121-9.288 5.346-9.712 5.59-.346.2-.69.205-1.048.002C3.478 14.951.998 13.506 0 12.926v2.02l4.098 2.38c.31.18.694.177 1.004 0 .26-.147 8.02-4.609 8.136-4.676.279-.16.58-.106.748-.009.164.097.606.348.84.48.232.133.221.502.013.622l-9.712 5.59c-.346.199-.69.204-1.048.001C3.478 18.994.998 17.55 0 16.97V21c0 1.65 1.35 3 3 3h18c1.65 0 3-1.35 3-3V3c0-1.65-1.35-3-3-3z" },
};

function BrandMark({ name, className }: { name: string; className?: string }) {
  const b = BRANDS[name];
  if (!b) return <span className={className} aria-hidden="true">{name[0]}</span>;
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true" style={{ color: b.color }}><path fill="currentColor" d={b.path} /></svg>;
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
 * or the comparison table first, the sections, the sources, then the FAQ and early access sections.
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
    : [];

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
              {p.sources && p.sources.length > 0 && (
                <section className={styles.toolRow}>
                  <h2 className={styles.sectionTitle}>{t.sources}</h2>
                  <ul className={`${a.list} ${styles.toolCol} ${a.body}`}>{p.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener">{s.label}</a></li>)}</ul>
                </section>
              )}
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
