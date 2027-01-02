/**
 * Guides (/guides/…) and the 6 life area pages (also /guides/…, e.g. /guides/health): long-form pages written for the searches people
 * actually make ("wheel of life", "signs of burnout", "how to improve work life balance"). Each one ends in
 * the waitlist, so search traffic turns into signups.
 *
 * Inline markup in body text (see components/ui/Inline.tsx):
 *   [words](/path)  a link, internal or external
 *   **words**       bold
 */
import { AREAS, AREAS_SECTION, type AreaKey, type MediaSlot } from "@/lib/content";
import { EXTRAS } from "@/lib/guide-extras";
import { UK_GUIDES } from "@/lib/uk/guides";
import { UK_EXTRAS } from "@/lib/uk/guide-extras";
import type { Lang } from "@/lib/i18n";
import { AREA_SLUGS, areaHref } from "@/lib/area-slugs";

export type Block =
  | { p: string }
  | { list: string[] }
  | { steps: { title: string; text: string }[] }
  | { tip: string }
  /** blog posts: a note for the author where a real fact belongs; shown on previews only (lib/drafts.ts), never in production */
  | { todo: string }
  /** a photo inside the text, full width of the column, with an optional caption */
  | { img: { src: string; alt: string; caption?: string; ratio?: string } }
  /** app screens side by side (2 to 4 tall phone images), with an optional caption under the row */
  | { screens: { src: string; alt: string }[]; caption?: string }
  /** a published quote from an outside expert: their exact words, who they are and where they said it (shown and listed under Sources) */
  | { quote: { text: string; by: string; role: string; source: string; url: string } }
  /** blog posts: a quote from someone on the team in the middle of the text (English name as in TEAM.members).
   *  `draft: true` marks placeholder words: shown on previews only, never in production */
  | { team: { person: string; text: string; draft?: boolean } };

/** Interactive tools (components/ui/GuideTool.tsx). They live on the Tools page (/tools), never inside a guide:
 *  a guide links to one in a sentence, like [free hours calculator](/tools#hours-calculator). */
export type GuideToolName = "wheel-calculator" | "wheel-template" | "burnout-check" | "hours-calculator";

/** Extra depth for a guide or life area page, kept in lib/guide-extras/<slug>.ts so each page's long-form
 *  text lives in its own file. Sections go in before a closing section that mentions Elegix. */
export type GuideExtra = {
  /** `before` puts a section in front of the existing section with that h2 */
  sections: { h2: string; blocks: Block[]; before?: string }[];
  faq?: { q: string; a: string }[];
  /** date of the last real update to the page, shown as "Updated" */
  updated?: string;
  /** what changed in each real update, newest first; shown as "What changed" at the end of the page */
  changes?: Change[];
};

export type Change = { date: string; text: string };

export type Guide = {
  slug: string;
  /** the h1 */
  title: string;
  /** the <title> tag, without the " · Elegix" suffix */
  metaTitle: string;
  description: string;
  label: string;
  /** life areas the page is about, main one first; empty means it covers all 6 (the hub's "All 6 areas" filter) */
  areas: AreaKey[];
  /** an expert who checked the page; shown as "Reviewed by" and only set for a real, named reviewer */
  reviewer?: Reviewer;
  /** opening paragraph under the h1 */
  lede: string;
  published: string;
  updated: string;
  minutes: number;
  media: MediaSlot;
  sections: { h2: string; blocks: Block[] }[];
  faq?: { q: string; a: string }[];
  /** slugs of guides to link at the end */
  related: string[];
  /** what changed in each real update (from lib/guide-extras), newest first */
  changes?: Change[];
  cta: { title: string; text: string };
};

/** The words of a guide or life area page, the part that changes between languages. */
export type GuideText = Pick<Guide, "title" | "metaTitle" | "description" | "label" | "lede" | "sections" | "faq" | "cta"> & {
  /** alt text of the page photo */
  alt: string;
  /** what changed in each update, in this language */
  changes?: Change[];
};

export type Reviewer = { name: string; credentials: string; url?: string };

export type AreaGuide = Omit<Guide, "related"> & { area: AreaKey };

const CTA = {
  title: "See all 6 areas of your life in *one place*",
  text: "Elegix tracks your goals, habits and tasks across 6 life areas and shows which one is slipping, before it turns into burnout. Free app for iOS and Android. Join the waitlist for early access.",
};

const PHOTO = (src: string, alt: string): MediaSlot => ({ src, alt, brief: alt, ratio: "16 / 9" });

