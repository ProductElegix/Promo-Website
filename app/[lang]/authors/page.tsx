import type { Metadata } from "next";
import Link from "@/components/ui/Lang";
import { authorsOf, type AuthorKind } from "@/lib/authors";
import { langMeta, pageMeta, paramsLang } from "@/lib/meta";
import { SITE_URL } from "@/lib/site";
import { ui } from "@/lib/ui";
import { contentOf } from "@/lib/l10n";
import { Breadcrumbs, JsonLd } from "@/components/ui/JsonLd";
import { Avatar } from "@/components/ui/Avatar";
import { Rich } from "@/components/ui/Rich";
import { RollText } from "@/components/ui/RollText";
import styles from "./authors.module.css";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await paramsLang(params);
  const t = ui(lang);
  return pageMeta(lang, "/authors", { title: t.authorsMetaTitle, description: t.authorsMetaDescription });
}

/**
 * Everyone who writes or checks something on the site, in three groups: the Elegix team, psychologists
 * and experts (lib/experts.ts), and people who shared a story. The team group shows every team member;
 * those who haven't written anything yet have no page of their own, so their card has no name link.
 * A group with nobody in it is left out. Below them: how pieces get checked, and a call for psychologists.
 */
export default async function AuthorsPage({ params }: Props) {
  const lang = await paramsLang(params);
  const t = ui(lang);
  const authors = authorsOf(lang);
  const { TEAM, FOOTER } = contentOf(lang);
  /** every team member, with the author page when there is one */
  const team = TEAM.members.map((m) => {
    const a = authors.find((x) => x.name === m.name);
    return a ?? { name: m.name, role: m.role, photo: m.photo, bio: m.bio ?? "", linkedin: m.linkedin, slug: "", credentials: undefined };
  });
  const path = langMeta(lang, "/authors").url;
  const groups: { kind: AuthorKind; title: string; lede?: string }[] = [
    { kind: "team", title: t.authorsTeam, lede: t.authorsTeamLede },
    { kind: "expert", title: t.authorsExperts },
    { kind: "story", title: t.authorsStories },
  ];
  return (
    <main>
      <Breadcrumbs name={t.authors} path={path} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: t.authorsMetaTitle,
        description: t.authorsMetaDescription,
        url: `${SITE_URL}${path}`,
        inLanguage: lang,
        about: { "@id": `${SITE_URL}/#organization` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: authors.map((a, i) => ({ "@type": "ListItem", position: i + 1, name: a.name, url: `${SITE_URL}${langMeta(lang, `/authors/${a.slug}`).url}` })),
        },
      }} />
      <section className={`on-dark ${styles.hero}`} data-theme="dark" aria-labelledby="authors-title">
        <div className="container">
          <div className={styles.heroInner} data-reveal>
            <span className="label">{t.authors}</span>
            <h1 id="authors-title" className="display h2"><Rich text={t.authorsTitle} /></h1>
            <p className="lede">{t.authorsLede}</p>
            <div className={styles.faces}>
              {team.map((m) => <Avatar key={m.name} name={m.name} photo={m.photo} size={64} />)}
            </div>
          </div>
        </div>
      </section>

      {groups.map(({ kind, title, lede }) => {
        const people = kind === "team" ? team : authors.filter((a) => a.kind === kind);
        if (people.length === 0) return null;
        return (
          <section key={kind} className="section" aria-labelledby={`authors-${kind}`}>
            <div className="container">
              <div className={styles.head} data-reveal>
                <h2 id={`authors-${kind}`} className="display h2">{title}</h2>
                {lede && <p className="lede">{lede}</p>}
              </div>
              <ul className={styles.grid}>
                {people.map((a) => (
                  <li key={a.name} className={styles.card} data-reveal>
                    <Avatar name={a.name} photo={a.photo} size={420} className={styles.photo} />
                    <div className={styles.body}>
                      <h3 className={styles.name}>{a.slug ? <Link href={`/authors/${a.slug}`}>{a.name}</Link> : a.name}</h3>
                      <p className={styles.role}>{a.role}</p>
                      {a.credentials && <p className={styles.credentials}>{a.credentials}</p>}
                      {a.bio && <p className={styles.bio}>{a.bio}</p>}
                      <div className={styles.links}>
                        {a.slug && <Link href={`/authors/${a.slug}`}>{t.authorProfile}<span className="visually-hidden"> ({a.name})</span></Link>}
                        {a.linkedin && <a href={a.linkedin} target="_blank" rel="noopener">LinkedIn<span className="visually-hidden"> ({a.name})</span></a>}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <section className={`section ${styles.checkSection}`} aria-labelledby="authors-check">
        <div className="container">
          <div className={styles.head} data-reveal>
            <h2 id="authors-check" className="display h2"><Rich text={t.authorsCheckTitle} /></h2>
          </div>
          <ol className={styles.steps}>
            {t.authorsCheck.map((c, i) => (
              <li key={c.title} className={styles.step} data-reveal>
                <span className={styles.stepNum} aria-hidden="true">{i + 1}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
          <p className={styles.more}><Link href="/guides/how-we-write-guides" className="btn ghost"><RollText>{t.authorsHowWeWrite}</RollText></Link></p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="authors-join">
        <div className={`on-dark ${styles.join}`} data-theme="dark" data-reveal>
          <span className="label">{t.authorsExperts}</span>
          <h2 id="authors-join" className="display h2"><Rich text={t.authorsJoinTitle} /></h2>
          <p className="lede">{t.authorsJoinText}</p>
          <a href={`mailto:${FOOTER.email}?subject=${encodeURIComponent(t.authorsJoinSubject)}`} className="btn"><RollText>{t.authorsJoinCta}</RollText></a>
        </div>
      </section>
    </main>
  );
}
