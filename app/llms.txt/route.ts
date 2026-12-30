import { AREA_GUIDES, GUIDES } from "@/lib/guides";
import { STORIES, storyHref } from "@/lib/stories";
import { BRAND, META } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { appLandingsOf } from "@/lib/app-landings";
import { POSTS, postHref } from "@/lib/blog";
import { AUTHORS } from "@/lib/authors";
import { SEO_PAGE_PATHS, SEO_PAGES_EN } from "@/lib/seo-pages";

export const dynamic = "force-static";

/** /llms.txt: a short map of the site for AI assistants and AI search (llmstxt.org). */
export function GET() {
  const line = (path: string, title: string, text: string) => `- [${title}](${SITE_URL}${path}): ${text}`;
  const body = [
    "# Elegix",
    "",
    `> ${META.description}`,
    "",
    "Elegix is a free life balance tracker app for iOS and Android, currently in early access (waitlist). It links goals, habits and tasks to 6 life areas (Health, Relationships, Spirituality, Leisure, Personal Growth, Finance & Career), uses a 1-minute weekly check-in and a monthly review, and shows a Life Balance score.",
    "",
    `${BRAND.nameMeaning} Slogan: ${BRAND.slogan}`,
    "",
    "## Pages",
    line("/", "Home", "what Elegix does, the free Life Balance Check and the waitlist"),
    line("/about", "About", "the product, who it's for, pricing, the founder's story and the team"),
    line("/compare", "Comparisons", "Elegix side by side with Notion, Todoist, TickTick, Things, Griply, Habitify, Habitica, Finch, Daylio, Fabulous, Sunsama and Obsidian"),
    line("/tools", "Free tools", "Wheel of Life calculator and printable template, a 12-sign burnout check and a free-hours calculator"),
    line("/guides", "Guides", "the library of guides on life balance, burnout, goals and priorities"),
    line("/guides/areas-of-life", "Areas of life", "what the 6 areas of life are and how to balance them"),
    line("/guides/how-we-write-guides", "How we write guides", "editorial policy: sources, reviews and updates"),
    line("/blog", "Blog", "first-person posts from the team about how we work and what we try"),
    line("/press", "Press", "press kit, facts about Elegix and media contact"),
    "",
    "## Key facts",
    "- Price: free to use; an optional Premium plan will be priced before launch. Waitlist members get 3 months of Premium free.",
    "- Platforms: iOS and Android. Status: early access, join the waitlist at " + SITE_URL + "/#join",
    "- The 6 life areas: Health, Relationships, Spirituality, Leisure, Personal Growth, Finance & Career.",
    "- Rhythm: a 1-minute weekly check-in and a monthly review, summed up in a Life Balance score.",
    "- Founder: Edward Korytskyi. The team works a four-day week with Wednesday off.",
    "- Contact: hello@elegix.net",
    "",
    "## Free tools and comparisons",
    ...SEO_PAGE_PATHS.map((p) => line(p, SEO_PAGES_EN[p].h1, SEO_PAGES_EN[p].description)),
    "",
    "## Elegix for",
    ...appLandingsOf("en").map((p) => line(`/${p.slug}`, p.label, p.description)),
    "",
    "## Stories",
    line("/stories", "Stories", "Real people, in their own words: which area of life slipped, what they changed and what it gave them. Includes a form to share your own story."),
    ...STORIES.map((s) => line(storyHref(s), s.title, s.description)),
    "",
    "## Blog",
    ...POSTS.map((p) => line(postHref(p), p.title, p.description)),
    "",
    "## Authors",
    line("/authors", "Authors and experts", "The Elegix team, the psychologists and experts who review the guides, and people who shared a story"),
    ...AUTHORS.map((a) => line(`/authors/${a.slug}`, a.name, a.role)),
    "",
    "## Guides",
    ...GUIDES.map((g) => line(`/guides/${g.slug}`, g.title, g.description)),
    "",
    "## Life areas",
    ...AREA_GUIDES.map((g) => line(`/guides/${g.slug}`, g.title, g.description)),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