const BASE_GUIDES: Guide[] = [
  {
    slug: "wheel-of-life",
    areas: [],
    title: "The Wheel of Life: how to fill it in and what to do with your score",
    metaTitle: "Wheel of Life: how to fill it in and read your score",
    description: "What the Wheel of Life is and isn't, how to score your 6 life areas in ten minutes, how to read the shape you get, and how to turn the lowest score into one weekly step.",
    label: "Guide · Wheel of Life",
    lede: "The Wheel of Life is a simple exercise: you rate how satisfied you are with each part of your life and draw it as a circle. It takes ten minutes and a pen. It won't tell you anything you don't already know somewhere, but it puts it on one page, and that is usually enough to show which part of your life you've stopped looking at.",
    published: "2026-10-22",
    updated: "2026-11-25",
    minutes: 7,
    media: PHOTO("/images/area-meaning.jpg", "A woman standing at a tall window at dusk, thinking"),
    sections: [
      {
        h2: "What it is, and what it isn't",
        blocks: [
          { p: "The wheel is a circle cut into slices, one slice per area of life. You score each area from 1 to 10 and shade the slice up to that number. The edge you end up with is bumpy, and the bumps are the point: they show where your life is out of balance." },
          { p: "It is usually credited to Paul J. Meyer, an American self-improvement author who used life-area wheels in his goal-setting programmes from the 1960s. There's no single original version that everyone copies, which is why you'll find wheels with 6, 8 or 12 areas. Coaches have adapted it for decades." },
          { p: "It's also worth being clear about what the wheel is not. It's a reflection exercise, not a validated psychological test. Your 6 and a friend's 6 don't mean the same thing, and the score can't diagnose anything. What it does well is make you look at all of your life at once, instead of only at the part that's shouting loudest." },
        ],
      },
      {
        h2: "The 6 areas we use",
        blocks: [
          { p: "More slices give more detail but make the wheel harder to read and harder to repeat. We use six, because six cover a whole life and take under a minute to score:" },
          { list: [
            "**[Health](/guides/health):** sleep, movement, food and energy.",
            "**[Relationships](/guides/relationships):** family, friends, partner and community.",
            "**[Spirituality](/guides/spirituality):** values, reflection and inner calm.",
            "**[Leisure](/guides/leisure):** rest, play and things you do for fun.",
            "**[Personal growth](/guides/personal-growth):** learning, skills and new challenges.",
            "**[Finance & career](/guides/finance-and-career):** work, income and savings.",
          ] },
          { p: "If something important to you doesn't fit, such as parenting or home, add it. A wheel you believe in is more useful than a perfect template. Just keep the same areas for a few months, or you won't be able to compare one wheel with the next." },
        ],
      },
      {
        h2: "How to fill it in",
        blocks: [
          { steps: [
            { title: "Draw the circle", text: "Split it into six slices and write one area next to each. Mark rings from 1 at the centre to 10 at the edge." },
            { title: "Ask one question per area", text: "“How satisfied am I with this part of my life right now?” Not last year, and not after the next promotion. If a general question is hard to answer, make it concrete: how many nights did I sleep well in the last two weeks? Who did I actually spend time with?" },
            { title: "Score quickly", text: "A few seconds per area. If you spend a minute on one number, you're usually negotiating with yourself. 10 means you wouldn't change anything, 1 means it hurts." },
            { title: "Shade the slices", text: "Colour each slice from the centre out to its score, then look at the shape." },
            { title: "Write one sentence for each low score", text: "For every area under 6, finish the sentence “It's low because…”. A number on its own doesn't tell you what to do. The sentence often does." },
          ] },
          { p: "If you'd rather not draw, there is a free online [Wheel of Life calculator with a printable template](/tools/wheel-of-life-calculator). You don't need an account." },
        ],
      },
      {
        h2: "How to read the shape",
        blocks: [
          { p: "Look at the shape before the average. A few shapes come up often:" },
          { list: [
            "**One deep dent.** Most areas are fine and one is far behind. The easiest wheel to work with, because you know where to start.",
            "**Lopsided.** One or two areas at 8 to 10, the rest low. Often the high area is taking the time and energy of the others, so the first step is to take something away from it, not to add a new goal somewhere else.",
            "**Small and even.** Everything around 4 or 5. Nothing is on fire and nothing feels good. This shape often points at tiredness rather than at one area. Start with sleep and rest, and if it has lasted for weeks, read about the [signs of burnout](/guides/signs-of-burnout).",
          ] },
          { p: "The average is worth writing down, but the gaps matter more. An average of 7 made of 9s and 3s feels very different from one made of 7s." },
          { p: "And a 10 everywhere is not the goal. A launch month or a new baby will pull the wheel out of shape for a while, and that can be a fine choice. The problem is an area that slides for a year without you looking at it." },
        ],
      },
      {
        h2: "What to do after",
        blocks: [
          { p: "Most people stop at the picture, feel bad for a day and change nothing. The wheel is a diagnosis, so it needs one small next step:" },
          { steps: [
            { title: "Pick one area", text: "The lowest one, or the one where a small change would lift the others. Better sleep often helps health, leisure and work at the same time." },
            { title: "Choose one action for this week", text: "Small enough that you can't really fail: two evening walks, one call to a friend, an hour of reading on Sunday. Give it a day and a time." },
            { title: "Re-score once a week", text: "Rating six areas again takes a minute. It's how you notice an area slipping while it's still easy to fix. Daily is too often: the scores start to follow your mood." },
            { title: "Look back once a month", text: "Did the dent close? Did another area pay for it? Then pick the next area." },
          ] },
          { p: "This weekly loop is what [Elegix](/about) is built around: a short weekly check-in across the same 6 areas, goals and habits tied to each one, and a monthly look back. If you'd rather do it on paper, our [10-minute weekly review](/guides/weekly-review) works the same way." },
        ],
      },
    ],
    faq: [
      { q: "How often should I do the Wheel of Life?", a: "A quick re-score of all areas once a week, and a full wheel with notes once a month. Also redo it after a big change, such as a new job, a move or a new baby." },
      { q: "What is a good Wheel of Life score?", a: "There's no passing grade, and scores aren't comparable between people. What matters is the gap between your highest and lowest areas, and whether the lowest one is moving." },
      { q: "Is the Wheel of Life scientifically validated?", a: "No. It's a coaching and reflection exercise, not a validated psychological test. It's useful for noticing patterns in your own life, not for diagnosing anything." },
      { q: "What if all my scores are low?", a: "A wheel where everything is low often points at exhaustion rather than one problem. Start with sleep and rest, and if you've felt this way for weeks, talk to a doctor or a mental health professional." },
    ],
    related: ["weekly-review", "how-to-choose-priorities-in-life", "signs-of-burnout"],
    changes: [
      { date: "2026-11-25", text: "Rewritten and shortened, with an honest note on what the wheel can't do. The calculator and the printable template moved to the Tools page." },
    ],
    cta: CTA,
  },
  {
    slug: "signs-of-burnout",
    areas: ["health", "career"],
    title: "12 signs of burnout in high achievers, and what to do first",
    metaTitle: "Signs of burnout in high achievers: 12 early warnings",
    description: "How the WHO defines burnout, 12 everyday signs of it in your body, your work and the rest of your life, how it differs from depression, and the first steps that help.",
    label: "Guide · Burnout",
    lede: "People who are good at their jobs rarely burn out in one dramatic day. The work keeps getting done and the results stay fine, so the cost shows up somewhere else first: sleep, patience, friends, the things they used to enjoy. This guide is about noticing it there, early, while it's still easy to turn around.",
    published: "2026-10-22",
    updated: "2026-11-25",
    minutes: 7,
    media: PHOTO("/images/area-career.jpg", "A woman working late on a laptop at a wooden table"),
    sections: [
      {
        h2: "What burnout is, and what it isn't",
        blocks: [
          { p: "The World Health Organization describes burnout as a result of chronic workplace stress that hasn't been successfully managed. It has three parts: exhaustion, growing mental distance or cynicism about your job, and a feeling that you're less effective. The WHO lists it as an occupational phenomenon, not a medical condition, and it refers specifically to work, not to other parts of life ([WHO, 2019](https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases))." },
          { p: "Those three parts come from decades of research by Christina Maslach and colleagues, who also built the questionnaire researchers still use to measure burnout. One of their findings is worth knowing: burnout is less about a weak person than about a poor fit between the person and the job, such as too much work, too little control or too little recognition ([Maslach and Leiter, World Psychiatry, 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4911781/))." },
          { p: "This guide is not medical advice. If you feel hopeless, can't get through the day or have thoughts of harming yourself, talk to a doctor or a mental health professional today." },
        ],
      },
      {
        h2: "12 signs to watch for",
        blocks: [
          { p: "The list below is not a clinical checklist. It's what the three parts of burnout tend to look like in an ordinary week. One sign on its own means little. Several that have been true most weeks for a month are worth taking seriously." },
          { p: "**In your body**" },
          { list: [
            "**You're tired after a full night's sleep.** Rest stops working the way it used to.",
            "**Sleep is the first thing you cut.** Late nights feel like the only time that's yours.",
            "**You get ill at the start of every holiday.** As if your body waits for permission.",
            "**Exercise quietly disappeared.** Not a decision, just weeks without it.",
          ] },
          { p: "**In your work**" },
          { list: [
            "**Everything is urgent and nothing feels important.** You're busy all day and can't say what moved.",
            "**Small tasks feel heavy.** An email you'd have answered in two minutes sits for three days.",
            "**Cynicism creeps in.** “What's the point” about work you used to care about.",
            "**You can't switch off.** Work follows you into the shower, dinner and bed.",
          ] },
          { p: "**In the rest of your life**" },
          { list: [
            "**Friends stopped asking.** You said no enough times that the invitations dried up.",
            "**Hobbies became “someday”.** You can't remember the last thing you did just for fun.",
            "**You're short with the people closest to you.** Your patience is gone by the time you get home.",
            "**You numb instead of rest.** Scrolling, snacks, another episode: things that pass the time but don't refill you.",
          ] },
          { p: "Most of these don't show up in your work results at first, which is exactly why people who are good at their jobs miss them. If you want to count them, there's a short private [burnout self-check](/tools/burnout-test) on our Tools page. Doing it again in two weeks tells you more than doing it once: the direction matters more than the number." },
        ],
      },
      {
        h2: "Burnout, stress or depression?",
        blocks: [
          { p: "They overlap, and one can lead to another, so this is a rough guide, not a way to label yourself. Stress usually feels like too much. Burnout feels like not enough left, and it's tied to work. Depression affects your whole life, not only work, and needs a professional to assess it." },
          { p: "One question helps: does it lift when work is gone for a while? If a real break helps, burnout is the more likely pattern. If nothing helps, not even the things you used to love, that's a strong reason to see a doctor. The NHS lists the [symptoms of depression](https://www.nhs.uk/mental-health/conditions/depression-in-adults/symptoms/) and advises seeing a GP if you've felt low for most of the day, most days, for more than two weeks." },
        ],
      },
      {
        h2: "Why it happens to people who are doing well",
        blocks: [
          { p: "In a Gallup survey of nearly 7,500 full-time employees, 23% said they felt burned out at work very often or always, and another 44% sometimes. The factors most linked to it were unfair treatment at work, an unmanageable workload, unclear expectations, a lack of support from a manager, and unreasonable time pressure ([Gallup, 2018](https://www.gallup.com/workplace/237059/employee-burnout-part-main-causes.aspx))." },
          { quote: { text: "A dysfunctional workplace is not something for people to endure. It is something to change.", by: "Christina Maslach and Michael P. Leiter", role: "psychologists and burnout researchers, authors of The Burnout Challenge", source: "The Burnout Challenge, quoted in Greater Good Magazine (2023)", url: "https://greatergood.berkeley.edu/article/item/where_to_start_if_you_feel_burned_out_at_work" } },
          { p: "Notice that most of these are about the job, not the person. That matters, because the usual advice, more yoga and a better morning routine, can't fix an impossible workload. It can help you notice it sooner, and give you the energy to change what can be changed." },
          { p: "People who love their work are not protected. If anything, caring about the job makes it easier to give it every hour while the rest of life quietly empties." },
        ],
      },
      {
        h2: "What to do first",
        blocks: [
          { steps: [
            { title: "Make it visible", text: "Score your 6 life areas from 1 to 10 with the [Wheel of Life](/guides/wheel-of-life). “Health 3, Leisure 2” on paper is harder to ignore than a vague feeling of being tired." },
            { title: "Protect sleep first", text: "Pick a fixed time to stop working in the evening and hold it for two weeks. Most other changes work better once you're rested." },
            { title: "Change one thing at work", text: "Look at the causes above. Which one applies to you? Bring one specific request to your manager: a deadline moved, a project handed over, a clearer priority. You don't have to use the word “burnout” or share anything medical." },
            { title: "Add one thing back", text: "Something that used to refill you, a walk, a call, an instrument. Put it in this week's calendar like a meeting." },
            { title: "Check in weekly", text: "Re-score your areas once a week. A [10-minute weekly review](/guides/weekly-review) catches the slide long before it becomes a crash." },
          ] },
          { p: "And talk to someone: a partner, a friend, a doctor. See a professional if the signs have lasted more than a few weeks, if rest no longer helps, or if they affect your health or relationships. A GP can also rule out physical causes, such as thyroid problems or anaemia, that can look similar." },
        ],
      },
    ],
    faq: [
      { q: "Is burnout a medical diagnosis?", a: "Not according to the WHO. In the ICD-11 it is listed as an occupational phenomenon tied to chronic, unmanaged workplace stress, not as a medical condition. Some countries treat it differently for sick leave, so ask your doctor." },
      { q: "How long does it take to recover from burnout?", a: "There's no fixed timeline. Early burnout can ease in a few weeks once the pressure drops and sleep comes back. Long-term burnout can take months and usually goes better with professional support." },
      { q: "Can you burn out from a job you love?", a: "Yes. Caring about the work makes it easy to give it every hour, while health, people and rest quietly lose out." },
    ],
    related: ["work-life-balance", "four-day-work-week-extra-day", "weekly-review"],
    changes: [
      { date: "2026-11-25", text: "Rewritten and shortened, with the causes of burnout from the research and a clearer line between burnout and depression. The self-check moved to the Tools page." },
    ],
    cta: CTA,
  },
  {
    slug: "work-life-balance",
    areas: ["career", "health"],
    title: "How to improve work-life balance when you love your work",
    metaTitle: "How to improve work-life balance if you love your work",
    description: "Work-life balance for people who like their jobs: what long hours actually do to health, how to see what the rest of your life is paying, and boundaries that hold.",
    label: "Guide · Work-life balance",
    lede: "Most advice on work-life balance assumes you'd rather not be at work. If you like your job, “just work less” doesn't land. What helps is seeing what the rest of your life is quietly paying for the work, and making those trades on purpose instead of by default.",
    published: "2026-10-22",
    updated: "2026-11-25",
    minutes: 7,
    media: PHOTO("/images/area-health.jpg", "A man running on a track at sunrise"),
    sections: [
      {
        h2: "Balance isn't equal hours",
        blocks: [
          { p: "Work-life balance doesn't mean eight hours of work, eight of life and eight of sleep. Some seasons are heavy: a launch, exams, a new role, a newborn. That can be a good choice. Balance means no part of your life is neglected for so long that it breaks, and it's measured over months, not days." },
          { p: "“Life” is also too vague to work with. It's your [health](/guides/health), your [relationships](/guides/relationships), your [rest](/guides/leisure), your [growth](/guides/personal-growth) and your [sense of meaning](/guides/spirituality), and each of them can slip on its own while the others look fine." },
        ],
      },
      {
        h2: "What long hours actually cost",
        blocks: [
          { p: "The clearest evidence is about very long weeks. A joint WHO and ILO analysis found that working 55 hours or more a week was linked to an estimated 35% higher risk of stroke and a 17% higher risk of dying from heart disease, compared with a 35 to 40 hour week. They linked about 745,000 deaths in 2016 to long working hours ([WHO, 2021](https://www.who.int/news/item/17-05-2021-long-working-hours-increasing-deaths-from-heart-disease-and-stroke-who-ilo))." },
          { quote: { text: "We don't pay people for their stamina; we pay them for their judgment.", by: "Arianna Huffington", role: "founder of The Huffington Post and Thrive Global", source: "Knowledge at Wharton (2014)", url: "https://knowledge.wharton.upenn.edu/article/third-metric-success-arianna-huffington/" } },
          { p: "Those are numbers about whole populations, not a forecast for you, and most people's problem isn't a 60-hour week. It's a 45-hour week plus email at night, plus a phone on the table at dinner, until there are no hours left that work doesn't touch." },
          { p: "It helps to count. A week has 168 hours. Take away the hours you really work (not the ones in your contract), commuting, sleep and the basics like cooking and cleaning, and what's left is usually less than people expect. The [free hours calculator](/tools#hours-calculator) on our Tools page does the sum. The point isn't guilt. It's to see the hours you can actually choose." },
        ],
      },
      {
        h2: "Seven things that help",
        blocks: [
          { steps: [
            { title: "Look at the whole picture", text: "Rate your 6 life areas from 1 to 10 with the [Wheel of Life](/guides/wheel-of-life). Usually one or two areas are carrying the cost of the job, and it's easier to act on a number than on a feeling." },
            { title: "Set one end time and keep it", text: "Pick a time when work stops on most days, and tell someone about it. One boundary that holds is worth more than five you ignore." },
            { title: "Plan the week, not just the day", text: "On Sunday, put two or three things that aren't work into the calendar first: a workout, dinner with a friend, an evening off. Work fills the rest." },
            { title: "Write which area each goal serves", text: "If every goal you have sits under work and money, that's your answer. Our guide to [goals for every area of life](/guides/goals-for-every-area-of-life) has examples." },
            { title: "Keep the first and last hour free of work", text: "No email in the first hour after you wake up or the last hour before sleep." },
            { title: "Choose rest that refills you", text: "Scrolling passes the time but rarely leaves you rested. A walk, something with your hands or time with people you like usually do more." },
            { title: "Look back every week", text: "Ten minutes on Sunday with a [weekly review](/guides/weekly-review): what went well, which area slipped, one step for next week." },
          ] },
        ],
      },
      {
        h2: "Boundaries other people will accept",
        blocks: [
          { p: "Boundaries work best when they're specific, said once, and kept. A few lines you can adapt:" },
          { list: [
            "“I'm offline after 7. If it's urgent, call me, otherwise I'll answer first thing tomorrow.”",
            "“I can take this on if we move the deadline on X. Which one matters more right now?”",
            "“I keep Thursday evenings free. Could we do Wednesday or Friday instead?”",
          ] },
          { p: "Expect a little friction the first few times. Most people adjust quickly once a boundary is consistent. If the hours are too many no matter how you arrange them, that's a workload problem, not a time-management one, and it's worth raising with your manager as one specific request: a deadline, a project, a priority." },
        ],
      },
      {
        h2: "Signs your balance is off",
        blocks: [
          { p: "You're productive but not happy. You keep promising yourself things will change “after this project”. Your friends stopped asking. Your body sends small signals: tired mornings, a sore back, a cold at the start of every holiday. If several of these sound familiar, read the [12 signs of burnout](/guides/signs-of-burnout)." },
          { p: "[Elegix](/about) is built to show this early: you see your 6 areas side by side, every week, so the one that's slipping is visible before it becomes a crisis." },
        ],
      },
    ],
    faq: [
      { q: "What is a good work-life balance?", a: "One where no area of your life is neglected for long. You can work hard for a season, as long as your health, relationships and rest aren't quietly falling apart while you do." },
      { q: "How many hours a week is too many?", a: "There's no single number for everyone, but the WHO and ILO found that 55 hours or more a week is linked to a higher risk of stroke and heart disease than a 35 to 40 hour week." },
      { q: "How do I improve work-life balance without working less?", a: "Look at what the other areas of your life are paying, protect a few fixed hours that work doesn't touch, and review once a week. Often the problem is that work leaks into every hour, not the total number of hours." },
    ],
    related: ["signs-of-burnout", "four-day-work-week-extra-day", "weekly-review"],
    changes: [
      { date: "2026-11-25", text: "Rewritten and shortened, with the WHO and ILO research on long hours. The free hours calculator moved to the Tools page." },
    ],
    cta: CTA,
  },
  {
    slug: "goals-for-every-area-of-life",
    areas: [],
    title: "How to set goals for every area of your life",
    metaTitle: "How to set goals for every area of life, with examples",
    description: "One small goal for each of 6 areas of life, a reason why, and a weekly habit with a day and a time. What goal research actually supports, with examples you can adapt.",
    label: "Guide · Goals",
    lede: "Most people set goals for one part of life, usually work or money, and then wonder why the rest feels thin. Setting one small goal for each area won't make you more ambitious. It makes sure your ambition isn't quietly paid for by everything else.",
    published: "2026-10-22",
    updated: "2026-11-25",
    minutes: 6,
    media: PHOTO("/images/area-growth.jpg", "A stack of books on a green armchair next to plants"),
    sections: [
      {
        h2: "Why one goal per area",
        blocks: [
          { p: "Goals compete for the same hours. When every goal is about your career, your calendar quietly says that health and people can wait. One goal per area forces a choice in each part of your life. It also keeps each goal small, which matters, because you'll be keeping six of them alongside a job." },
          { p: "That doesn't mean six ambitious goals. Pick one or two areas to really push, and give the rest a maintenance goal: something that stops them from slipping." },
        ],
      },
      {
        h2: "What the research supports",
        blocks: [
          { p: "Two findings are well established and useful here." },
          { list: [
            "**Specific goals beat “do your best”.** Across decades of studies, people with clear, specific goals did better than people told to simply do their best ([Locke and Latham, American Psychologist, 2002](https://doi.org/10.1037/0003-066X.57.9.705)). “Run a 5K by March” gives you something to check. “Be healthier” doesn't.",
            "**Deciding when and where helps you start.** Plans in the form “when X happens, I'll do Y” made people noticeably more likely to follow through, in a review of 94 studies ([Gollwitzer and Sheeran, Advances in Experimental Social Psychology, 2006](https://doi.org/10.1016/S0065-2601%2806%2938002-1)). That's why every goal below has a habit with a day and a time.",
          ] },
          { p: "Neither finding promises that a goal will change your life. They just make it more likely that you'll actually do the thing you wrote down." },
        ],
      },
      {
        h2: "A 4-step method",
        blocks: [
          { steps: [
            { title: "Score your areas", text: "Start with the [Wheel of Life](/guides/wheel-of-life). The lowest scores are where a goal will change the most." },
            { title: "Write one goal per area", text: "Concrete, with an end: “Run a 5K by March”, not “be healthier”. If an area is fine, a maintenance goal is enough." },
            { title: "Add your why", text: "One sentence on why it matters to you. On tired days, the reason is what gets you moving, not the goal." },
            { title: "Link a weekly habit", text: "One action you repeat every week, with a day and a time. The goal is the direction. The habit is what actually moves you." },
          ] },
        ],
      },
      {
        h2: "Examples for each area",
        blocks: [
          { p: "These are examples to adapt, not a list to copy. A good goal for you depends on where you are now." },
          { list: [
            "**[Health](/guides/health):** sleep 7 hours on weeknights for a month. Habit: screens off at 22:30.",
            "**[Relationships](/guides/relationships):** get back in touch with three old friends this quarter. Habit: one call every Sunday afternoon.",
            "**[Spirituality](/guides/spirituality):** write down the five values that matter most to you. Habit: ten minutes of journaling on Friday evening.",
            "**[Leisure](/guides/leisure):** learn three songs on the guitar. Habit: two 20-minute practice sessions a week, Tuesday and Saturday.",
            "**[Personal growth](/guides/personal-growth):** read six books this half-year. Habit: 20 pages before bed.",
            "**[Finance & career](/guides/finance-and-career):** build a three-month emergency fund. Habit: move a fixed amount to savings every payday.",
          ] },
        ],
      },
      {
        h2: "Keep them alive",
        blocks: [
          { p: "Goals die in a notes app. Look at them once a week in a [10-minute weekly review](/guides/weekly-review) and re-score your areas once a month. If a goal hasn't moved for a month, make the habit smaller rather than the goal bigger. A ten-minute walk you take beats an hour at the gym you skip." },
          { quote: { text: "It's not a function of repetition, it's a function of emotion.", by: "BJ Fogg", role: "behavior scientist at Stanford, author of Tiny Habits", source: "Stanford Graduate School of Business (2023)", url: "https://www.gsb.stanford.edu/insights/building-habits-key-lasting-behavior-change" } },
          { p: "[Elegix](/about) is built on this method: every goal, habit and task belongs to one of 6 life areas, each goal carries your reason, and the weekly check-in shows whether your goals are changing anything." },
        ],
      },
    ],
    faq: [
      { q: "How many goals should I have at once?", a: "One per area of life at most, with only one or two of them ambitious. The rest can be maintenance goals that stop an area from slipping." },
      { q: "What's the difference between a goal and a habit?", a: "A goal is the result you want, such as running a 5K by March. A habit is the repeated action that gets you there, such as two runs a week on Tuesday and Saturday." },
      { q: "What if I keep dropping my goals?", a: "Make the weekly habit smaller and give it a fixed day and time. Most goals fail because the step is too big for a busy week, not because the goal is wrong." },
    ],
    related: ["wheel-of-life", "plan-next-year-by-area-of-life", "weekly-review"],
    changes: [
      { date: "2026-11-25", text: "Rewritten and shortened, with the two goal-setting findings that are well supported and cited from the original papers." },
    ],
    cta: CTA,
  },
  {
    slug: "weekly-review",
    areas: [],
    title: "The 10-minute weekly review that keeps your life in balance",
    metaTitle: "Weekly review template: 10 minutes and 12 questions",
    description: "A free weekly review template for your whole life: re-score 6 areas, note one win and one slip, choose one step, plus 12 weekly reflection questions. How it differs from GTD.",
    label: "Guide · Weekly review",
    lede: "Most parts of life don't fall apart in a day. They slide, a little each week, and you notice months later. A weekly review is the smallest habit that catches the slide early: ten minutes, once a week, looking at all of your life instead of only at work.",
    published: "2026-10-22",
    updated: "2026-12-24",
    minutes: 5,
    media: PHOTO("/images/area-home.jpg", "A bright, tidy living room with plants and an orange armchair"),
    sections: [
      {
        h2: "Why once a week",
        blocks: [
          { p: "Every day is too close: each one looks like an exception. Once a month is too far: by then an area has been slipping for weeks. A week is long enough to see a pattern and short enough to fix it with one small step." },
          { p: "There's also some evidence that stopping to reflect is time well spent. In a field study at a large call centre, new employees who spent the last 15 minutes of their day writing about what they had learned did about 23% better on the final test of their training than those who used the time to keep working ([Harvard Business School Working Knowledge, 2014](https://www.library.hbs.edu/working-knowledge/reflecting-on-work-improves-job-performance)). It's one study about learning a job, not about life balance, but the idea carries: experience turns into change when you stop and look at it." },
        ],
      },
      {
        h2: "The 10-minute template",
        blocks: [
          { steps: [
            { title: "Re-score your 6 areas (1 minute)", text: "Rate [health](/guides/health), [relationships](/guides/relationships), [spirituality](/guides/spirituality), [leisure](/guides/leisure), [personal growth](/guides/personal-growth) and [finance & career](/guides/finance-and-career) from 1 to 10. Don't think long, and compare with last week." },
            { title: "One win (2 minutes)", text: "What went well? Which goal or habit moved? Write it down. Noticing progress is a big part of what keeps people doing this." },
            { title: "One slip (2 minutes)", text: "Which area dropped or stayed low? Finish the sentence “It slipped because…”. Be curious rather than harsh." },
            { title: "One step for next week (3 minutes)", text: "Choose one small action for the area that needs you most and put it in the calendar now, with a day and a time." },
            { title: "Look at the week ahead (2 minutes)", text: "Is there room for that step? If the week is already full, decide now what gives, rather than on Wednesday night." },
          ] },
          { p: "A few questions help when you're stuck: Where did my time go that I didn't choose? Who did I not see that I wanted to? What am I postponing “until after”? You don't need all of them every week. One honest answer is enough." },
          { tip: "Do it at the same time each week, for example Sunday evening with a coffee. A fixed slot is what turns it into a habit you don't have to think about." },
        ],
      },
      {
        h2: "Weekly reflection questions for each area",
        blocks: [
          { p: "When a score feels off and you don't know why, one of these questions usually finds it. Pick the two for your lowest area, not all twelve." },
          { list: [
            "**Health:** How many nights did I sleep 7 hours or more? What did my body ask for that I ignored?",
            "**Relationships:** Who did I really spend time with, not just message? Who do I miss?",
            "**Spirituality:** When did I feel calm or grateful this week? What did I do that went against what I value?",
            "**Leisure:** What did I do just for fun? What did I postpone “until after”?",
            "**Personal growth:** What did I learn or practise? What am I curious about that I keep putting off?",
            "**Finance & career:** What work moved something that matters? Where did work take time I didn't choose to give?",
          ] },
        ],
      },
      {
        h2: "Copy the template",
        blocks: [
          { p: "Paste this into your notes app or calendar event and fill it in each week:" },
          { list: [
            "**Scores (1–10):** Health … · Relationships … · Spirituality … · Leisure … · Personal growth … · Finance & career …",
            "**Lowest area and what changed since last week:** …",
            "**One win:** …",
            "**One slip, and why:** It slipped because …",
            "**One step for next week, with a day and time:** …",
            "**What gives, if the week is full:** …",
          ] },
          { p: "Prefer a picture to numbers? Re-rate your areas with the free [Wheel of Life calculator](/tools/wheel-of-life-calculator) and compare the shape with last week." },
        ],
      },
      {
        h2: "How it differs from the GTD weekly review",
        blocks: [
          { p: "If you know David Allen's Getting Things Done, you know its weekly review: get clear, get current, get creative, with steps like emptying your inboxes and going through your project and someday lists ([Getting Things Done, 2009](https://gettingthingsdone.com/2009/05/the-gtd-weekly-review/)). It's a good system for keeping track of commitments." },
          { p: "This review asks a different question. GTD asks whether your lists are up to date. This one asks whether your life is in the shape you want. You can do both, and some people do them back to back. If you only have ten minutes, this one tells you where the next week should go." },
        ],
      },
      {
        h2: "Why people stop, and how to keep going",
        blocks: [
          { quote: { text: "Habits are easier to form than most people think, if you do it in the right way.", by: "BJ Fogg", role: "behavior scientist at Stanford, author of Tiny Habits", source: "Stanford Graduate School of Business (2023)", url: "https://www.gsb.stanford.edu/insights/building-habits-key-lasting-behavior-change" } },
          { list: [
            "**It grows.** Ten minutes turns into an hour of planning, and an hour is easy to skip. Keep a timer on it.",
            "**It becomes a verdict.** If every review ends with a list of failures, you'll avoid it. Start with the win.",
            "**Too many steps.** Five actions for next week means none get done. One is enough.",
            "**No fixed time.** “Sometime on the weekend” usually means never. Pick a slot.",
          ] },
          { p: "Missed a week? Just do the next one. The scores from two weeks ago are still worth comparing." },
        ],
      },
      {
        h2: "Add a monthly look back",
        blocks: [
          { p: "Once a month, take ten more minutes: look at four weeks of scores, fill in a full [Wheel of Life](/guides/wheel-of-life) and ask whether the area you've been working on actually moved. Keep what works, drop what doesn't, and choose next month's area." },
          { p: "In [Elegix](/about) the weekly check-in takes about a minute and your scores, goals and habits are already in one place, so the review is about deciding, not collecting." },
        ],
      },
    ],
    faq: [
      { q: "How long should a weekly review take?", a: "About ten minutes. A short review you actually do every week is worth more than a long one you skip after a month." },
      { q: "What's the best day for a weekly review?", a: "Whatever day you can keep. Sunday evening and Friday afternoon are common because they sit between one week and the next." },
      { q: "Is this the same as the GTD weekly review?", a: "No. The GTD review keeps your task lists and projects up to date. This one checks how the six areas of your life are doing and picks one step for the week. They work well together." },
    ],
    related: ["wheel-of-life", "decision-fatigue", "signs-of-burnout"],
    changes: [
      { date: "2026-12-24", text: "Added 12 weekly reflection questions, two for each area, and a template to copy." },
      { date: "2026-11-25", text: "Rewritten and shortened. The reflection study is now cited from Harvard Business School, with what it does and doesn't show." },
    ],
    cta: CTA,
  },
  {
    slug: "how-to-choose-what-to-focus-on",
    areas: [],
    title: "How to choose what to focus on this week",
    metaTitle: "How to choose what to focus on: a 5-minute weekly method",
    description: "Too many goals and not enough week? A 5-minute Sunday method to choose one area of your life to focus on, one small action for it, and what to let go of.",
    label: "Guide · Weekly focus",
    lede: "Most weeks don't go wrong because you were lazy. They go wrong because you tried to move everything at once, and work, which always arrives with a deadline, took the hours by default. Choosing one focus for the week is a small way to fight that.",
    published: "2026-10-26",
    updated: "2026-11-25",
    minutes: 5,
    media: PHOTO("/images/how-next.jpg", "A notebook, pen and laptop on a wooden desk"),
    sections: [
      {
        h2: "Why one focus works better than a long list",
        blocks: [
          { p: "A to-do list treats every item as equal, and your week doesn't. Work comes with deadlines and other people's urgency, so it wins the fight for your time. Everything without a deadline, like sleep, friends, reading or a hobby, quietly loses." },
          { p: "This isn't a new observation. In a 1954 speech, Dwight D. Eisenhower quoted an unnamed college president: “I have two kinds of problems, the urgent and the important. The urgent are not important, and the important are never urgent” ([Quote Investigator, 2014](https://quoteinvestigator.com/2014/05/09/urgent/)). The four-box Eisenhower matrix came much later. It's useful for sorting tasks, but it doesn't help much with the bigger question of which part of your life needs you this week." },
          { p: "There's also a cost to spreading yourself across too many things. The researcher Sophie Leroy found that people who moved to a new task while the last one was unfinished did worse on the new one, because part of their attention stayed behind. She called it attention residue ([Leroy, Organizational Behavior and Human Decision Processes, 2009](https://doi.org/10.1016/j.obhdp.2009.04.002)). Her study was about work tasks over minutes, not goals over a week, but the lesson carries: four new habits at once each get the leftovers." },
        ],
      },
      {
        h2: "The 5-minute method",
        blocks: [
          { steps: [
            { title: "Score your areas (1 minute)", text: "Rate [health](/guides/health), [relationships](/guides/relationships), [spirituality](/guides/spirituality), [leisure](/guides/leisure), [personal growth](/guides/personal-growth) and [finance & career](/guides/finance-and-career) from 1 to 10. Go with your first answer." },
            { title: "Choose one area (1 minute)", text: "The lowest score, or the area that would lift the others if it moved. Tired and short-tempered? Health usually comes first, because sleep helps everything else." },
            { title: "Choose one action (2 minutes)", text: "Small and specific: “two 30-minute walks, Tuesday and Thursday at 7pm”, not “exercise more”. If you can't really fail at it, it's the right size." },
            { title: "Put it in the calendar (1 minute)", text: "Give it a day and a time, like a meeting. An action without a slot is a wish." },
          ] },
        ],
      },
      {
        h2: "What to let go of",
        blocks: [
          { p: "Choosing a focus also means choosing what you won't push this week. That isn't giving up. It's being honest about what fits into seven days." },
          { list: [
            "**Park, don't delete.** Move other goals to a “next weeks” list so they stop nagging you.",
            "**Keep the basics running.** A focus on relationships doesn't mean you stop sleeping or working. It means one area gets extra attention.",
            "**Say one no.** One meeting, favour or late evening you can decline to make room for your action.",
          ] },
        ],
      },
      {
        h2: "At the end of the week",
        blocks: [
          { p: "Next Sunday, before you choose again, check one thing: did you keep your choice? If you did, notice how that area feels now. If you didn't, ask what got in the way and make next week's action smaller. The [10-minute weekly review](/guides/weekly-review) turns this into a routine." },
          { p: "This is the loop [Elegix](/about) is built around, and where its name comes from: in Valencian, “elegix” means “choose”. Each week you choose the area that needs you, and the app shows whether your week matched the choice." },
        ],
      },
    ],
    faq: [
      { q: "What if two areas are equally low?", a: "Choose the one with the smallest first step, or the one that feeds the other. Better sleep, for example, often lifts both health and leisure. The other one can be next week's focus." },
      { q: "Can work be my weekly focus?", a: "Yes, if finance and career really is the area that's behind, for example money stress or a skill that's stalled. The point is to choose it on purpose, not to let work win by default." },
      { q: "How is this different from setting goals?", a: "Goals describe where you want to be in months or years. A weekly focus is the small step you take this week towards one of them. See [goals for every area of life](/guides/goals-for-every-area-of-life)." },
    ],
    related: ["weekly-review", "how-to-choose-priorities-in-life", "decision-fatigue"],
    changes: [
      { date: "2026-11-25", text: "Rewritten and shortened. The Eisenhower quote and the attention residue study are now cited with what they do and don't show." },
    ],
    cta: CTA,
  },
  {
    slug: "how-to-choose-priorities-in-life",
    areas: [],
    title: "How to choose your priorities in life: a simple method across 6 areas",
    metaTitle: "How to choose priorities in life: a method across 6 areas",
    description: "How to decide what matters when everything feels important: look at 6 areas of life, separate importance from urgency, and choose two priorities for the next three months.",
    label: "Guide · Priorities",
    lede: "When everything feels like a priority, nothing is. Choosing priorities isn't ranking your whole life once and forever. It's deciding what gets your best time and energy for the next few months, and being at peace with what waits.",
    published: "2026-10-26",
    updated: "2026-11-25",
    minutes: 7,
    media: PHOTO("/images/hero.jpg", "A woman in a grey sweater looking out at the sea"),
    sections: [
      {
        h2: "Why it feels so hard",
        blocks: [
          { p: "Most people don't lack priorities. They have too many, and they never really chose them. Some came with a job, some from parents, some from what everyone else seems to be doing. When you don't choose, the loudest one wins, and the loudest one is usually work, because it's the one with deadlines." },
          { p: "The method below takes about twenty minutes, a pen and a bit of quiet." },
        ],
      },
      {
        h2: "Step 1. Look at the whole picture",
        blocks: [
          { p: "Before choosing, look at all of your life, not just the part that's shouting. Score each of the 6 areas from 1 to 10 for how satisfied you are right now: [health](/guides/health), [relationships](/guides/relationships), [spirituality](/guides/spirituality), [leisure](/guides/leisure), [personal growth](/guides/personal-growth) and [finance & career](/guides/finance-and-career). This is the [Wheel of Life](/guides/wheel-of-life)." },
        ],
      },
      {
        h2: "Step 2. Ask what matters, not what's urgent",
        blocks: [
          { p: "For each area, answer two questions in one line each:" },
          { quote: { text: "If you don't prioritize your life, someone else will.", by: "Greg McKeown", role: "author of Essentialism", source: "The Tim Ferriss Show (2019)", url: "https://tim.blog/2019/01/12/the-tim-ferriss-show-transcripts-greg-mckeown/" } },
          { list: [
            "**How important is this area to me right now, from 1 to 10?** Not how important it should be. How important it is to you.",
            "**If nothing changes here for a year, how will I feel?** Some low scores you can live with. Others hurt to imagine.",
          ] },
          { p: "An area that is important to you and scores low is a candidate. An area that scores low but doesn't matter much right now can wait, without guilt." },
          { p: "If you're not sure what matters to you, it can help to look at values rather than areas. The psychologist Shalom Schwartz described ten broad values, such as security, achievement, benevolence and self-direction, that people recognise across many cultures, though each person ranks them differently ([Schwartz, Online Readings in Psychology and Culture, 2012](https://doi.org/10.9707/2307-0919.1116)). Ask which two or three of them you'd want people to see in how you actually spend your weeks." },
        ],
      },
      {
        h2: "A note on relationships",
        blocks: [
          { p: "Relationships come up on a lot of priority lists, and there's a reason worth knowing. The Harvard Study of Adult Development has followed the same group of men, and later their families, since 1938. Its director, Robert Waldinger, has said the team expected cholesterol or blood pressure at 50 to predict who would be healthy and happy at 80, but the strongest predictor turned out to be how satisfied people were with their relationships ([Harvard Gazette, 2023](https://news.harvard.edu/gazette/story/2023/02/work-out-daily-ok-but-how-socially-fit-are-you/))." },
          { p: "That doesn't mean relationships must be your priority. It means they're easy to postpone, because they rarely send a deadline, and the cost shows up years later." },
        ],
      },
      {
        h2: "Step 3. Choose two priorities for the next three months",
        blocks: [
          { p: "Pick no more than two areas. One is usually the area that's hurting most. The other is often the one you keep putting off because it never feels urgent." },
          { p: "Write each one as a sentence with a reason: “For the next three months I choose health, because I want energy for my kids in the evening.” The reason is what keeps you going when the choice gets hard." },
          { tip: "Two is a real limit. With three or more, you're back to a list where work wins by default." },
        ],
      },
      {
        h2: "Step 4. Turn priorities into weekly steps",
        blocks: [
          { p: "A priority that doesn't show up in your calendar isn't one yet. For each, set one goal for the three months and one small habit for every week. Then each Sunday, [choose what to focus on this week](/guides/how-to-choose-what-to-focus-on) and give it a slot." },
          { p: "Saying no gets easier once the priorities are written down: “I'm keeping my evenings for my health this season” is a reason people accept more easily than “I'm busy”." },
          { p: "Check once a month whether your two areas are moving and whether another area is paying for it. [Elegix](/about) does that check for you every week, across the same 6 areas." },
        ],
      },
    ],
    faq: [
      { q: "Should my priorities stay the same forever?", a: "No. Priorities change with seasons of life: a launch, a new baby, a move. Choose them again every three months and check them once a month." },
      { q: "What if my job leaves no time for my priorities?", a: "Start smaller than you think: one 20-minute action a week. If even that doesn't fit for months, that tells you something about the job, not about you. The [work-life balance guide](/guides/work-life-balance) can help." },
      { q: "How many priorities should I have?", a: "Two at a time for the next three months, with the other areas kept at a basic level. With more than that, it stops being a choice." },
    ],
    related: ["how-to-choose-what-to-focus-on", "choosing-between-career-and-family", "decision-fatigue"],
    changes: [
      { date: "2026-11-25", text: "Rewritten and shortened. The values research and the Harvard study are now part of the method, not separate sections." },
    ],
    cta: CTA,
  },
  {
    slug: "choosing-between-career-and-family",
    areas: ["career", "people"],
    title: "Choosing between career and family: a calmer way to decide",
    metaTitle: "Career or family? How to decide, season by season",
    description: "Feel torn between your career and your family? Why it's rarely one decision, what a 2026 survey of working parents found, and how to decide by season with a floor you protect.",
    label: "Guide · Career and family",
    lede: "“Career or family” sounds like one big decision you make once. In practice it's hundreds of small ones: this late meeting, that school play, this weekend trip. Small choices are easier to make well and easier to change, which is the good news. This guide is about making them on purpose.",
    published: "2026-10-26",
    updated: "2026-11-25",
    minutes: 6,
    media: PHOTO("/images/how-areas.jpg", "Friends making pizza together at a kitchen counter"),
    sections: [
      {
        h2: "Why it feels like either-or",
        blocks: [
          { p: "Work sends clear signals: deadlines, reviews, money, people waiting for you. Family's signals are quieter, until they're very loud. So on any single day, work looks more urgent and family gets what's left. After a year of that it feels like you chose your career, even though you never decided anything." },
          { quote: { text: "There's actually nothing intrinsically wrong with being a finite human with finite control.", by: "Oliver Burkeman", role: "journalist, author of Four Thousand Weeks", source: "Dropbox Blog (2023)", url: "https://blog.dropbox.com/topics/work-culture/oliver-burkeman-on-rejecting-productivity-hacks-to-regain-focus" } },
          { p: "If it feels hard, you're far from alone. In a Pew Research Center survey of 2,242 working parents in the US in March 2026, 54% of those working full time said balancing work and family is difficult. About half said their job makes it harder to be a good parent, and 45% said being a parent makes it harder to get ahead at work. The strain isn't shared equally: 62% of mothers working full time said balancing was difficult, compared with 47% of fathers ([Pew Research Center, 2026](https://www.pewresearch.org/social-trends/2026/06/16/for-working-parents-the-boundary-between-work-and-family-is-often-blurred/))." },
          { p: "So the real question is rarely “career or family”. It's “how much of each, for this stretch of time, and who carries what”." },
        ],
      },
      {
        h2: "Decide by season, not forever",
        blocks: [
          { p: "Think in seasons of three to six months. Some lean towards work: a launch, a new role, a busy quarter. Some lean towards family: a new baby, a parent who needs you, a child starting school. Leaning is fine. Leaning without noticing, for years, is the problem." },
          { steps: [
            { title: "Name the season", text: "Finish the sentence: “For the next three months, I lean towards ___, because ___.”" },
            { title: "Set a floor for the other side", text: "Decide the minimum you protect no matter what. For example: dinner at home four nights a week, or no work on Sundays." },
            { title: "Tell the people involved", text: "Share the season with your partner and your manager. A lot of conflict comes from surprises, not from the choice itself." },
            { title: "Set an end date", text: "Put the end of the season in the calendar. On that day, choose again." },
          ] },
        ],
      },
      {
        h2: "When it's one real decision",
        blocks: [
          { p: "Sometimes it really is one choice: a promotion that means two nights a week away, a move for a job, going part time. Then it helps to write it down rather than turn it over at 2am." },
          { list: [
            "**Make it specific.** “Take the role that needs travel twice a month” is a decision. “Career or family” isn't.",
            "**Check it against what you value.** Not what you should value. If you're unsure, the [priorities guide](/guides/how-to-choose-priorities-in-life) can help.",
            "**Ask which you'd regret more.** Five years from now, which choice would you regret more if it went badly? And which would you regret more if you never tried?",
            "**Prefer what can be undone.** When the options are close, choose the one that's easier to reverse.",
            "**Decide together.** If you share your life with someone, it's their decision too. Ask what they need before you present a plan.",
          ] },
        ],
      },
      {
        h2: "Small things that protect both",
        blocks: [
          { list: [
            "**An end time.** Stop work at a set time on most days and keep the phone away for the first hour at home.",
            "**One fixed ritual.** A weekly dinner, a Saturday walk, bedtime stories. Fixed rituals survive busy seasons better than good intentions.",
            "**A weekly check.** Score [relationships](/guides/relationships) and [finance & career](/guides/finance-and-career) every Sunday. When one drops two weeks in a row, it's time to rebalance.",
            "**Your own health.** Feeling torn for months is draining, and [burnout](/guides/signs-of-burnout) often isn't far behind. Sleep is usually the first thing to protect.",
          ] },
          { p: "[Elegix](/about) shows your career and your relationships side by side with the other areas of your life, so you see the trade-off while you can still choose differently." },
        ],
      },
    ],
    faq: [
      { q: "Is it selfish to put my career first?", a: "No. A season focused on work can be the right choice, especially when your family is part of the decision and it has an end date. What hurts is when it happens by default and never ends." },
      { q: "How do I talk to my partner about it?", a: "Talk about seasons, not forever. Share what you're leaning towards, for how long, and what you'll protect for them no matter what. Then ask what they need from you." },
      { q: "Can you have both a career and a family?", a: "Most people can have a meaningful career and a close family, but rarely at full intensity in both at the same time. Deciding which one leans for the next few months makes both easier to keep." },
    ],
    related: ["work-life-balance", "how-to-choose-priorities-in-life", "signs-of-burnout"],
    changes: [
      { date: "2026-11-25", text: "Rewritten and shortened, with the 2026 Pew survey of working parents cited from the source." },
    ],
    cta: CTA,
  },
  {
    slug: "decision-fatigue",
    areas: ["health", "meaning"],
    title: "Decision fatigue: why choosing less makes you feel better",
    metaTitle: "Decision fatigue: what the research says and what helps",
    description: "What decision fatigue is, why the famous research is weaker than it sounds, what still holds up, and simple ways to make fewer decisions so you choose well where it matters.",
    label: "Guide · Decision fatigue",
    lede: "By evening, choosing what to have for dinner can feel harder than a work meeting did at ten in the morning. That heavy, foggy feeling is often called decision fatigue. The research behind the name is shakier than most articles admit, but the practical answer is the same either way: make fewer small choices, so you have something left for the ones that shape your life.",
    published: "2026-10-26",
    updated: "2026-11-25",
    minutes: 6,
    media: PHOTO("/images/about-hero.jpg", "A man in a grey shirt sitting on a cliff, looking out"),
    sections: [
      {
        h2: "What people mean by decision fatigue",
        blocks: [
          { p: "Decision fatigue is the idea that the quality of your choices drops after a long run of decisions. Late in the day, people tend to take the default, put things off, or decide on impulse." },
          { p: "You'll often read that we make 35,000 decisions a day. That number has no reliable source that we could find. The count doesn't matter much anyway. What matters is how many choices you leave open every day that could be made once." },
        ],
      },
      {
        h2: "What the research actually says",
        blocks: [
          { p: "Most articles about decision fatigue rest on two things: a theory called ego depletion and a study about judges. Both are weaker than they sound." },
          { list: [
            "**The theory.** In the late 1990s, psychologists proposed that self-control draws on a limited resource that gets used up, like a battery. Many small lab studies seemed to support it.",
            "**The judges.** A 2011 study of parole hearings found that favourable rulings fell from about 65% to nearly zero within each session and jumped back after a food break ([Danziger et al., PNAS, 2011](https://cris.tau.ac.il/en/publications/extraneous-factors-in-judicial-decisions/)). Other researchers then pointed out that the order of cases wasn't random. For example, prisoners without a lawyer tended to be heard later in a session, which could explain part of the pattern ([Weinshall-Margel and Shapard, PNAS, 2011](https://cris.huji.ac.il/en/publications/overlooked-factors-in-the-analysis-of-parole-decisions/)).",
            "**The replications.** When 23 labs ran the same pre-registered experiment with 2,141 people, the effect was close to zero ([Hagger et al., Perspectives on Psychological Science, 2016](https://mro.massey.ac.nz/items/4a1951d7-6022-4d0e-bbb6-fc336ecd4792/full)). A second attempt with 36 labs and 3,531 people also found the effect very small at best ([Vohs et al., Psychological Science, 2021](https://discovery.dundee.ac.uk/en/publications/a-multisite-preregistered-paradigmatic-test-of-the-ego-depletion-/)).",
          ] },
          { p: "So the strong version, that every decision drains a fixed tank of willpower, isn't well supported. The everyday experience is still real: when you're tired, stressed or overloaded, choosing feels harder and you slip into defaults. You don't need a lab result to act on that. Making fewer, better-timed decisions is cheap, low-risk and helps with tiredness whatever its cause." },
        ],
      },
      {
        h2: "Signs you're running on empty",
        blocks: [
          { list: [
            "You put off simple choices, like replying to a message or booking a doctor.",
            "You say “whatever, you choose” more often than usual.",
            "You buy on impulse late in the evening.",
            "You stick to the default even when you know it's not what you want: another late night at work, another evening scrolling.",
            "Small choices make you irritable.",
          ] },
          { p: "If this has felt like every day for weeks, it may be part of something bigger. The [signs of burnout](/guides/signs-of-burnout) are worth a look." },
        ],
      },
      {
        h2: "How to choose less",
        blocks: [
          { quote: { text: "Because in a finite situation, focusing on something means not focusing on other things.", by: "Oliver Burkeman", role: "journalist, author of Four Thousand Weeks", source: "Dropbox Blog (2023)", url: "https://blog.dropbox.com/topics/work-culture/oliver-burkeman-on-rejecting-productivity-hacks-to-regain-focus" } },
          { steps: [
            { title: "Decide once, not daily", text: "Turn repeated choices into rules: the same breakfast on weekdays, the gym on Monday and Thursday, no meetings before 10. A rule is a choice you only make once." },
            { title: "Put the important choices where your head is clear", text: "For most people that's earlier in the day. Leave the evening for things that don't need deciding." },
            { title: "Choose one focus for the week", text: "Instead of deciding every day what matters most, decide on Sunday. [Choosing one focus for the week](/guides/how-to-choose-what-to-focus-on) removes a lot of small daily debates." },
            { title: "Cut the options", text: "Two or three good options are enough. Comparing ten rarely makes the choice better, and often makes it slower." },
            { title: "Make the good option the easy one", text: "Shoes by the door, the phone charging outside the bedroom, a calendar block for family time. Defaults decide a lot when you're tired, so set them while you're not." },
          ] },
        ],
      },
      {
        h2: "Choose less, so the big choices are yours",
        blocks: [
          { p: "The point of choosing less isn't to stop caring. It's to keep some energy for the choices that shape your life: which area gets your attention, who you spend your evenings with, when work stops. Those are exactly the ones that drift to the default when you're worn out." },
          { p: "That's what [Elegix](/about) is for: one moment a week to choose which part of your life needs you, so you don't have to have the same argument with yourself every evening." },
        ],
      },
    ],
    faq: [
      { q: "Is decision fatigue real?", a: "The lab research behind it is contested, and large replications found the effect close to zero. But feeling worse at choosing when you're tired and overloaded is a common experience, and cutting small decisions is a low-risk way to feel better." },
      { q: "How many decisions do we make a day?", a: "You'll often see 35,000, but we couldn't find a reliable source for it. How many choices you could make once instead of every day matters more than the total." },
      { q: "What's the fastest way to reduce decision fatigue?", a: "Turn two or three daily choices into fixed rules, such as meals, workout days or meeting-free hours, and make important decisions earlier in the day." },
    ],
    related: ["how-to-choose-what-to-focus-on", "signs-of-burnout", "weekly-review"],
    changes: [
      { date: "2026-11-25", text: "Rewritten and shortened. The research section now says plainly which findings held up and which didn't." },
    ],
    cta: CTA,
  },
  {
    slug: "ai-time-savings-work-life-balance",
    areas: ["career", "hobby"],
    title: "AI saved you hours this week. Where did they go?",
    metaTitle: "AI saves you time at work. How to keep some of it for your life",
    description: "What studies actually show about time saved by AI at work, why the saved time tends to go straight back into work, and a simple weekly way to decide where it goes instead.",
    label: "Guide · AI and balance",
    lede: "AI drafts the email, summarises the meeting and writes the first version of the report. You'd expect to have hours back. Most people don't feel that they do. Part of the reason is that the gains are smaller than the headlines, and part is that nobody decides where the saved time should go, so work takes it.",
    published: "2026-10-26",
    updated: "2026-11-25",
    minutes: 6,
    media: PHOTO("/images/ready/career.jpg", "A laptop on a desk next to a small model motorbike"),
    sections: [
      {
        h2: "How much time AI really saves",
        blocks: [
          { p: "It depends a lot on the task, and the honest answer is: less than the marketing suggests, more on narrow tasks than on whole jobs." },
          { list: [
            "**On a narrow task, a lot.** In a study of 5,179 customer support agents, an AI assistant raised the number of issues resolved per hour by about 14% on average, and by about 34% for new and less experienced agents. The most experienced agents barely changed ([Brynjolfsson, Li and Raymond, NBER, 2023](https://nber.org/papers/w31161)).",
            "**Across a whole job, a little.** A study of about 25,000 workers in 11 occupations in Denmark found that AI chatbots saved users around 3% of their working time on average, with no measurable change in earnings or hours worked. For some workers, AI also created new tasks, such as checking what it produced ([Humlum and Vestergaard, 2025](https://bfi.uchicago.edu/wp-content/uploads/2025/04/BFI_WP_2025-56-3.pdf)).",
          ] },
          { p: "Three percent of a 40-hour week is a bit over an hour. Not life-changing, but not nothing either, and for some roles it's much more. The question this guide is about is what happens to that hour." },
        ],
      },
      {
        h2: "Why saved time goes back to work",
        blocks: [
          { quote: { text: "We do what I call pseudo productivity, which uses activity as our main proxy for useful effort.", by: "Cal Newport", role: "computer science professor at Georgetown, author of Slow Productivity", source: "RNZ (2024)", url: "https://www.rnz.co.nz/news/national/518097/our-definition-of-productivity-is-broken-academic-cal-newport-says" } },
          { list: [
            "**Work has a queue, your life doesn't.** There's always a next task waiting at work. Nothing in your calendar is waiting to claim a free hour for sleep, friends or a hobby.",
            "**The minutes are scattered.** Ten minutes here, twenty there. Small gaps get filled with email, not with a walk.",
            "**Expectations reset.** When a report takes one hour instead of three, people start expecting more reports.",
            "**Nobody decided.** Time you don't give a job gets one by default, and the default is work.",
          ] },
          { p: "Surveys suggest many people feel this. In a 2024 survey commissioned by the freelancing platform Upwork, 77% of employees who used AI said it had added to their workload ([Upwork, 2024](https://www.upwork.com/research/ai-enhanced-work-models)). It's a single company's survey, so treat the number with care, but the pattern it describes is familiar: each task gets faster, and the week doesn't get lighter." },
        ],
      },
      {
        h2: "How to keep some of it",
        blocks: [
          { steps: [
            { title: "Notice what you saved (5 minutes)", text: "At the end of the week, list the tasks AI helped with and estimate the time it saved. Round down." },
            { title: "Give that time one area of life (2 minutes)", text: "Rate your 6 areas of life from 1 to 10, or use the [Wheel of Life](/guides/wheel-of-life), and pick the lowest. That area gets the time, not your inbox." },
            { title: "Turn minutes into a block (2 minutes)", text: "Scattered minutes disappear. One fixed block doesn't: Thursday 18:00 to 19:30 for a run, or an early finish on Friday for a friend." },
            { title: "Keep your old end time", text: "Don't use the extra speed to take on more by default. If your role really needs more output, agree it with your manager on purpose, not by drift." },
          ] },
          { p: "The same thing happens with any time you get back, from a shorter commute to a [four-day week](/guides/four-day-work-week-extra-day). Time nobody assigns gets assigned by work." },
        ],
      },
      {
        h2: "If you manage a team",
        blocks: [
          { p: "Faster tools are a chance to take something off people's plates, not only to add more. If a team saves a few hours a week, say out loud what happens to them: fewer meetings, earlier finishes, time to learn. Otherwise the default wins, and the default is more work at the same pace. Rising workload is one of the strongest links to [burnout](/guides/signs-of-burnout)." },
          { p: "[Elegix](/about) shows your 6 areas of life side by side, so when work speeds up you can see which part of your life is getting the time back, and which one isn't." },
        ],
      },
    ],
    faq: [
      { q: "How much time does AI save at work?", a: "It depends on the task. A study of customer support agents found 14% more issues resolved per hour, while a large Danish study across 11 occupations found about 3% of working time saved on average." },
      { q: "Does AI reduce workload?", a: "It makes some tasks faster. Whether your workload drops depends on what happens to the saved time. In a 2024 Upwork survey, most employees who used AI said their workload had gone up." },
      { q: "How do I stop saved time turning into more work?", a: "Decide in advance where it goes. Pick one area of life each week, turn the saved minutes into one fixed block in your calendar, and keep your usual end time." },
    ],
    related: ["four-day-work-week-extra-day", "signs-of-burnout", "work-life-balance"],
    changes: [
      { date: "2026-11-25", text: "Rewritten and shortened. Time savings are now cited from two research studies instead of news coverage, with a more modest estimate." },
    ],
    cta: CTA,
  },
  {
    slug: "plan-next-year-by-area-of-life",
    areas: [],
    title: "How to plan 2027 by area of life, not just by work goals",
    metaTitle: "How to plan 2027 by area of life: a yearly plan in an hour",
    description: "Plan 2027 across 6 areas of life instead of a list of resolutions: look back at 2026, choose two focus areas, set one goal and one small habit per area, and check in weekly.",
    label: "Guide · Yearly planning",
    lede: "Many yearly plans are a work plan with a gym resolution attached. By February the resolution is gone and work has the whole year again. Planning by area of life gives every part of your life a line in the plan, and choosing only two to push keeps it small enough to survive the first busy month.",
    published: "2026-10-26",
    updated: "2026-11-25",
    minutes: 6,
    media: PHOTO("/images/ready/growth.jpg", "A handwritten notebook page with a pen"),
    sections: [
      {
        h2: "Why a new year helps, and why it isn't enough",
        blocks: [
          { p: "There is something to the new-year feeling. Researchers found that people were more likely to start goal-related behaviour, such as going to the gym, after “fresh start” dates: a new year, but also a new month, a new week or a birthday ([Dai, Milkman and Riis, Management Science, 2014](https://doi.org/10.1287/mnsc.2014.1901)). A clean date makes starting easier." },
          { p: "Starting isn't the hard part, though. Resolutions are big, vague and all begin on the same day: “get fit”, “read more”, “be more present”. They compete with work for the same hours, and work has deadlines. A plan by area of life is different in three ways: it covers your whole life, it makes you choose two areas instead of fixing everything, and it runs on habits small enough for a bad week." },
        ],
      },
      {
        h2: "The plan in 5 steps, about an hour",
        blocks: [
          { steps: [
            { title: "Look back at 2026 (15 minutes)", text: "For each of the 6 areas, [health](/guides/health), [relationships](/guides/relationships), [spirituality](/guides/spirituality), [leisure](/guides/leisure), [personal growth](/guides/personal-growth) and [finance & career](/guides/finance-and-career), write one high point, one low point and a score from 1 to 10 for the year. The [Wheel of Life](/guides/wheel-of-life) makes it visual." },
            { title: "Choose 2 focus areas (5 minutes)", text: "The two where change would matter most. Often that's your lowest score plus the one you care about most. The other four get a maintenance goal: keep them from slipping." },
            { title: "One goal per area (15 minutes)", text: "Concrete, with a finish line. Ambitious for the two focus areas, modest for the rest. Add one line on why. The [goals guide](/guides/goals-for-every-area-of-life) has examples." },
            { title: "One small habit per goal (15 minutes)", text: "Something you can do even in your worst week: ten minutes of reading, one call on Sunday, a fixed time to close the laptop. Give it a day and a time." },
            { title: "Put the check-ins in the calendar (10 minutes)", text: "A 10-minute [weekly review](/guides/weekly-review) every Sunday and a longer one at the end of each quarter. A plan without check-ins is a wish list." },
          ] },
          { tip: "Write the year in one sentence: “In 2027 I choose ___ and ___.” When something new comes along that serves neither of those two areas, it's easier to say no." },
        ],
      },
      {
        h2: "An example plan",
        blocks: [
          { p: "Here is a made-up example, to show the shape. Say someone scored their 2026 at Health 4, Relationships 5, Spirituality 6, Leisure 3, Personal growth 6 and Finance & career 9. Their 2027 might look like this:" },
          { list: [
            "**Focus: Health.** Goal: 7 hours of sleep on weeknights. Habit: laptop closed by 22:00.",
            "**Focus: Leisure.** Goal: join a weekly five-a-side league. Habit: Tuesday evening is blocked.",
            "**Relationships (maintain).** Goal: dinner with close friends once a month. Habit: a standing first-Friday booking.",
            "**Spirituality (maintain).** Goal: a short weekly journal. Habit: 10 minutes on Sunday.",
            "**Personal growth (maintain).** Goal: 12 books. Habit: 20 pages before bed.",
            "**Finance & career (maintain).** Goal: keep performance, no extra hours. Habit: stop work at 18:30.",
          ] },
          { p: "Notice that career, the highest score, gets a maintenance goal. Choosing not to push an area that's already strong is how the others get room." },
        ],
      },
      {
        h2: "When it slips, and it will",
        blocks: [
          { p: "Most plans don't fail in January. They fade in February or March, when the first heavy month arrives. Three things help:" },
          { list: [
            "**Shrink the habit instead of dropping it.** Two pages of reading still counts. Zero is what breaks the chain.",
            "**Re-score weekly,** so a drop is visible after two weeks rather than in December.",
            "**Use the next fresh start.** Missed March? The first of April works too. You don't have to wait for 2028.",
          ] },
          { p: "[Elegix](/about) is built for exactly this: your goals and habits live inside the same 6 areas, a short weekly check-in shows which one is slipping, and a monthly review keeps the year on track." },
        ],
      },
    ],
    faq: [
      { q: "When should I plan next year?", a: "Late November or December works well: the year is nearly over, so the look back is honest, and there's time to set up habits before January." },
      { q: "How many goals should I set for the year?", a: "One per area of life, with only two of them ambitious. Six small, clear goals are easier to keep than a long list of resolutions." },
      { q: "What if I fall behind in March?", a: "Make the habit smaller rather than dropping the goal, and restart on the next fresh date, such as the first of the month. A plan by area of life is meant to be adjusted, not followed perfectly." },
    ],
    related: ["goals-for-every-area-of-life", "wheel-of-life", "weekly-review"],
    changes: [
      { date: "2026-11-25", text: "Rewritten and shortened. The fresh start research is cited from the original paper, and the example plan is now marked as made up." },
    ],
    cta: CTA,
  },
  {
    slug: "four-day-work-week-extra-day",
    areas: ["hobby", "career"],
    title: "Four days for work. What is your fifth day for?",
    metaTitle: "4-day work week: the research and how to use the extra day",
    description: "What the two largest four-day week studies found, where they fall short, why the extra day fills with errands, and how to decide what yours is for.",
    label: "Guide · Four-day week",
    lede: "Getting a four-day week is the easy part to talk about. The harder part starts the first free Wednesday or Friday: a weekday with nothing in it fills up quickly, first with errands, then with email, and sometimes with a fifth workday from the sofa. This guide covers what the research actually found and how to keep the day for what you want it for.",
    published: "2026-10-27",
    updated: "2026-11-25",
    minutes: 6,
    media: PHOTO("/images/how-score.jpg", "A person walking along a waterfront path at sunset"),
    sections: [
      {
        h2: "What the research found, and what it didn't",
        blocks: [
          { p: "The study most people quote is the UK pilot of 2022. 61 companies and about 2,900 employees cut their hours by a fifth for six months, with no cut in pay. At the end, 71% of employees said their burnout was lower and 39% said they were less stressed. 56 of the 61 companies kept the four-day week, and 18 made it permanent ([Autonomy, 2023](https://autonomy.work/portfolio/uk4dwpilotresults/)). Sick days fell by 65% ([University of Cambridge, 2023](https://www.sociology.cam.ac.uk/news/new-results-worlds-largest-trial-four-day-working-week))." },
          { p: "In 2025 the same research team published a larger analysis: 2,896 employees at 141 companies in six countries, compared with 12 companies that were interested but didn't switch. Burnout went down, and job satisfaction, mental health and physical health went up. The people whose hours fell the most saw the biggest change ([Fan et al., Nature Human Behaviour, 2025](https://doi.org/10.1038/s41562-025-02259-6))." },
          { p: "It's worth reading those numbers with their limits. The companies volunteered, so they were the ones most likely to make it work. The results are what people reported about themselves. Most of the jobs were office jobs in English-speaking countries. The authors say so themselves and call for randomised trials. So the evidence is a strong signal, not a promise that it will work for every team." },
        ],
      },
      {
        h2: "Where the day goes if you don't decide",
        blocks: [
          { p: "In the UK pilot, 54% of employees said it became easier to keep up with household jobs, and 62% said it was easier to combine work with a social life ([Autonomy, 2023](https://autonomy.work/portfolio/uk4dwpilotresults/)). That makes sense. The first thing a free weekday does is take the dentist, the bank and the shopping off your Saturday." },
          { p: "Nothing is wrong with that. The problem is when errands, a quick look at email and an hour of scrolling take the whole day, every week, and the time you got back ends up doing the same job your evenings used to do." },
          { p: "Our team has worked four days a week from the start, with Wednesday off. Edward wrote about why Wednesday and what turned out harder than expected in [Why we work four days a week, with Wednesday off](/blog/four-day-week-wednesday-off). The short version: a day off has to be protected from work on purpose, or it doesn't stay a day off." },
        ],
      },
      {
        h2: "Decide what the day is for",
        blocks: [
          { p: "You don't need a detailed plan. You need one answer, decided before the day starts, to the question “what is this day for?”. A simple way to get it:" },
          { steps: [
            { title: "Look at all six areas of your life", text: "Rate [health](/guides/health), [relationships](/guides/relationships), [spirituality](/guides/spirituality), [leisure](/guides/leisure), [personal growth](/guides/personal-growth) and [finance & career](/guides/finance-and-career) from 1 to 10. It takes a few minutes, and the [Wheel of Life](/guides/wheel-of-life) shows how." },
            { title: "Give the day one area", text: "The lowest one, or the one you miss most. A long run and cooking, an afternoon with a parent, a course, the project you keep putting off." },
            { title: "Put errands in the morning and stop", text: "Admin is a fair use of a free weekday. Give it a block of a couple of hours, so it doesn't spread over the whole day." },
            { title: "Close work for the day", text: "No email and no “just one call”. A day spent half-working gives you neither the rest nor the work." },
            { title: "Choose again each month", text: "Re-score your areas at the end of the month. Over a year, the same day can go to different parts of your life in turn." },
          ] },
        ],
      },
      {
        h2: "Compressed or reduced hours: it changes what's left",
        blocks: [
          { p: "Not every four-day week is the same. In the UK pilot hours went down, with the same pay. A compressed week keeps the same hours and fits them into four longer days. A nine-day fortnight gives one extra day off every two weeks." },
          { p: "This matters for the fifth day. After four ten-hour days, the free day often turns into recovery, and there's not much left for anything else. With fewer total hours, there's usually energy left for something you chose. If you want to see the difference in numbers, the [free hours calculator](/tools#hours-calculator) does the sum for both versions." },
        ],
      },
      {
        h2: "If you want to ask for one",
        blocks: [
          { p: "Ask for a trial, not a permanent change. A manager finds it much easier to say yes to three months with a review date than to “forever”." },
          { list: [
            "Check your contract and your country's rules first. In some places you have a legal right to request flexible working.",
            "Be specific about the model: fewer hours, compressed hours or a nine-day fortnight, and what happens to pay.",
            "Show how your work stays covered, and which day suits the team.",
            "Suggest two or three measures your manager already tracks, and a date to look at them together.",
          ] },
          { p: "If the answer is no, ask what would need to be true for a yes in six months. It turns a refusal into something you can work towards." },
        ],
      },
      {
        h2: "No four-day week? You can still take part of one",
        blocks: [
          { p: "Most people don't have a four-day week, and won't get one soon. You can still borrow the idea: two evenings a week that work doesn't touch, and one weekend morning, add up to roughly a working day. Give those hours one area of life, the same way as above." },
          { p: "[Elegix](/about) is built around this choice: you see your 6 areas side by side, the weekly check-in shows which one is slipping, and you decide where your free time goes next." },
        ],
      },
    ],
    faq: [
      { q: "Does a four-day week reduce burnout?", a: "In the UK pilot of 61 companies, 71% of employees reported lower burnout after six months, and a 2025 study of 141 companies in Nature Human Behaviour found the same direction. Both relied on companies that volunteered and on self-reported results, so the effect may be smaller in a typical workplace." },
      { q: "What should I do with my extra day off?", a: "Keep errands to one block in the morning, then give the rest of the day to one area of life you want more of. Decide it before the day starts, and choose again each month." },
      { q: "Is a four-day week the same as compressed hours?", a: "No. A compressed week fits the same hours into four longer days. A reduced-hours week, like the UK pilot, cuts the total hours, usually with no cut in pay." },
    ],
    related: ["signs-of-burnout", "work-life-balance", "wheel-of-life"],
    changes: [
      { date: "2026-11-25", text: "Rewritten and shortened. Research now cited from the original studies, with their limits. The free hours calculator moved to the Tools page." },
    ],
    cta: CTA,
  },
  {
    slug: "not-to-do-list",
    areas: [],
    title: "How to make a not-to-do list, and why it works better than another resolution",
    metaTitle: "Not-to-do list: how to make one, with examples by area of life",
    description: "What a not-to-do list is, why people add new goals instead of removing old habits, how to write one in 30 minutes across 6 areas of life, and real examples from our founder.",
    label: "Guide · Not-to-do list",
    lede: "Most plans for a better year are lists of things to add: a new habit, a new course, a new goal. But the hours have to come from somewhere, and usually they don't. A not-to-do list starts from the other end: what will you stop doing, so the things you care about finally get room?",
    published: "2026-12-30",
    updated: "2026-12-30",
    minutes: 6,
    media: PHOTO("/images/ready/meaning.jpg", "Two candles in glass holders on a wooden table"),
    sections: [
      {
        h2: "What a not-to-do list is",
        blocks: [
          { p: "A not-to-do list, or stop-doing list, is a short list of things you decide not to do anymore, written as clearly as a to-do list. The idea was made popular by the business writer Jim Collins. A teacher at Stanford once told him that he led “a busy life” instead of a disciplined one, and gave him a task: imagine you inherit $20 million but have only 10 years to live. What would you stop doing? Collins later called the stop-doing list his best New Year's resolution ([Jim Collins, USA Today, 2003](https://jimcollins.com/article_topics/articles/best-new-years.html))." },
          { p: "The point isn't to give things up for the sake of it. Every yes to something takes time, energy and attention from something else. A not-to-do list makes that trade on purpose, once, instead of losing it by default every week." },
        ],
      },
      {
        h2: "Why removing things doesn't come naturally",
        blocks: [
          { p: "When people try to improve something, they tend to add. In a series of experiments published in Nature, people asked to improve a design, an essay or a travel plan mostly added new elements and rarely thought of taking anything away, even when removing was the simpler and better fix. They were even less likely to think of it when they were busy with another task at the same time ([Adams et al., Nature, 2021](https://www.nature.com/articles/s41586-021-03380-y))." },
          { p: "Life works the same way. When a part of it is slipping, the first idea is a new app, a new routine or one more goal. Asking “what could I remove?” is the step most people skip, and it's often the one that frees the time." },
        ],
      },
      {
        h2: "How to make one in 30 minutes",
        blocks: [
          { steps: [
            { title: "Look at where last week went (10 minutes)", text: "Go through your calendar, screen time and messages. Write down what took more than an hour and what you didn't choose: endless scrolling, meetings without a reason, evenings that turned into work." },
            { title: "Go through all 6 areas (10 minutes)", text: "For [health](/guides/health), [relationships](/guides/relationships), [spirituality](/guides/spirituality), [leisure](/guides/leisure), [personal growth](/guides/personal-growth) and [finance & career](/guides/finance-and-career), ask: what am I doing here that pulls this area down, or takes time from another one?" },
            { title: "Choose 3 items, not 15 (5 minutes)", text: "Pick the ones that would free the most time or energy. A long list of things to stop is just another set of resolutions." },
            { title: "Write each one as a rule (5 minutes)", text: "“Use my phone less” is a wish. “No phone in the bedroom” is a rule. Make it concrete enough that you know whether you kept it today." },
            { title: "Check it every week", text: "Read the list during your [weekly review](/guides/weekly-review). Mark what held and what slipped back, and change the rule if it was too strict." },
          ] },
          { tip: "Start each rule with “I don't”, not “I try not to”. A clear rule takes the decision off your plate, which is exactly what helps with [decision fatigue](/guides/decision-fatigue)." },
        ],
      },
      {
        h2: "Examples for each area of life",
        blocks: [
          { list: [
            "**Health:** I don't move sleep for “one more hour of work”.",
            "**Relationships:** I don't look at my phone during dinner with people.",
            "**Spirituality:** I don't start the morning with news and messages.",
            "**Leisure:** I don't fill a free evening with work “just to catch up”.",
            "**Personal growth:** I don't start a new course before finishing the current one.",
            "**Finance & career:** I don't say yes to a meeting without an agenda.",
          ] },
          { p: "These are examples, not a template. The best item on your list is the one that costs you the most right now, and it's different for everyone." },
        ],
      },
      {
        h2: "What our founder stopped doing",
        blocks: [
          { p: "Edward, the founder of Elegix, keeps a list like this himself. A few things from it:" },
          { list: [
            "**Hours of gaming.** He stopped spending evenings on games, and stepped away from the circle built around them.",
            "**Trading sleep for deadlines.** Once he didn't sleep for 5 days because of a deadline, and the project didn't get done any faster. Now sleep doesn't move for work.",
            "**Weeks without exercise.** He keeps physical activity at least 3 times a week, however busy the week gets.",
            "**Putting off checkups “until after the launch”.** He checks his teeth and does blood tests regularly, whatever is happening at work.",
            "**Screens late in the evening.** After 9 or 10 pm he puts the phone and the laptop away, and in the morning he doesn’t pick up the phone until he has eaten and washed.",
          ] },
          { p: "He wrote more about the people part in [How I choose the people around me](/blog/how-i-choose-my-circle), and about evenings without screens in [My phone goes to bed before I do](/blog/evenings-without-a-phone)." },
        ],
      },
      {
        h2: "When old habits come back",
        blocks: [
          { p: "They will, usually in a busy week. That doesn't mean the list failed. A few things help:" },
          { list: [
            "**Make it harder to start.** Delete the app instead of promising not to open it. Put the console in a cupboard.",
            "**Put something in the empty slot.** If gaming took your evenings, decide what the evening is for now. An empty slot fills with the old habit.",
            "**Count weeks, not perfect days.** One slip in a week is still a week mostly kept.",
          ] },
          { p: "[Elegix](/about) helps with the last part: your goals and habits sit inside the same 6 areas of life, and a short weekly check-in shows which area is slipping, so you can see what to stop before it costs you a month." },
        ],
      },
    ],
    faq: [
      { q: "What is a not-to-do list?", a: "A short list of things you decide to stop doing, written as clear rules. It frees time and energy for what matters, instead of adding more goals to an already full week." },
      { q: "How many items should a not-to-do list have?", a: "Three is a good start. A long list is hard to keep, and it's better to keep three rules for a year than fifteen for a week." },
      { q: "How is it different from a to-do list?", a: "A to-do list adds tasks. A not-to-do list removes the habits and commitments that take time from them. Most people need both, and the second one is the one they forget." },
    ],
    related: ["weekly-review", "how-to-choose-priorities-in-life", "decision-fatigue"],
    cta: CTA,
  },
];


