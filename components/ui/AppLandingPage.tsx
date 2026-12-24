import type { Metadata } from "next";
import Link from "@/components/ui/Lang";
import { getLang } from "@/lib/lang";
import { contentOf } from "@/lib/l10n";
import { langMeta, pageMeta, paramsLang } from "@/lib/meta";
import { ui } from "@/lib/ui";
import type { Lang } from "@/lib/i18n";
import { AREA_ORDER, APP as APP_EN, type AreaKey } from "@/lib/content";
import { appLanding, type AppLandingSlug } from "@/lib/app-landings";
import { Chip } from "@/components/sections/HowItWorks";
import { ProductReveal } from "@/components/sections/ProductReveal";
import { APP_CARD_PHOTOS, pagePhotos } from "@/lib/app-landing-cards";
import { StatementSection, StatementStrip } from "@/components/sections/Opening";
import Image from "next/image";
import o from "@/components/sections/Opening.module.css";
import { Result } from "@/components/sections/Result";
import { Faq } from "@/components/sections/Faq";
import { Compare } from "@/components/sections/Compare";
import { appLandingExtra } from "@/lib/app-landings-extra";
import { Join } from "@/components/sections/Join";
import { Breadcrumbs, JsonLd } from "./JsonLd";
import { Inline, plainText } from "./Inline";
import { Phone } from "./Phone";
import { Rich } from "./Rich";
import { WaitlistForm } from "./WaitlistForm";
import { areaVars } from "./areaVars";
import how from "@/components/sections/HowItWorks.module.css";
import styles from "./AppLandingPage.module.css";

const T = {
  en: {
    forYouLabel: "Who it's for",
    forYou: "For people who want *more* than a to-do list.",
    howLabel: "How it works",
    how: "Three steps. *One minute* a week.",
    weekLabel: "A week with Elegix",
    week: "What it looks like in a *real week*.",
    areas: "6 life areas, one Life Balance score",
    tester: "Early tester",
    readLabel: "Read next",
    read: "Go deeper, *for free*.",
    guide: "Guide",
    tool: "Free tool",
    story: "Story",
    faq: "Questions people *ask*",
    explainerLabel: "In short",
    compareLabel: "Compared",
    scenariosLabel: "Real life",
    scenarios: "How it fits *different lives*.",
    tipsLabel: "Tips",
    breakLine: "Work is one part of life. *Elegix* keeps the other five in view.",
  },
  uk: {
    forYouLabel: "Для кого це",
    forYou: "Для тих, хто хоче *більше*, ніж список задач.",
    howLabel: "Як це працює",
    how: "Три кроки. *Одна хвилина* на тиждень.",
    weekLabel: "Тиждень з Elegix",
    week: "Як це виглядає у *звичайний тиждень*.",
    areas: "6 сфер життя, одна оцінка балансу",
    tester: "Перший тестувальник",
    readLabel: "Що почитати далі",
    read: "Розберися глибше, *безкоштовно*.",
    guide: "Гайд",
    tool: "Безкоштовний інструмент",
    story: "Історія",
    faq: "Питання, які *ставлять*",
    explainerLabel: "Коротко",
    compareLabel: "Порівняння",
    scenariosLabel: "У житті",
    scenarios: "Як це вписується в *різні життя*.",
    tipsLabel: "Поради",
    breakLine: "Робота лише одна частина життя. *Elegix* тримає в полі зору решту п'ять.",
  },
} satisfies Record<Lang, Record<string, string>>;

/** The real app screen next to the headline: the radar for balance pages, the plan for goals and habits. */
const HERO_SCREEN: Record<AppLandingSlug, "Life Area" | "Plan"> = {
  "wheel-of-life-app": "Life Area",
  "life-balance-app": "Life Area",
  "work-life-balance-app": "Life Area",
  "burnout-prevention-app": "Life Area",
  "goal-setting-app": "Plan",
  "habit-tracker-app": "Plan",
  "life-planner-app": "Plan",
  "weekly-review-app": "Life Area",
};

/** Screens for the 3 steps: the radar, the plan, the radar again (scrolled to the weekly changes, see HOW). */
const STEP_SCREENS = ["Life Area", "Plan", "Life Area"];

