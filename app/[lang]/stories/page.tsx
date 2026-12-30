import type { Metadata } from "next";
import { getLang } from "@/lib/lang";
import { langMeta, pageMeta, paramsLang } from "@/lib/meta";
import type { Lang } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { storyHref } from "@/lib/stories";
import { storiesOf } from "@/lib/stories-l10n";
import { Breadcrumbs, JsonLd } from "@/components/ui/JsonLd";
import { Rich } from "@/components/ui/Rich";
import { RollText } from "@/components/ui/RollText";
import { Join } from "@/components/sections/Join";
import { QuoteSlider } from "./QuoteSlider";
import { StoryGrid } from "./StoryGrid";
import { ShareStoryForm, type ShareLabels } from "./ShareStoryForm";
import styles from "./stories.module.css";

const T = {
  en: {
    title: "Stories: real people on burnout and getting balance back",
    description: "Real stories from people who noticed which area of their life was slipping and changed it, in their own words. The Elegix team first, then the people who use the app. Share yours.",
    label: "Stories", h1: "People who take their *balance* back",
    lede: "Not companies and not success metrics. Real people, in their own words: what slipped, what they changed and what it gave them.",
    read: "Read the stories", shareBtn: "Share your story",
    quotes: "In their own words", showQuote: "Show the quote from",
    readStory: "Read the story", draft: "Draft, previews only",
    allTitle: "All stories", filter: "Filter stories by life area", all: "All stories",
    empty: "No stories about {area} yet.", emptyShare: "Be the first to share yours.",
    shareLabel: "Your story", shareTitle: "Tell us how you got your *balance* back",
    shareText: "Burnout, a career that ate everything else, a comeback to sport or to the people you love. A few sentences are enough to start.",
    stepsTitle: "How a story gets here",
    steps: ["You send a few sentences.", "We get in touch to learn the details and write it up together. You approve every word.", "It goes live with your name and photo, or just your first name if you prefer."],
    form: {
      name: "Your name", email: "Email", area: "The area that slipped", anyArea: "Not sure, or several", story: "Your story",
      storyHint: "What slipped, what you changed, what it gave you.", send: "Send my story", sending: "Sending…",
      ok: "Thank you! We got your story and will reply by email within a few days.", failed: "We couldn't send it just now. Please try again.",
      consentBefore: "By sending, you agree to our", consentLink: "Privacy Policy", consentAfter: ". We only use it to contact you and publish nothing without your yes.",
    },
  },
  uk: {
    title: "Історії: реальні люди про вигорання й повернення балансу",
    description: "Реальні історії людей, які помітили, яка сфера життя просідає, і змінили це. Своїми словами. Спершу команда Elegix, далі люди, які користуються застосунком. Розкажи свою.",
    label: "Історії", h1: "Люди, які повертають собі *баланс*",
    lede: "Не компанії й не метрики успіху. Реальні люди своїми словами: що просіло, що вони змінили і що це їм дало.",
    read: "Читати історії", shareBtn: "Розказати свою історію",
    quotes: "Своїми словами", showQuote: "Показати цитату:",
    readStory: "Читати історію", draft: "Чернетка, лише на прев’ю",
    allTitle: "Усі історії", filter: "Фільтр історій за сферою життя", all: "Усі історії",
    empty: "Історій про сферу «{area}» поки немає.", emptyShare: "Розкажи свою першим.",
    shareLabel: "Твоя історія", shareTitle: "Розкажи, як ти повертаєш собі *баланс*",
    shareText: "Вигорання, кар’єра, яка з’їла все інше, повернення до спорту чи до близьких. Щоб почати, вистачить кількох речень.",
    stepsTitle: "Як історія потрапляє сюди",
    steps: ["Ти надсилаєш кілька речень.", "Ми зв’язуємося з тобою, дізнаємося деталі й пишемо історію разом. Ти погоджуєш кожне слово.", "Вона виходить з твоїм ім’ям і фото або лише з ім’ям, якщо так зручніше."],
    form: {
      name: "Твоє ім’я", email: "Email", area: "Сфера, що просіла", anyArea: "Не знаю або кілька", story: "Твоя історія",
      storyHint: "Що просіло, що змінилося, що це дало.", send: "Надіслати історію", sending: "Надсилаємо…",
      ok: "Дякуємо! Ми отримали твою історію й відповімо на пошту протягом кількох днів.", failed: "Не вдалося надіслати. Спробуй ще раз.",
      consentBefore: "Надсилаючи, ти погоджуєшся з нашою", consentLink: "Політикою конфіденційності", consentAfter: ". Ми використаємо її лише щоб зв’язатися з тобою й нічого не публікуємо без твоєї згоди.",
    },
  },
} satisfies Record<Lang, { form: ShareLabels; steps: string[] } & Record<string, unknown>>;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await paramsLang(params);
  return pageMeta(lang, "/stories", { title: T[lang].title, description: T[lang].description });
}