const area = (key: AreaKey, g: Omit<AreaGuide, "area" | "areas" | "slug" | "media" | "published" | "updated" | "cta">): AreaGuide => ({
  area: key,
  areas: [key],
  slug: AREA_SLUGS[key],
  media: { ...AREAS_SECTION.media[key], ratio: "16 / 9" },
  published: "2026-10-22",
  updated: "2026-10-22",
  cta: CTA,
  ...g,
});

const NEXT_STEP = (name: string): Block => ({
  tip: `Not sure where ${name} stands? Rate all 6 areas in the free [Life Balance Check](/#check), or read [how to fill in the Wheel of Life](/guides/wheel-of-life).`,
});

const BASE_AREA_GUIDES: AreaGuide[] = [
  area("health", {
    title: "Health and work-life balance: how to stop trading your body for your career",
    metaTitle: "Health and work-life balance: sleep and energy",
    description: "Why health is the first life area to slip when work gets busy, signs to watch for, and 5 small habits that protect your sleep, movement and energy.",
    label: "Life area · Health",
    lede: `${AREAS.health.description} It's the foundation every other area stands on, and the first one to go when work gets loud.`,
    minutes: 4,
    sections: [
      { h2: "Why health slips first", blocks: [
        { p: "Health pays later. Skipping a workout or staying up late costs nothing today, so it's the easiest trade to make when a deadline is close. A few months of easy trades add up to low energy, poor sleep and a body that complains at every holiday." },
        { quote: { text: "Many people walk through their lives in an underslept state, not realizing it.", by: "Matthew Walker", role: "sleep scientist at UC Berkeley, author of Why We Sleep", source: "NPR Fresh Air (2017)", url: "https://www.mprnews.org/story/2017/10/16/npr-books-why-we-sleep" } },
        { p: "Health also lifts everything else. When you sleep well and move regularly, you're more patient with people, better at your job and more likely to have energy left for fun." },
      ] },
      { h2: "Signs your health score is low", blocks: [
        { list: ["You wake up tired after a full night's sleep.", "Exercise has quietly disappeared from your week.", "You eat at your desk, late, or whatever is fastest.", "Coffee is doing the work your sleep used to do.", "You get ill as soon as you slow down."] },
      ] },
      { h2: "5 small habits that protect your health", blocks: [
        { steps: [
          { title: "A fixed shutdown time", text: "Pick a time when work ends and screens dim. Sleep improves more from a consistent bedtime than from any supplement." },
          { title: "Movement you don't have to schedule", text: "Walk to calls, take the stairs, do a 20-minute walk after lunch. Small and daily beats big and rare." },
          { title: "Two workouts in the calendar", text: "Book them like meetings, on the same days every week." },
          { title: "One real meal away from the screen", text: "At least once a day, eat sitting down without your laptop." },
          { title: "A weekly score", text: "Rate your health from 1 to 10 every week in a [weekly review](/guides/weekly-review). A falling number is an early warning." },
        ] },
        NEXT_STEP("your health"),
      ] },
    ],
    faq: [
      { q: "How do I balance health and a demanding job?", a: "Protect sleep first, then add movement that fits into the day you already have, such as walking calls. Track your health score weekly so you notice a slide before it becomes a problem." },
    ],
  }),
  area("people", {
    title: "Balancing work and relationships: keeping the people who matter close",
    metaTitle: "How to balance work and relationships: 5 habits",
    description: "How to balance work with family, friends and a partner: signs the people who matter get your leftovers, and 5 habits that keep you close.",
    label: "Life area · Relationships",
    lede: `${AREAS.people.description} When work gets busy, the people who matter often get whatever energy is left.`,
    minutes: 4,
    sections: [
      { h2: "Why relationships fade quietly", blocks: [
        { p: "Relationships rarely end in one moment. You miss one dinner, then a birthday call, then a friend stops asking. The people closest to you are also the most forgiving, which makes them the easiest to postpone." },
      ] },
      { h2: "Signs your relationships score is low", blocks: [
        { list: ["Friends stopped inviting you because you always say no.", "You're physically home but mentally still at work.", "You can't remember the last long conversation with your partner or parents.", "You feel lonely even though you talk to people all day."] },
      ] },
      { h2: "5 habits that keep you close", blocks: [
        { steps: [
          { title: "One call a week", text: "Pick a regular slot, like Sunday afternoon, to call someone you miss." },
          { title: "Phone-free dinners", text: "Put the phone in another room for one meal a day with the people you live with." },
          { title: "A standing plan", text: "A monthly dinner or walk with close friends, on a fixed day, so nobody has to organise it." },
          { title: "Say what you're busy with", text: "Tell the people close to you about your heavy weeks in advance. It turns absence into a shared plan." },
          { title: "Score it weekly", text: "Rate your relationships from 1 to 10 in your [weekly review](/guides/weekly-review). If it drops two weeks in a row, it gets next week's step." },
        ] },
        NEXT_STEP("your relationships"),
      ] },
    ],
    faq: [
      { q: "How do I balance work and a relationship?", a: "Make time for each other predictable rather than leftover: a fixed evening together, phone-free meals, and telling your partner about heavy weeks before they happen." },
    ],
  }),
  area("meaning", {
    title: "Spirituality and inner calm: making room for meaning in a busy life",
    metaTitle: "Spirituality as a life area: values and inner calm",
    description: "Spirituality as an area of life is about values, reflection and inner calm, religious or not. Signs it's neglected and practices for a busy week.",
    label: "Life area · Spirituality",
    lede: `${AREAS.meaning.description} It doesn't have to be religious. It's the part of life that answers “why am I doing all this?”`,
    minutes: 4,
    sections: [
      { h2: "What spirituality means here", blocks: [
        { p: "For some people it's faith. For others it's meditation, time in nature, or simply knowing their values and living by them. What they share is a pause: time to step back from doing and ask whether it still points where you want to go." },
        { p: "Busy days leave no time for that question, and without it, even success can feel hollow." },
      ] },
      { h2: "Signs your spirituality score is low", blocks: [
        { list: ["You're busy all the time but can't say what it's for.", "Your mind races when you try to be still.", "You make decisions that don't feel like you.", "Success feels flat."] },
      ] },
      { h2: "Practices that fit a busy week", blocks: [
        { steps: [
          { title: "Five quiet minutes a day", text: "Meditation, prayer, or just sitting with a coffee and no phone. Same time each day." },
          { title: "Write your values down", text: "Five words that describe how you want to live. Re-read them when you make a big decision." },
          { title: "A weekly reflection", text: "Ten minutes on Friday or Sunday: what mattered this week, what didn't. A [weekly review](/guides/weekly-review) is a good home for it." },
          { title: "Time outside", text: "A walk without headphones once a week. Nature does a lot of the work." },
        ] },
        NEXT_STEP("your inner calm"),
      ] },
    ],
  }),
  area("hobby", {
    title: "Leisure and hobbies: why fun is not a waste of time",
    metaTitle: "Leisure and hobbies: why rest and fun matter",
    description: "Why leisure, hobbies and play are a real area of life for ambitious people, signs you stopped having fun, and how to bring rest back into your week.",
    label: "Life area · Leisure",
    lede: `${AREAS.hobby.description} When did you last do something just for fun? If you have to think about it, this area needs you.`,
    minutes: 4,
    sections: [
      { h2: "Why leisure matters", blocks: [
        { p: "Ambitious people often treat fun as a reward for when everything is done. Everything is never done. Leisure is how you recover: it's what makes the next week of hard work possible, and often where your best ideas show up." },
        { p: "Rest is also different from numbing. Scrolling and another episode pass the time but rarely refill you. Hobbies, play and creative things usually do." },
      ] },
      { h2: "Signs your leisure score is low", blocks: [
        { list: ["Your hobbies turned into “someday”.", "Free evenings feel empty, so you fill them with work or a screen.", "You feel guilty when you're not being productive.", "Holidays are spent answering email."] },
      ] },
      { h2: "How to bring fun back", blocks: [
        { steps: [
          { title: "Pick one old hobby", text: "Something you loved before work took over. Book one hour for it this week." },
          { title: "Make it social", text: "A weekly game, class or match with friends is harder to cancel than a solo plan." },
          { title: "Guard one evening", text: "One evening a week with no work and no plan to be productive." },
          { title: "Track it", text: "Give leisure a score every week. It's the area most people forget to measure, and the one that drops first after health." },
        ] },
        NEXT_STEP("your leisure time"),
      ] },
    ],
  }),
  area("growth", {
    title: "Personal growth: keep learning when work takes all your time",
    metaTitle: "Personal growth: keep learning when you're busy",
    description: "Personal growth as a life area: learning, skills, reading and new challenges. Signs you stopped growing, and weekly habits that fit a busy job.",
    label: "Life area · Personal growth",
    lede: `${AREAS.growth.description} Learning often stops when a busy season starts, and the season never ends.`,
    minutes: 4,
    sections: [
      { h2: "Growth is more than your job", blocks: [
        { p: "Work teaches you a lot, but only what your role needs. Personal growth is learning you choose: a language, a skill, books outside your field, a challenge that scares you a little. It keeps life interesting and opens doors your job won't." },
      ] },
      { h2: "Signs your growth score is low", blocks: [
        { list: ["You haven't finished a book in months.", "You keep saving courses you never start.", "Every week feels the same as the last.", "You're good at your job but bored."] },
      ] },
      { h2: "Small habits that keep you growing", blocks: [
        { steps: [
          { title: "20 pages a day", text: "Before bed, instead of the phone. That's around a book a month." },
          { title: "One skill per quarter", text: "Choose one thing to learn for three months and drop the rest of the list." },
          { title: "Learn in public", text: "Share what you learn with a friend or online. Teaching makes it stick." },
          { title: "Tie it to a goal", text: "Link the habit to a concrete goal, as in [how to set goals for every area of life](/guides/goals-for-every-area-of-life)." },
        ] },
        NEXT_STEP("your personal growth"),
      ] },
    ],
  }),
  area("career", {
    title: "Finance and career: ambition without losing the rest of your life",
    metaTitle: "Finance and career: grow without losing balance",
    description: "Career is often your strongest life area and the one that drains the rest. How to check work takes you where you want, and keep ambition in balance.",
    label: "Life area · Finance & career",
    lede: `${AREAS.career.description} For ambitious people it's often the highest score on the wheel, and the one quietly taking time from all the others.`,
    minutes: 4,
    sections: [
      { h2: "A high score can still be a problem", blocks: [
        { p: "Work gets every hour. The question is whether it's taking you where you want to go. A 9 in career next to a 3 in health and a 3 in relationships isn't success; it's a loan the rest of your life is paying off. Read more on [improving work-life balance when you love your work](/guides/work-life-balance)." },
        { p: "Finance belongs here too. Money stress follows you home, and a little financial safety buys freedom in every other area." },
      ] },
      { h2: "Questions to score this area honestly", blocks: [
        { list: ["Is my work moving me toward something I want in five years?", "Do I feel in control of my money, or does it control me?", "Do I have savings for three months without income?", "Would I choose this job again today?"] },
      ] },
      { h2: "Habits that keep career and money in balance", blocks: [
        { steps: [
          { title: "One career goal a year", text: "A promotion, a skill, a side project. Write why it matters to you, not just to your employer." },
          { title: "Pay yourself first", text: "Move a fixed amount to savings on payday, before you spend." },
          { title: "A hard stop", text: "End work at a set time on most days, so career doesn't absorb every other area." },
          { title: "Watch the other five", text: "If career rises while health or relationships fall for a month, that's your cue to rebalance. A [weekly review](/guides/weekly-review) shows it early, and the [signs of burnout](/guides/signs-of-burnout) are worth knowing." },
        ] },
        NEXT_STEP("your career and finances"),
      ] },
    ],
  }),
];

