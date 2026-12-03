import type { Metadata } from "next";
import Link from "@/components/ui/Lang";
import { getLang } from "@/lib/lang";
import { contentOf } from "@/lib/l10n";
import { langMeta, pageMeta, paramsLang } from "@/lib/meta";
import { ui } from "@/lib/ui";
import type { Lang } from "@/lib/i18n";
import { appLanding, type AppLandingSlug } from "@/lib/app-landings";
import { Breadcrumbs, JsonLd } from "./JsonLd";
import { Inline, plainText } from "./Inline";
import { Phone } from "./Phone";
import { Rich } from "./Rich";
import { RollText } from "./RollText";
import { WaitlistForm } from "./WaitlistForm";
import article from "./Article.module.css";
import styles from "./AppLandingPage.module.css";

const T = {
  en: {
    forYou: "This is for you if you want to",
    how: "How it works",
    week: "A week with Elegix",
    testers: "What an early tester says",
    read: "Read next",
    questions: "Questions people ask",
    check: "Take the free Life Balance Check",
    step: "Step",
  },
  uk: {
    forYou: "Це для тебе, якщо ти хочеш",
    how: "Як це працює",
    week: "Тиждень з Elegix",
    testers: "Що каже перший тестувальник",
    read: "Що почитати далі",
    questions: "Питання, які ставлять люди",
    check: "Пройти безкоштовну перевірку балансу",
    step: "Крок",
  },
} satisfies Record<Lang, Record<string, string>>;

/** Which real app screen sits next to the headline: the radar for balance pages, the plan for goals and habits. */
const SCREEN: Record<AppLandingSlug, number> = {
  "wheel-of-life-app": 1,
  "life-balance-app": 1,
  "work-life-balance-app": 1,
  "burnout-prevention-app": 1,
  "goal-setting-app": 2,
  "habit-tracker-app": 2,
  "life-planner-app": 2,
  "weekly-review-app": 1,
};

const pathOf = (slug: AppLandingSlug) => `/${slug}`;

/** generateMetadata for app/[lang]/<slug>/page.tsx */
export function appLandingMetadata(slug: AppLandingSlug) {
  return async ({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> => {
    const lang = await paramsLang(params);
    const p = appLanding(lang, slug);
    return pageMeta(lang, pathOf(slug), { title: p.title, description: p.description });
  };
}

/**
 * An "Elegix for…" page (lib/app-landings.ts): headline with a real app screen, who it's for, 3 steps,
 * a week with the app, a tester quote, guides and tools to read next, FAQ, and the early access form.
 */
export async function AppLandingPage({ slug }: { slug: AppLandingSlug }) {
  const lang = await getLang();
  const t = T[lang];
  const u = ui(lang);
  const c = contentOf(lang);
  const p = appLanding(lang, slug);
  const screen = c.APP.screens[SCREEN[slug]]?.media;
  const quote = c.TESTERS.quotes[0];
  return (
    <main>
      <Breadcrumbs name={p.label} path={langMeta(lang, pathOf(slug)).url} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
      }} />

      <article className={`section ${article.article}`} aria-labelledby="landing-title">
        <header className={`container ${styles.hero}`}>
          <div className={styles.heroText}>
            <nav aria-label={u.breadcrumb} className={article.crumbs}>
              <Link href="/">Elegix</Link><span aria-hidden="true">/</span><span>{p.label}</span>
            </nav>
            <h1 id="landing-title" className={`display ${article.title}`}>{p.h1}</h1>
            <p className={article.lede}>{p.lede}</p>
            <div className={styles.actions}>
              <a href="#join" className="btn lime" data-cta="landing-hero"><RollText>{u.getEarlyAccess}</RollText></a>
              <Link href="/#check" className="btn ghost"><RollText>{t.check}</RollText></Link>
            </div>
            <ul className={styles.trust}>{c.HERO.trust.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          {screen && <div className={styles.heroPhone}><Phone screen={screen} priority /></div>}
        </header>

        <div className={`container ${styles.wide}`}>
          <section aria-labelledby="for-you-title">
            <h2 id="for-you-title" className={styles.h2}>{t.forYou}</h2>
            <ul className={styles.cards}>
              {p.forYou.map((f) => (
                <li key={f.title}><h3>{f.title}</h3><p>{f.text}</p></li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="how-title">
            <h2 id="how-title" className={styles.h2}>{t.how}</h2>
            <ol className={styles.steps}>
              {p.steps.map((s, i) => (
                <li key={s.title}>
                  <span className={styles.num}>{t.step} {i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="week-title">
            <h2 id="week-title" className={styles.h2}>{t.week}</h2>
            <ol className={styles.week}>
              {p.week.map((w) => (
                <li key={w.when}>
                  <span className={styles.when}>{w.when}</span>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {quote && (
            <section aria-labelledby="tester-title" className={styles.quote}>
              <h2 id="tester-title" className={styles.quoteLabel}>{t.testers}</h2>
              <blockquote>
                <p>{quote.text}</p>
                <footer>{quote.name}, {quote.role}</footer>
              </blockquote>
            </section>
          )}

          <div className={`${article.body} ${styles.narrow}`}>
            <section id="read">
              <h2>{t.read}</h2>
              <ul className={article.list}>
                {p.read.map((r) => <li key={r.href}><Link href={r.href}>{r.label}</Link></li>)}
              </ul>
            </section>
            <section id="questions">
              <h2>{t.questions}</h2>
              <div className={article.faq}>
                {p.faq.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}<span className={article.plus} aria-hidden="true" /></summary>
                    <p><Inline text={f.a} /></p>
                  </details>
                ))}
              </div>
            </section>
          </div>
        </div>
      </article>

      <section id="join" className={`section ${article.ctaSection} ${styles.join}`} aria-labelledby="cta-title">
        <div className="container">
          <div className={`on-dark grain ${article.cta}`}>
            <h2 id="cta-title" className="display h2"><Rich text={p.cta.title} /></h2>
            <p className="lede">{p.cta.text}</p>
            <div className={article.ctaForm}><WaitlistForm source={`lp-${slug}`} variant="glass" placeholder={u.yourEmail} buttonLabel={u.getEarlyAccess} /></div>
          </div>
        </div>
      </section>
    </main>
  );
}