/** Stories of people, not companies (after the customer stories pages of B2B products): a big quote slider,
 *  every story as a card filtered by life area, and a form to share your own. */
export default async function Stories() {
  const lang = await getLang();
  const t = T[lang];
  const { STORIES } = storiesOf(lang);
  const path = langMeta(lang, "/stories").url;
  return (
    <main>
      <Breadcrumbs name={t.label} path={path} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: t.title,
        description: t.description,
        inLanguage: lang,
        url: `${SITE_URL}${path}`,
        mainEntity: { "@type": "ItemList", itemListElement: STORIES.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}${langMeta(lang, storyHref(s)).url}` })) },
      }} />

      <section className={`section ${styles.hero}`} aria-labelledby="stories-title">
        <div className="container">
          <div className={styles.heroInner} data-reveal>
            <span className="label">{t.label}</span>
            <h1 id="stories-title" className="display h2"><Rich text={t.h1} /></h1>
            <p className="lede">{t.lede}</p>
            <div className={styles.actions}>
              <a href="#all" className="btn"><RollText>{t.read}</RollText></a>
              <a href="#share" className="btn ghost"><RollText>{t.shareBtn}</RollText></a>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.quotes} aria-label={t.quotes}>
        <div className="container">
          <QuoteSlider readLabel={t.readStory} showLabel={t.showQuote} draftLabel={t.draft} slides={STORIES.map((s) => ({
            quote: s.quote, name: s.author.name, role: s.author.role, photo: s.author.photo, alt: s.media.alt,
            position: s.media.position, linkedin: s.author.linkedin, href: storyHref(s), draft: s.draft,
          }))} />
        </div>
      </section>

      <section id="all" className={`section ${styles.all}`} aria-labelledby="all-title">
        <div className="container">
          <h2 id="all-title" className={styles.allTitle}>{t.allTitle}</h2>
          <StoryGrid labels={{ draft: t.draft, all: t.all, filter: t.filter, empty: t.empty, share: t.emptyShare }} stories={STORIES.map((s) => ({
            href: storyHref(s), title: s.title, text: s.description, areas: s.areas,
            name: s.author.name, role: s.author.role, photo: s.author.photo, result: s.result, draft: s.draft,
          }))} />
        </div>
      </section>

      <section id="share" className={`section on-dark ${styles.share}`} data-theme="dark" aria-labelledby="share-title">
        <div className={`container ${styles.shareInner}`}>
          <div className={styles.shareText} data-reveal>
            <span className="label">{t.shareLabel}</span>
            <h2 id="share-title" className="display h2"><Rich text={t.shareTitle} /></h2>
            <p className="lede">{t.shareText}</p>
            <p className={styles.stepsTitle}>{t.stepsTitle}</p>
            <ol className={styles.steps}>
              {t.steps.map((s, i) => <li key={s}><span className="num">{String(i + 1).padStart(2, "0")}</span>{s}</li>)}
            </ol>
          </div>
          <ShareStoryForm labels={t.form} />
        </div>
      </section>

      <Join source="stories" />
    </main>
  );
}