/** Words in a page's body, for the "min read" label. */
const wordCount = (g: Pick<Guide, "lede" | "sections" | "faq">) => {
  const text = [g.lede, ...g.sections.flatMap((s) => [s.h2, ...s.blocks.map((b) => JSON.stringify(b))]), ...(g.faq ?? []).flatMap((f) => [f.q, f.a])].join(" ");
  return text.split(/\s+/).filter(Boolean).length;
};

/** Merges a page's extra sections and questions in, before the closing section about Elegix. */
function withExtras<T extends Guide | AreaGuide>(g: T, extras: Record<string, GuideExtra> = EXTRAS): T {
  const extra = extras[g.slug];
  if (!extra) return g;
  const last = g.sections.length - 1;
  const closes = last >= 0 && /elegix/i.test(JSON.stringify(g.sections[last]));
  const at = closes ? last : g.sections.length;
  const placed = extra.sections.filter((x) => x.before);
  const rest = extra.sections.filter((x) => !x.before).map(({ h2, blocks }) => ({ h2, blocks }));
  const sections = [...g.sections.slice(0, at), ...rest, ...g.sections.slice(at)];
  for (const { before, h2, blocks } of placed) {
    const i = sections.findIndex((s) => s.h2 === before);
    sections.splice(i < 0 ? at : i, 0, { h2, blocks });
  }
  const faq = [...(g.faq ?? []), ...(extra.faq ?? [])];
  const minutes = Math.max(g.minutes, Math.round(wordCount({ lede: g.lede, sections, faq }) / 230));
  return { ...g, sections, faq, minutes, updated: extra.updated ?? g.updated, ...(extra.changes ? { changes: extra.changes } : {}) };
}

