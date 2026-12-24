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

function Name({ name, us }: { name: string; us: boolean }) {
  return <span className={`${styles.name} ${us ? styles.nameUs : ""}`}>{us ? <LogoMark className={styles.mark} /> : <span className={styles.initial} aria-hidden="true">{name[0]}</span>}{name}</span>;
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
                <span className={styles.tile}>{cmp.table.head[1][0]}</span>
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
            {p.sources && p.sources.length > 0 && (
              <section className={styles.sources}>
                <h2>{t.sources}</h2>
                <ul className={a.list}>{p.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener">{s.label}</a></li>)}</ul>
              </section>
            )}
          </div>
        </div>}
      </article>
      <Faq items={p.faq} />
      <Join source={`seo-${path.split("/").pop()}`} />
    </main>
  );
}