/** The headline split into words that rise one after another from behind a mask (CSS only, so it plays at once);
 *  *word* becomes the lime accent. Screen readers get the words as plain text. */
function RiseWords({ text }: { text: string }) {
  let n = 0;
  return (
    <>
      {text.split(/(\*[^*]+\*)/).filter(Boolean).map((part, k) => {
        const accent = part.startsWith("*") && part.endsWith("*");
        const words = (accent ? part.slice(1, -1) : part).split(/(\s+)/).filter(Boolean);
        const spans = words.map((w, j) => /^\s+$/.test(w) ? w : (
          <span key={j} className={styles.mask}><span className={styles.rise} style={{ ["--i" as string]: n++ }}>{w}</span></span>
        ));
        return accent ? <em key={k}>{spans}</em> : <span key={k}>{spans}</span>;
      })}
    </>
  );
}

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
 * An "Elegix for…" page (lib/app-landings.ts), built from the home page's pieces so it looks like the rest of the site:
 * a dark hero with the real app and floating chips, who it's for, the 3 steps as tall app cards, a week as a timeline,
 * "after 4 weeks", a tester quote, guides and tools to read next, FAQ and the early access section.
 */
export async function AppLandingPage({ slug }: { slug: AppLandingSlug }) {
  const lang = await getLang();
  const t = T[lang];
  const u = ui(lang);
  const c = contentOf(lang);
  const p = appLanding(lang, slug);
  const x = appLandingExtra(lang, slug);
  const screenOf = (label: string) => (c.APP.screens[APP_EN.screens.findIndex((s) => s.label === label)] ?? c.APP.screens[0]).media;
  const quote = c.TESTERS.quotes[0];
  const kindOf = (href: string) => (href.startsWith("/tools") ? t.tool : href.startsWith("/blog") ? t.story : t.guide);
  const heroScreen = HERO_SCREEN[slug];
  const photo = APP_CARD_PHOTOS[slug];
  const breaks = pagePhotos(slug);

  return (
    <main>
      <Breadcrumbs name={p.label} path={langMeta(lang, pathOf(slug)).url} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
      }} />

      {/* 1 · black opening in the home page's style: the page's photo full-bleed, the headline rising word by word,
             the 6 areas with small photos popping in between the words, the early access card; then the phone rises on scroll */}
      <section className={`on-dark ${o.opening}`} data-theme="dark" aria-labelledby="landing-title">
        <div className={`${o.stage} ${styles.stage}`}>
          <div className={o.bg} data-hero-photo>
            <Image src={photo.src} alt={photo.alt[lang]} fill priority fetchPriority="high" sizes="100vw" className={o.bgImage} />
          </div>
          <div className={`${o.captions} caption`} data-hero-item>
            <nav aria-label={u.breadcrumb} className={styles.crumbs}>
              <Link href="/">Elegix</Link><span aria-hidden="true">/</span><span>{p.label}</span>
            </nav>
            <p className={styles.captionRight}>{t.areas}</p>
          </div>
          <div className={styles.center}>
            <h1 id="landing-title" className={`${o.title} ${styles.title}`}><RiseWords text={p.h1} /></h1>
            <p className={styles.areaLine} aria-label={AREA_ORDER.map((a) => c.AREAS[a].short).join(", ")}>
              {AREA_ORDER.map((a, i) => (
                <span key={a} className={styles.areaItem} style={{ ["--i" as string]: i, ...areaVars(a) }} aria-hidden="true">
                  <span className={styles.areaWord}>{c.AREAS[a].short}</span>
                  <span className={styles.areaPhoto}>
                    <Image src={c.AREAS_SECTION.media[a].src!} alt="" fill sizes="64px" />
                  </span>
                </span>
              ))}
            </p>
          </div>
          <div className={`${o.card} ${styles.card}`} data-hero-item>
            <p className={o.cardText}>{p.lede}</p>
            <WaitlistForm source={`lp-${slug}-h`} variant="bar" placeholder={u.yourEmail} buttonLabel={u.getEarlyAccess} />
            <ul className={`${o.trust} caption`}>{c.HERO.trust.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
        <ProductReveal screenLabel={heroScreen} />
      </section>

      {/* 2b · the explainer: a plain answer to "what is a … app": the definition as one calm card in the middle,
             then the usual gap and what Elegix does about it as two cards side by side, the Elegix one dark */}
      <section className={`section ${styles.explainerSection}`} aria-labelledby="explainer-title">
        <div className="container">
          <div className="section-head centered" data-reveal>
            <span className="label">{t.explainerLabel}</span>
            <h2 id="explainer-title" className="display h2">{x.explainer.h2}</h2>
          </div>
          <div className={styles.bento}>
            <div className={`${styles.bentoPhoto} ${styles.bentoTall} zoom`} data-reveal>
              <Image src={breaks.explainer[0].src} alt={breaks.explainer[0].alt[lang]} fill sizes="(max-width: 860px) 100vw, 33vw" />
            </div>
            <div className={`${styles.bentoCard} ${styles.bentoLead}`} data-reveal>
              <span className="num">01</span>
              <p><Inline text={x.explainer.paragraphs[0]} /></p>
            </div>
            <div className={`${styles.bentoPhoto} zoom`} data-reveal>
              <Image src={breaks.explainer[1].src} alt={breaks.explainer[1].alt[lang]} fill sizes="(max-width: 860px) 100vw, 33vw" />
            </div>
            <div className={styles.bentoCard} data-reveal>
              <span className="num">02</span>
              <p><Inline text={x.explainer.paragraphs[1]} /></p>
            </div>
            <div className={`on-dark ${styles.bentoCard} ${styles.bentoDark}`} data-reveal>
              <ul className={styles.bentoAreas} aria-label={AREA_ORDER.map((a) => c.AREAS[a].short).join(", ")}>
                {AREA_ORDER.map((a) => <li key={a} style={areaVars(a)} aria-hidden="true"><i />{c.AREAS[a].short}</li>)}
              </ul>
              <p><Inline text={x.explainer.paragraphs[2]} /></p>
            </div>
          </div>
        </div>
      </section>

      {/* 3 · who it's for: 6 numbered cards like the home page principles, the last one dark */}
      <section className="section" aria-labelledby="for-you-title">
        <div className="container">
          <div className="section-head centered" data-reveal>
            <span className="label">{t.forYouLabel}</span>
            <h2 id="for-you-title" className="display h2"><Rich text={t.forYou} /></h2>
          </div>
          <ul className={styles.cards}>
            {p.forYou.map((f, i) => (
              <li key={f.title} className={i === p.forYou.length - 1 ? `on-dark ${styles.dark}` : undefined} data-reveal>
                <div className={`${styles.cardPhoto} zoom`}>
                  <Image src={breaks.forYou[i].src} alt="" fill sizes="(max-width: 860px) 100vw, 33vw" />
                  <span className={`num ${styles.cardNum}`}>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* break · a full-bleed photo with one line over it, scaling in as it scrolls into view */}
      <section className={styles.photoBreak} aria-label={plainText(t.breakLine)}>
        <div className={styles.photoBreakImg} data-parallax data-scale-in>
          <Image src={breaks.wide.src} alt={breaks.wide.alt[lang]} fill sizes="100vw" />
        </div>
        <p className={`display h2 ${styles.photoBreakLine}`} data-reveal><Rich text={t.breakLine} /></p>
      </section>

      {/* 3b · the usual way vs Elegix (the home page comparison, this page's rows) */}
      <Compare data={{ eyebrow: t.compareLabel, title: x.compare.title, lede: x.compare.lede, columns: [x.compare.them, "Elegix"], rows: x.compare.rows, line: x.compare.line }} />

      {/* 4 · how it works: the home page's tall cards with the app, this page's own steps */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head centered" data-reveal>
            <span className="label">{t.howLabel}</span>
            <h2 id="how-title" className="display h2"><Rich text={t.how} /></h2>
          </div>
          <ol className={how.cards}>
            {p.steps.map((s, i) => {
              const step = c.HOW.steps[i] ?? c.HOW.steps[0];
              const [a, b] = step.tint;
              return (
                <li key={s.title} className={how.card} data-reveal style={{ ["--a" as string]: `var(--${a}-t)`, ["--b" as string]: `var(--${b}-t)` }}>
                  <span className={`num ${how.n}`}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={how.title}>{s.title}</h3>
                  <p className={how.text}>{s.text}</p>
                  <div className={how.device} aria-hidden="true">
                    <div className={`${how.phoneWrap} ${step.scroll ? how.scrolled : ""}`} style={{ ["--scroll" as string]: `-${step.scroll}%` }}>
                      <Phone screen={screenOf(STEP_SCREENS[i] ?? "Life Area")} className={how.phone} />
                    </div>
                    <div className={how.chipWrap}><Chip kind={step.key} c={c} /></div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 4b · three situations */}
      <section className={`section ${styles.tight}`} aria-labelledby="scenarios-title">
        <div className="container">
          <div className="section-head centered" data-reveal>
            <span className="label">{t.scenariosLabel}</span>
            <h2 id="scenarios-title" className="display h2"><Rich text={t.scenarios} /></h2>
          </div>
          <ul className={styles.scenarios}>
            {x.scenarios.map((sc, i) => (
              <li key={sc.who} data-reveal>
                <div className={`${styles.scenarioPhoto} zoom`}>
                  <Image src={breaks.scenarios[i].src} alt="" fill sizes="(max-width: 860px) 100vw, 33vw" />
                </div>
                <h3>{sc.who}</h3>
                <p>{sc.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 · a week: three moments on one line */}
      <section className={`section ${styles.tight}`} aria-labelledby="week-title">
        <div className="container">
          <div className="section-head centered" data-reveal>
            <span className="label">{t.weekLabel}</span>
            <h2 id="week-title" className="display h2"><Rich text={t.week} /></h2>
          </div>
          <ol className={styles.timeline}>
            {p.week.map((w) => (
              <li key={w.when} data-reveal>
                <span className={styles.node} aria-hidden="true" />
                <span className={`caption ${styles.when}`}>{w.when}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* break · the "why we build it" statement lighting up word by word, then a strip of photos opening from the middle */}
      <StatementSection>
        <StatementStrip label={c.CAREERS.statement.label} text={c.CAREERS.statement.text} photos={breaks.strip.map((b) => ({ src: b.src, alt: b.alt[lang] }))} />
      </StatementSection>

      {/* 5b · five tips */}
      <section className="section" aria-labelledby="tips-title">
        <div className={`container ${styles.tipsGrid}`}>
          <div className={`section-head centered ${styles.tipsHead}`} data-reveal>
            <span className="label">{t.tipsLabel}</span>
            <h2 id="tips-title" className="display h2">{x.tips.h2}</h2>
          </div>
          <div className={styles.tipsPhoto}>
            <Image src={breaks.tips.src} alt={breaks.tips.alt[lang]} fill sizes="(max-width: 860px) 100vw, 35vw" />
          </div>
          <ol className={styles.tips}>
            {x.tips.items.map((tip, i) => (
              <li key={tip.title} data-reveal>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{tip.title}</h3>
                  <p><Inline text={tip.text} /></p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6 · after 4 weeks (the home page block) */}
      <Result />

      {/* 7 · tester quote */}
      {quote && (
        <section className={`section ${styles.tight}`} aria-label={t.tester}>
          <figure className={`container ${styles.quote}`} data-reveal>
            <span className={styles.mark} aria-hidden="true">“</span>
            <blockquote><p>{quote.text}</p></blockquote>
            <figcaption><b>{quote.name}</b><span>{quote.role}</span></figcaption>
          </figure>
        </section>
      )}

      {/* 8 · read next */}
      <section className={`section ${styles.tight}`} aria-labelledby="read-title">
        <div className="container">
          <div className="section-head centered" data-reveal>
            <span className="label">{t.readLabel}</span>
            <h2 id="read-title" className="display h2"><Rich text={t.read} /></h2>
          </div>
          <ul className={styles.read}>
            {p.read.map((r) => (
              <li key={r.href} data-reveal>
                <Link href={r.href}>
                  <span className="caption">{kindOf(r.href)}</span>
                  <span className={styles.readTitle}>{r.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9 · FAQ and early access: the home page sections */}
      <Faq items={p.faq} title={t.faq} />
      <Join source={`lp-${slug}`} />
    </main>
  );
}
