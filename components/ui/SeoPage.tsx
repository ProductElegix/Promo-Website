import type { Metadata } from "next";
import Link from "@/components/ui/Lang";
import { getLang } from "@/lib/lang";
import { langMeta, pageMeta, paramsLang } from "@/lib/meta";
import { ui } from "@/lib/ui";
import { SITE_URL } from "@/lib/site";
import { SEO_PAGE_KIND, SEO_PAGE_UPDATED, seoPage, type SeoBlock, type SeoPagePath } from "@/lib/seo-pages";
import { BlockView } from "./Article";
import { Breadcrumbs, JsonLd } from "./JsonLd";
import { Inline, plainText } from "./Inline";
import { SeoTool } from "./SeoTools";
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

function Piece({ b }: { b: SeoBlock }) {
  if ("tool" in b) return <div data-tool={b.tool}><SeoTool name={b.tool} /></div>;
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
        <header className={`container ${a.head}`}>
          <nav aria-label={u.breadcrumb} className={a.crumbs}>
            <Link href="/">Elegix</Link>
            {kind === "tools" && <><span aria-hidden="true">/</span><Link href="/guides">{u.guides}</Link><span aria-hidden="true">/</span><Link href="/tools">{u.tools}</Link></>}
          </nav>
          <span className="label">{p.label}</span>
          <h1 id="article-title" className={`display ${a.title}`}>{p.h1}</h1>
          <p className={a.lede}><Inline text={p.lede} /></p>
          <p className={a.meta}>{t.updated} <time dateTime={SEO_PAGE_UPDATED}>{t.date(SEO_PAGE_UPDATED)}</time></p>
        </header>
        <div className={`container ${a.head} ${styles.wrap}`}>
          <div className={a.body}>
            {p.top.length > 0 && <div className={a.intro}>{p.top.map((b, i) => <Piece key={i} b={b} />)}</div>}
            {p.sections.map((s) => (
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
        </div>
      </article>
      <Faq items={p.faq} />
      <Join source={`seo-${path.split("/").pop()}`} />
    </main>
  );
}
