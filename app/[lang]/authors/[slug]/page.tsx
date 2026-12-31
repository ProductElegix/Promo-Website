import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/ui/Lang";
import { notFound } from "next/navigation";
import { AUTHORS, authorBySlug, type AuthorPage } from "@/lib/authors";
import { contentOf } from "@/lib/l10n";
import { OG_IMAGE, SITE_URL, founderPerson } from "@/lib/site";
import { langMeta, paramsLang } from "@/lib/meta";
import { ui } from "@/lib/ui";
import { Breadcrumbs, JsonLd } from "@/components/ui/JsonLd";
import { GuideCards } from "@/components/ui/GuideCards";
import styles from "@/components/ui/Article.module.css";
import { RollText } from "@/components/ui/RollText";

export const dynamicParams = false;
export const generateStaticParams = () => AUTHORS.map((a) => ({ slug: a.slug }));

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await paramsLang(params);
  const a = authorBySlug((await params).slug, lang);
  if (!a) return {};
  const lm = langMeta(lang, `/authors/${a.slug}`);
  const title = `${a.name}, ${a.role}: ${ui(lang).authorMetaSuffix}`;
  const description = ui(lang).authorDescription(a.bio, a.name).slice(0, 300);
  return {
    title: { absolute: title }, description,
    ...(lm.robots ? { robots: lm.robots } : {}),
    alternates: lm.alternates,
    openGraph: { title, description, url: lm.url, siteName: "Elegix", type: "profile", locale: lm.locale, images: a.photo ? [{ url: a.photo, alt: a.name }] : [OG_IMAGE] },
  };
}

/** An author's page: who they are, their links, and everything they wrote on the site. */
export default async function AuthorPage({ params }: Props) {
  const lang = await paramsLang(params);
  const t = ui(lang);
  const a = authorBySlug((await params).slug, lang);
  if (!a) notFound();
  const path = langMeta(lang, `/authors/${a.slug}`).url;
  const isFounder = a.name === contentOf(lang).TRUST.founder.name;
  const person = isFounder
    ? { ...founderPerson(contentOf("en").TRUST.founder), url: `${SITE_URL}${path}`, description: a.bio }
    : {
      "@type": "Person", name: a.name, jobTitle: a.role, description: a.bio, url: `${SITE_URL}${path}`,
      ...(a.photo ? { image: `${SITE_URL}${a.photo}` } : {}),
      ...(a.linkedin ? { sameAs: [a.linkedin] } : {}),
      ...(a.credentials ? { hasCredential: { "@type": "EducationalOccupationalCredential", name: a.credentials } } : {}),
      ...(a.specialties?.length ? { knowsAbout: a.specialties } : {}),
      ...(a.kind !== "expert" ? { worksFor: { "@id": `${SITE_URL}/#organization` } } : {}),
    };
  return (
    <main>
      <Breadcrumbs name={a.name} path={path} parents={[{ name: t.authors, path: langMeta(lang, "/authors").url }]} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: `${SITE_URL}${path}`,
        inLanguage: lang,
        mainEntity: person,
        hasPart: [...a.writes, ...a.reviewed].slice(0, 30).map((w) => ({ "@type": "Article", headline: w.title, url: `${SITE_URL}${langMeta(lang, w.href).url}`, dateModified: w.date })),
      }} />
      <section className={`section ${styles.article}`} aria-labelledby="author-title">
        <header className={`container ${styles.head}`}>
          <nav aria-label={t.breadcrumb} className={styles.crumbs}>
            <Link href="/">Elegix</Link><span aria-hidden="true">/</span><Link href="/authors">{t.authors}</Link>
          </nav>
          <div className={styles.author} style={{ width: "100%" }}>
            {a.photo && <div className={styles.authorPhoto}><Image src={a.photo} alt={a.name} fill sizes="96px" priority /></div>}
            <div>
              <h1 id="author-title" className={styles.authorName} style={{ fontSize: 28 }}>{a.name}</h1>
              <p className={styles.authorRole}>{a.role}</p>
              {a.credentials && <p className={styles.authorRole}>{a.credentials}</p>}
              <p className={styles.authorBio}>{a.bio}</p>
              {a.story && <Link href={a.story} className="btn" style={{ marginTop: 16, marginRight: 16 }}><RollText>{t.readStory}</RollText></Link>}
              {a.linkedin && <a href={a.linkedin} target="_blank" rel="noopener me" className={styles.authorLink}>LinkedIn</a>}
            </div>
          </div>
        </header>
      </section>
      {a.writes.length > 0 && (
        <section className="section" aria-labelledby="author-writes" style={{ paddingTop: 0 }}>
          <div className="container">
            <h2 id="author-writes" className={styles.relatedTitle}>{t.piecesBy(a.writes.length, a.name.split(" ")[0])}</h2>
            <GuideCards cards={a.writes.map(card)} />
          </div>
        </section>
      )}
      {a.reviewed.length > 0 && (
        <section className="section" aria-labelledby="author-reviewed" style={{ paddingTop: 0 }}>
          <div className="container">
            <h2 id="author-reviewed" className={styles.relatedTitle}>{t.reviewedPieces(a.reviewed.length, a.name.split(" ")[0])}</h2>
            <GuideCards cards={a.reviewed.map(card)} />
          </div>
        </section>
      )}
    </main>
  );
}

const OG_IMAGE_SLOT = { src: OG_IMAGE.url, alt: "", brief: "", ratio: "16 / 10" };
const card = (w: AuthorPage["writes"][number]) => ({ href: w.href, title: w.title, text: w.text, media: w.media ?? OG_IMAGE_SLOT, meta: w.label, areas: w.areas });
