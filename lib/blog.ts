/**
 * The blog (/blog): personal, first-person posts by people on the team about how we work and what we try.
 * Guides (lib/guides.ts) are the reference library; the blog is the opposite: one person's view, in their
 * own words, no tools or calculators in the middle of the text.
 *
 * English lives here, Ukrainian in lib/uk/blog.ts (same slugs, same order). Each post renders with the
 * Article layout with a real photo as its cover (an <img> search engines and share cards pick up),
 * and optional comments from the team. Only inside the article: never as the background of a card or banner.
 *
 * Drafts: `{ todo }` blocks and comments with `draft: true` are placeholders for the author. They show
 * on previews with a yellow "Draft" mark and are left out in production (lib/drafts.ts), so nothing made
 * up is ever presented on the live site as a real fact or a real quote.
 */
import type { Block, Guide } from "@/lib/guides";
import type { MediaSlot } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { contentOf } from "@/lib/l10n";
import { SHOW_DRAFTS } from "@/lib/drafts";
import { UK_POSTS } from "@/lib/uk/blog";

/** A comment from someone on the team under a post. */
export type TeamComment = {
  /** the person's English name, as in TEAM.members (lib/content.ts) */
  person: string;
  text: string;
  /** TODO placeholder words, not what the person said: shown on previews only, never in production */
  draft?: boolean;
};

export type BlogPost = Omit<Guide, "related" | "areas"> & {
  /** the author's English name, as in TEAM.members */
  person: string;
  /** paragraphs between the cover and the first heading */
  intro: Block[];
  comments?: TeamComment[];
  /** slugs of guides to link at the end */
  related: string[];
};