export const GUIDES: Guide[] = BASE_GUIDES.map((g) => withExtras(g));
export const AREA_GUIDES: AreaGuide[] = BASE_AREA_GUIDES.map((g) => withExtras(g));

/** A page in Ukrainian when its translation exists (with the Ukrainian extra sections), otherwise the English page. */
function toUk<T extends Guide | AreaGuide>(g: T): T {
  const t = UK_GUIDES[g.slug];
  if (!t) return withExtras(g);
  const { alt, changes, ...text } = t;
  const base = { ...g, ...text, media: { ...g.media, alt }, ...(changes ? { changes } : {}) } as T;
  return withExtras(base, UK_EXTRAS);
}

const UK_SET = { GUIDES: BASE_GUIDES.map(toUk), AREA_GUIDES: BASE_AREA_GUIDES.map(toUk) };

/** True when the page has a Ukrainian translation. */
export const hasUk = (slug: string) => slug in UK_GUIDES;

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const areaGuideBySlug = (slug: string) => AREA_GUIDES.find((g) => g.slug === slug);
export const areaGuideHref = areaHref;

export const guideHref = (g: Guide | AreaGuide) => ("area" in g ? areaGuideHref(g.area) : `/guides/${g.slug}`);

/** Every outside source a page links to, in reading order, once each: the page's "Sources" list. */
export function sourcesOf(g: Pick<Guide, "sections" | "faq">): { label: string; url: string }[] {
  const text = [...g.sections.flatMap((s) => s.blocks.map((b) => JSON.stringify(b))), ...(g.faq ?? []).map((f) => f.a)].join(" ");
  const seen = new Set<string>();
  const out: { label: string; url: string }[] = [];
  for (const m of text.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g)) {
    const key = m[2].replace(/\/$/, "");
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ label: m[1], url: m[2] });
  }
  for (const b of g.sections.flatMap((s) => s.blocks)) {
    if (!("quote" in b)) continue;
    const key = b.quote.url.replace(/\/$/, "");
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ label: `${b.quote.by}, ${b.quote.source}`, url: b.quote.url });
  }
  return out;
}

