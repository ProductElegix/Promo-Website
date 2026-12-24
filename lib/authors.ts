/**
 * Author pages (/authors/…): one per person who has written or reviewed something on the site, built from the
 * founder (who writes every guide), the people with a personal story in lib/stories.ts and the outside
 * experts in lib/experts.ts. /authors lists them in three groups: the Elegix team, psychologists and
 * experts, and people who shared a story. Each page lists everything that person wrote or reviewed and
 * carries ProfilePage structured data.
 * Slugs come from the English names, so /authors/edward-korytskyi and /uk/authors/edward-korytskyi are one person.
 */
import type { AreaKey, MediaSlot } from "@/lib/content";
import { contentOf } from "@/lib/l10n";
import { areasOf, cardMeta, guideHref, guidesOf } from "@/lib/guides";
import { STORIES, storyHref, type Author } from "@/lib/stories";
import { storiesOf } from "@/lib/stories-l10n";
import { ui } from "@/lib/ui";
import { postHref, postsOf, teamMember } from "@/lib/blog";
import { expertsOf } from "@/lib/experts";
import type { Lang } from "@/lib/i18n";

export type AuthorKind = "team" | "expert" | "story";

type Piece = { href: string; title: string; text: string; label: string; areas?: AreaKey[]; media?: MediaSlot; date: string };

export type AuthorPage = Author & {
  slug: string;
  kind: AuthorKind;
  /** experts only: their qualification, shown under the name */
  credentials?: string;
  specialties?: string[];
  /** their personal story, when they have one: linked at the top of the author page */
  story?: string;
  writes: Piece[];
  /** guides this person checked as an expert ("Reviewed by") */
  reviewed: Piece[];
};

export const authorSlug = (name: string) => name.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** The slug for a name in any site language: a translated name maps back to its English one. */
function slugOf(name: string): string {
  const en = contentOf("en").TRUST.founder.name;
  if (name === contentOf("uk").TRUST.founder.name) return authorSlug(en);
  const uk = storiesOf("uk").STORIES.find((s) => s.author.name === name);
  const enStory = uk && STORIES.find((s) => s.slug === uk.slug);
  if (enStory) return authorSlug(enStory.author.name);
  const i = expertsOf("uk").findIndex((e) => e.name === name);
  return authorSlug(i >= 0 ? expertsOf("en")[i].name : name);
}

export const authorHref = (name: string) => `/authors/${slugOf(name)}`;

function build(lang: Lang): AuthorPage[] {
  const { TRUST } = contentOf(lang);
  const { STORIES: list } = storiesOf(lang);
  const { GUIDES, AREA_GUIDES } = guidesOf(lang);
  const t = ui(lang);
  const founderStory = list.find((s) => s.author.name === TRUST.founder.name);
  const founder: Author = founderStory?.author ?? {
    name: TRUST.founder.name, role: t.founderOfElegix, photo: TRUST.founder.media.src, bio: TRUST.founder.experience, linkedin: TRUST.founder.profiles[0],
  };
  const experts = expertsOf(lang);
  const team = new Set(contentOf(lang).TEAM.members.map((m) => m.name));
  const people: Author[] = [founder, ...list.map((s) => s.author).filter((a) => a.name !== founder.name), ...experts];
  const unique = people.filter((a, i) => people.findIndex((b) => b.name === a.name) === i);
  const allGuides = [...GUIDES, ...AREA_GUIDES];
  const guideCard = (g: (typeof allGuides)[number]): Piece => ({ href: guideHref(g), title: g.title, text: g.description, label: cardMeta(g, lang), areas: areasOf(g), media: g.media, date: g.updated });
  return unique.map((a) => {
    const expert = experts.find((e) => e.name === a.name);
    const kind: AuthorKind = expert ? "expert" : team.has(a.name) ? "team" : "story";
    const stories = list.filter((s) => s.author.name === a.name)
      .map((s) => ({ href: storyHref(s), title: s.title, text: s.description, label: t.story, media: s.media, date: s.updated }));
    const guides = a.name === founder.name
      ? allGuides.map(guideCard)
      : [];
    const reviewed = allGuides.filter((g) => g.reviewer?.name === a.name).map(guideCard).sort((x, y) => y.date.localeCompare(x.date));
    const posts = postsOf(lang).POSTS.filter((p) => teamMember(lang, p.person)?.name === a.name)
      .map((p) => ({ href: postHref(p), title: p.title, text: p.description, label: `${t.blog} · ${t.minRead(p.minutes)}`, media: p.media, date: p.updated }));
    return {
      ...a, slug: slugOf(a.name), kind, credentials: expert?.credentials, specialties: expert?.specialties,
      story: stories[0]?.href, writes: [...stories, ...posts, ...guides].sort((x, y) => y.date.localeCompare(x.date)), reviewed,
    };
  });
}

const BY_LANG: Record<Lang, AuthorPage[]> = { en: build("en"), uk: build("uk") };

export const AUTHORS: AuthorPage[] = BY_LANG.en;
export const authorsOf = (lang: Lang) => BY_LANG[lang];
export const authorBySlug = (slug: string, lang: Lang = "en") => BY_LANG[lang].find((a) => a.slug === slug);

/** The author page of a guide's reviewer, when that reviewer is one of our experts. */
export const expertHref = (name: string, lang: Lang) => {
  const a = BY_LANG[lang].find((x) => x.name === name && x.kind === "expert");
  return a ? `/authors/${a.slug}` : undefined;
};