export const POSTS: BlogPost[] = [
  {
    slug: "four-day-week-wednesday-off",
    person: "Edward Korytskyi",
    title: "Why we work four days a week, with Wednesday off",
    metaTitle: "Why Elegix works a four-day week with Wednesday off",
    description: "Elegix founder Edward Korytskyi on why the team has worked four days a week from day one, why the day off is Wednesday and not Friday, and what it changed: less burnout, more done in life and in careers.",
    label: "Blog",
    lede: "Not Friday, Wednesday. And no, it's not because we're lazy.",
    published: "2026-11-25",
    updated: "2026-11-25",
    minutes: 5,
    // TODO(Edward): swap for a real photo of the team or of your own Wednesday (ideally 2400×1600), see the PR.
    media: { src: "/images/area-health.jpg", alt: "A man running on a track at sunrise", brief: "Blog cover · a real midweek morning", ratio: "3 / 2", position: "50% 60%" } satisfies MediaSlot,
    intro: [
      { p: "At Elegix we work four days a week. Our day off isn't Friday, like most people expect, but Wednesday. Whenever I tell someone this, they ask twice: first about the four days, then about Wednesday. So I decided to write it all down once, honestly and in detail." },
    ],
    sections: [
      {
        h2: "I believed in hours for a long time",
        blocks: [
          { p: "For a few years I worked 16, sometimes 20 hours a day. I was sure that more hours meant more results. Once I didn't sleep for 5 days straight because of a deadline, and at 20 I weighed 48 kilograms, about 106 pounds. I wrote about it in detail in [my story](/about/stories/why-i-built-elegix)." },
          { p: "That's when I understood something simple that I still remind myself of: hours and results are not the same thing. Past a certain point, every extra hour takes more than it gives." },
          { p: "So when I started building the team, I knew exactly what I didn't want: for people to repeat my path. The four-day week became a rule from the very first day. I set it myself when I created the company, before anyone joined." },
        ],
      },
      {
        h2: "You can't build a product about balance without balance",
        blocks: [
          { p: "Elegix helps you see the 6 areas of your life: health, relationships, spirituality, leisure, growth, and finance and career. Work is only one of the six. So why should it take five, six, sometimes seven days a week?" },
          { p: "It would feel dishonest to tell people \"don't forget the other areas\" while we ourselves lived from deadline to deadline. So the four-day week isn't a perk for us, and it isn't an experiment for LinkedIn. It's part of what we make." },
          { p: "In Valencian, Elegix means \"choose\". Four working days is probably the most honest choice we've made as a team." },
        ],
      },
      {
        h2: "Why Wednesday",
        blocks: [
          { p: "A four-day week usually means long weekends: Friday, Saturday, Sunday. So the first question I get is why not Friday." },
          { p: "But Friday makes the weekend longer, not the week lighter. Four working days in a row are still a marathon, just a shorter one." },
          { p: "Wednesday cuts the week in half. Two days of work, a day for yourself, two more days of work. There's no \"just make it to Friday\". In the middle of the week there's a day to sleep in, go to the gym while it's empty, take care of the personal things you have no energy for on Saturday, or simply do nothing." },
          { p: "And on Thursday you come back to work not tired after four days, but rested after one. The two days left before the weekend don't look scary at all." },
          { p: "We're not dogmatic about it. There was a time when Wednesday didn't suit one person, and they could move their day off to Friday. But today the whole team really does take Wednesday, simply because it's easier." },
        ],
      },
      {
        h2: "What it gives us",
        blocks: [
          { p: "I won't make up percentages. We're a small team and we haven't run any studies on ourselves. I'll tell you what I see." },
          { p: "**People burn out less.** Nobody reaches the end of the week running on fumes. Wednesday works like a fuse: even a hard week doesn't get the chance to pile up." },
          { p: "**More gets done in personal life.** Everyone on the team now has a day that belongs only to them. And that day started to pay off, in health, in learning, in relationships." },
          { p: "For me, Wednesday is a day for myself. I try not to work at all and to rest from everything: no phone, no laptop, nothing. It's the one day in the week when nobody, me included, expects anything from me." },
          { p: "**And more gets done in our careers.** This surprised me most. With four days, everything unnecessary shows right away: meetings \"just in case\", small tasks nobody needs. What's left is what actually moves the product and each of us forward." },
          { p: "I also started noticing that people work better when they have more drive. And with that drive came more creative ideas. Rested people don't just do the work, they suggest how to do it differently." },
          { p: "But the team will say it better than I can. Their words are below, in “What the team says”." },
        ],
      },
      {
        h2: "What's harder than it looks",
        blocks: [
          { p: "A four-day week isn't magic. Giving people a day off isn't enough, you also have to learn to use it. The first Wednesdays easily turn into \"I'll just check my email\", and then into one more workday from the sofa." },
          { p: "We agreed that Wednesday isn't for work. Not \"if possible\". It's just not for work." },
          { p: "People usually ask two things next. **What if a deadline is on fire on a Wednesday?** We don't have deadlines on Wednesdays, because it's a day off. We plan around it, the same way nobody plans a deadline for Sunday. **Did pay go down?** There was no switch: we've worked four days from the start, so there was nothing to cut." },
        ],
      },
      {
        h2: "If you want to try it",
        blocks: [
          { p: "I don't think a four-day week suits every team. But if you're thinking about it, here's what I'd suggest." },
          { list: [
            "**Try it for a month, not forever.** It's easier to agree on, and easier to look honestly at what happened.",
            "**Choose the day, not just \"less work\".** Think about what's better for your week: a long weekend or a pause in the middle.",
            "**Decide in advance what to do with urgent things.** Then the day off won't get eaten \"just for an hour\".",
            "**Think about what the day is for.** If you don't choose, it quietly turns into errands. We have a separate [guide on the extra day](/guides/four-day-work-week-extra-day) about this.",
          ] },
          { p: "To me, balance isn't about waiting for the weekend. It's about every week having room for life. For us, that room is called Wednesday." },
        ],
      },
    ],
    // approved by each person on 2026-11-25
    comments: [
      { person: "Alina Krupa", text: "Wednesday became my day for myself. I finally stopped putting my life off until \"after the launch\", and honestly, I started working better, not worse." },
      { person: "Maksym Zhuravskyi", text: "For me the biggest difference is in my head: in two days you don't get tired enough for everything to fall apart on Thursday. I like the code I write after Wednesday more." },
      { person: "Yevhenii Bohomol", text: "My Wednesdays are for learning and sport. I don't feel like I'm \"serving out the week\", and it shows at work." },
    ],
    related: ["four-day-work-week-extra-day", "signs-of-burnout", "work-life-balance"],
    cta: {
      title: "See which area is slipping, *before* burnout",
      text: "Elegix links your goals, habits and tasks to 6 areas of life and shows every week what gets your time and what you keep putting off. Free for iOS and Android. Join the waitlist for early access.",
    },
  },
  {
    slug: "how-i-recovered-from-burnout",
    person: "Edward Korytskyi",
    title: "How I recovered from burnout at 20, and what I'd do first today",
    metaTitle: "How to recover from burnout: what actually helped me",
    description: "Elegix founder Edward Korytskyi on recovering from burnout at 20: sleep and food first, fewer projects, sport, no social media, and a plan to start with.",
    label: "Blog",
    lede: "Not a vacation and not a new morning routine. Three boring decisions that I still make every week.",
    published: "2026-11-30",
    updated: "2026-11-30",
    minutes: 7,
    media: { src: "/images/founder.jpg", alt: "Edward Korytskyi, founder of Elegix, smiling in a white T-shirt in front of tropical greenery", brief: "Blog cover · Edward today", ratio: "3 / 2", position: "50% 30%" } satisfies MediaSlot,
    intro: [
      { p: "At 20 I weighed 48 kilograms, about 106 pounds, and after weeks of 20-hour workdays I couldn't get down anything but soup broth. When I tell this story, the next question is almost always the same: how did you get out of it?" },
      { p: "Here's an honest answer. I'm not a doctor, and this isn't medical advice. It's what helped me, what didn't, and what I'd do first if I burned out again." },
    ],
    sections: [
      {
        h2: "For a long time I didn't call it burnout",
        blocks: [
          { p: "I called it working hard. I was sure that more hours meant more money, so 16 and sometimes 20 hours a day looked normal to me. Once, because of a deadline, I didn't sleep for 5 days straight. By the fifth day neither coffee nor cola helped, only a heavy weakness was left, and then I slept for 2 days." },
          { p: "Another time I went so long without eating that I stopped wanting to. And one day I looked in the mirror and saw a very thin and very weak person. I wrote about all of it in [my story](/about/stories/why-i-built-elegix)." },
          { p: "Looking back, it fit the textbook picture. The World Health Organization describes burnout as the result of chronic work stress that hasn't been managed, with three parts: exhaustion, mental distance from your work, and a feeling that you're getting less done ([WHO, ICD-11](https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases)). I had all three and explained each one away. If you're not sure what's happening to you, start with the [12 signs of burnout](/guides/signs-of-burnout)." },
        ],
      },
      {
        h2: "First the body, then everything else",
        blocks: [
          { p: "The first thing I understood: you can't think your way out of burnout while your body is running on empty. No plan works on 3 hours of sleep and one meal a day." },
          { p: "So the start was very simple: sleep at night and eat at normal times. It sounds too basic to count as advice, but that's exactly what I had dropped first. The CDC recommends at least 7 hours of sleep a night for adults, and about a third of American adults don't get that ([CDC](https://archive.cdc.gov/www_cdc_gov/media/releases/2016/p0215-enough-sleep.html))." },
          { p: "Then came training. I started at home, moved to calisthenics, then to the gym. In a year I went from 48 to 65 kilograms, about 143 pounds. Now I do 10 pull-ups with 25 kilograms of added weight, and I hold a handstand, even though it didn't work for months." },
          { p: "You don't need to start with the gym. The WHO recommends 150 to 300 minutes of moderate activity a week for adults ([WHO](https://www.who.int/news-room/fact-sheets/detail/physical-activity)), which is about 20 to 40 minutes a day. When you're exhausted, a walk counts. The point isn't the workout, it's showing yourself every day that you're also a project worth time." },
        ],
      },
      {
        h2: "Fewer projects, not better time management",
        blocks: [
          { p: "My first instinct was to plan better: tighter schedules, more apps, a smarter to-do list. It didn't help, because the problem wasn't how I used my hours. There were simply too many things in them." },
          { p: "What helped was the opposite: **I stopped taking projects I didn't need.** If time is already short, there's no point giving it to things that are someone else's or just unnecessary. The first push came from the book Essentialism by Greg McKeown." },
          { p: "Research points the same way. In a Gallup survey of nearly 7,500 employees, the factors most linked to burnout were about the job itself: unfair treatment, an unmanageable workload, unclear expectations, little support from a manager and unreasonable time pressure ([Gallup](https://www.gallup.com/workplace/237059/employee-burnout-part-main-causes.aspx)). A better morning routine doesn't fix any of these. Removing work does." },
        ],
      },
      {
        h2: "Rest that actually rests",
        blocks: [
          { p: "The third thing I did was **delete social media.** I noticed that I was hooked on scrolling and that it was eating the little free time I had. Lying on the sofa with a phone felt like rest, but I got up just as tired." },
          { p: "Later I found an explanation. Work psychologists describe four “recovery experiences” that actually restore you: mentally switching off from work, relaxing, doing something challenging outside work, and having control over your free time ([Sonnentag and Fritz, 2007](https://kops.uni-konstanz.de/entities/publication/901f4299-e3f5-46af-99cb-a27bdd4bca71)). Endless scrolling gives you almost none of them. There's more on this in the guide on [how to rest properly](/guides/leisure)." },
          { p: "Today the main rule for me is our Wednesday. The team works [four days a week with Wednesday off](/blog/four-day-week-wednesday-off), and on that day I try not to work at all: no phone, no laptop. It's the one day a week when nobody, me included, expects anything from me." },
        ],
      },
      {
        h2: "What didn't help",
        blocks: [
          { list: [
            "**Pushing through.** Five days without sleep didn't get the project done faster. By the end I couldn't function at all and lost 2 more days to sleep.",
            "**Coffee and energy drinks.** They hide the tiredness for a few hours, and then you pay it back with interest.",
            "**Rest as a reward.** “I'll rest after the deadline” never works, because there's always another deadline. Rest has to be in the plan, not after it.",
            "**Fixing only work.** Burnout shows at work, but in my case the cause was that every other area of my life, from health to friends, had been empty for years.",
          ] },
        ],
      },
      {
        h2: "How long it takes",
        blocks: [
          { p: "I won't promise a timeline. For me, the body came back in about a year, from 48 to 65 kilograms. The habit of measuring my worth by hours took longer, and honestly, I still catch it sometimes." },
          { todo: "Edward: one or two real sentences here. How long until work felt normal again? Did you talk to a doctor or anyone close? Leave it out if you'd rather not." },
          { p: "There's no fixed number for everyone. Early burnout can ease in a few weeks once the pressure drops and sleep comes back. Long burnout can take months, and it usually goes better with a professional. See a doctor if the signs have lasted more than a few weeks, if rest no longer helps, or if they affect your health. A doctor can also rule out physical causes, such as thyroid problems or anaemia, that can look very similar." },
        ],
      },
      {
        h2: "If you're burned out right now",
        blocks: [
          { p: "If I burned out again tomorrow, this is the order I'd go in." },
          { steps: [
            { title: "Name it", text: "Check the [signs of burnout](/guides/signs-of-burnout) or take the short [burnout self-check](/tools#burnout-check). It's easier to treat something you've named." },
            { title: "Sleep and food first", text: "For two weeks, change nothing else. Go to bed at the same time and eat at normal times. Everything else works better on top of this." },
            { title: "Drop one thing", text: "One project, one commitment, one meeting a week. Not \"manage it better\": remove it." },
            { title: "Move a little every day", text: "A 20-minute walk counts. Don't build a perfect program, build a habit you won't skip." },
            { title: "Protect time without a screen", text: "One evening or one day a week with no work and no phone. Put it in the calendar like a meeting." },
            { title: "Look at the whole picture", text: "Score all 6 areas of your life on the [Wheel of Life](/guides/wheel-of-life). Burnout at work usually starts with the areas you stopped noticing." },
          ] },
          { p: "I don't think burnout is a sign of weakness. More often it's a sign that you've been strong for too long in only one area of life. That's why I'm building Elegix: an app that shows which area is slipping before you get to your own 48 kilograms." },
        ],
      },
    ],
    faq: [
      { q: "What is the first step to recover from burnout?", a: "Bring back sleep and regular meals, and take one thing off your plate. Rest works much better once the body has something to work with and the load is smaller. If the signs have lasted more than a few weeks, also see a doctor." },
      { q: "How long does it take to recover from burnout?", a: "There's no fixed timeline. Early burnout can ease in a few weeks once the pressure drops. Long burnout can take months and usually goes better with professional support." },
      { q: "Can you recover from burnout without quitting your job?", a: "Often, yes, if something about the load changes: fewer projects, clearer expectations, real time off. If nothing about the job can change, rest alone usually doesn't hold, and it's worth thinking about the job itself." },
    ],
    related: ["signs-of-burnout", "work-life-balance", "wheel-of-life"],
    cta: {
      title: "See which area is slipping, *before* burnout",
      text: "Elegix links your goals, habits and tasks to 6 areas of life and shows every week what gets your time and what you keep putting off. Free for iOS and Android. Join the waitlist for early access.",
    },
  },
];

export const postHref = (p: Pick<BlogPost, "slug">) => `/blog/${p.slug}`;

/** The posts in a site language, newest first. */
export function postsOf(lang: Lang) {
  const list = [...(lang === "uk" ? UK_POSTS : POSTS)].sort((a, b) => b.published.localeCompare(a.published));
  return { POSTS: list, postBySlug: (slug: string) => list.find((p) => p.slug === slug) };
}

/** Someone on the team in a site language (name, role, photo), from their English name. */
export function teamMember(lang: Lang, person: string) {
  const i = contentOf("en").TEAM.members.findIndex((m) => m.name === person);
  return i < 0 ? undefined : contentOf(lang).TEAM.members[i];
}

/** The comments that may show on this build: real ones always, drafts on previews only. */
export const visibleComments = (p: BlogPost) => (p.comments ?? []).filter((c) => !c.draft || SHOW_DRAFTS);