/** "Keep reading" for a guide: up to two hand-picked links, then the closest pages by shared life areas
 *  (other guides and the page of its main area), so every guide also links one page it has no manual link to
 *  and new guides join in without editing older ones. */
export function relatedTo(g: Guide, count = 3): (Guide | AreaGuide)[] {
  const picked = g.related.map(guideBySlug).filter((r): r is Guide => r !== undefined).slice(0, count - 1);
  const score = (o: Guide | AreaGuide) => {
    if (!g.areas.length) return "area" in o ? 0 : o.areas.length ? 1 : 2;
    const shared = o.areas.filter((a) => g.areas.includes(a)).length;
    return shared * 2 + ("area" in o && o.area === g.areas[0] ? 3 : 0);
  };
  const auto = [...GUIDES, ...AREA_GUIDES]
    .filter((o) => o.slug !== g.slug && !picked.includes(o as Guide))
    .map((o, i) => ({ o, s: score(o), i }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map((x) => x.o);
  return [...picked, ...auto].slice(0, count);
}

/** The life areas a guide or life area page is about (empty: all 6). */
export const areasOf = (o: Guide | AreaGuide): AreaKey[] => ("area" in o ? [o.area] : o.areas);
/** "Guide · 12 min read" or "Life area · 8 min read": the line under every card. */
export const cardMeta = (o: Guide | AreaGuide, lang: Lang = "en") => lang === "uk"
  ? `${"area" in o ? "Сфера життя" : "Гайд"} · ${o.minutes} хв читання`
  : `${"area" in o ? "Life area" : "Guide"} · ${o.minutes} min read`;

/** Guides about one life area, for that area's page and the hub filter. */
export const guidesForArea = (key: AreaKey) => GUIDES.filter((g) => g.areas.includes(key));

/** Headline of the waitlist box in the middle of a guide, matched to its main life area. */
const MID_CTA: Record<AreaKey | "all", string> = {
  all: "See all 6 areas of your life in one place",
  health: "Notice when sleep and energy start to slip",
  people: "Keep the people who matter on your radar",
  career: "Keep work from eating the other 5 areas",
  hobby: "Make room for rest, and see if you take it",
  meaning: "Check in with what matters, every week",
  growth: "Track the growth you keep postponing",
};
export const midCtaTitle = (g: { areas: AreaKey[] }) => MID_CTA[g.areas[0] ?? "all"];

/** The guides and life area pages in one language, with the helpers that depend on them. */
export function guidesOf(lang: Lang) {
  const set = lang === "uk" ? UK_SET : { GUIDES, AREA_GUIDES };
  const bySlug = (slug: string) => set.GUIDES.find((g) => g.slug === slug);
  return {
    ...set,
    guideBySlug: bySlug,
    areaGuideBySlug: (slug: string) => set.AREA_GUIDES.find((g) => g.slug === slug),
    guidesForArea: (key: AreaKey) => set.GUIDES.filter((g) => g.areas.includes(key)),
    /** relatedTo() in this language: the same picks, the localized pages */
    relatedTo: (g: Guide, count = 3) => relatedTo(GUIDES.find((e) => e.slug === g.slug) ?? g, count)
      .map((r) => ("area" in r ? set.AREA_GUIDES.find((x) => x.slug === r.slug) : bySlug(r.slug)) ?? r),
    midCtaTitle: (g: { areas: AreaKey[] }) => (lang === "uk" ? MID_CTA_UK : MID_CTA)[g.areas[0] ?? "all"],
  };
}

const MID_CTA_UK: Record<AreaKey | "all", string> = {
  all: "Усі 6 сфер життя в одному місці",
  health: "Помічай, коли сон і енергія починають просідати",
  people: "Тримай найважливіших людей у полі зору",
  career: "Не дай роботі з’їсти решту 5 сфер",
  hobby: "Залиш місце для відпочинку й перевір, чи ти ним користуєшся",
  meaning: "Звіряйся з тим, що важливо, щотижня",
  growth: "Відстежуй розвиток, який постійно відкладаєш",
};
