/**
 * Search pages that are not guides: free tools with their own address (/tools/…), comparisons with other apps
 * (/compare/…) and the honest roundup of life balance apps (/best-life-balance-apps). Each one is written for a search
 * people make when they are close to choosing a tool, and ends in the waitlist.
 *
 * English copy here, Ukrainian in lib/uk/seo-pages.ts under the same keys. Text uses the guides' inline markup
 * ([words](/path), **bold**); paths are English paths, the Lang link adds /uk on Ukrainian pages.
 *
 * Facts about other apps come from their own sites and store pages (see `sources`), checked on the `updated` date.
 * Prices of other apps are left out on purpose: they change often. Say what each app is good at, fairly.
 */
import type { Block } from "@/lib/guides";
import type { Lang } from "@/lib/i18n";
import { UK_SEO_PAGES } from "@/lib/uk/seo-pages";

/** Interactive pieces a page can place among its blocks (components/ui/SeoTools.tsx). */
export type SeoToolName = "wheel-calculator" | "wheel-template" | "burnout-test" | "year-planner";

export type SeoBlock = Block | { tool: SeoToolName } | { table: { head: string[]; rows: string[][]; caption?: string } };

export const SEO_PAGE_PATHS = [
  "/tools/wheel-of-life-calculator",
  "/tools/burnout-test",
  "/tools/new-year-plan",
  "/compare/notion",
  "/compare/todoist",
  "/best-life-balance-apps",
] as const;

export type SeoPagePath = (typeof SEO_PAGE_PATHS)[number];

export type SeoPage = {
  /** <title> without " · Elegix" */
  title: string;
  description: string;
  /** breadcrumb name of this page */
  crumb: string;
  /** small label over the h1 */
  label: string;
  h1: string;
  /** opening paragraph, inline markup allowed */
  lede: string;
  /** blocks right under the lede, before the first heading (usually the tool) */
  top: SeoBlock[];
  /** tool pages: three short facts shown as chips under the lede */
  facts?: [string, string, string];
  sections: { h2: string; blocks: SeoBlock[] }[];
  faq: { q: string; a: string }[];
  /** pages and sites the facts come from */
  sources?: { label: string; url: string }[];
  /** short name for the footer and llms.txt */
  short: string;
};

/** Breadcrumb parent and kind of each page. */
export const SEO_PAGE_KIND: Record<SeoPagePath, "tools" | "compare"> = {
  "/tools/wheel-of-life-calculator": "tools",
  "/tools/burnout-test": "tools",
  "/tools/new-year-plan": "tools",
  "/compare/notion": "compare",
  "/compare/todoist": "compare",
  "/best-life-balance-apps": "compare",
};

/** Date of the last real update (also the sitemap date). */
export const SEO_PAGE_UPDATED = "2026-12-24";

const LAUNCH = "Elegix is in early access for iOS and Android. People on the early access list get in first, in the order they joined, and get 3 months of Premium free at launch.";

export const SEO_PAGES_EN: Record<SeoPagePath, SeoPage> = {
  "/tools/wheel-of-life-calculator": {
    short: "Wheel of Life calculator",
    title: "Wheel of Life calculator: free online test and printable template",
    description: "Free Wheel of Life calculator: rate 6 areas of life from 1 to 10, see your wheel and your Life Balance score in 2 minutes, and download a printable PDF template.",
    crumb: "Wheel of Life calculator",
    label: "Free tool",
    h1: "Wheel of Life calculator",
    lede: "Rate 6 areas of your life from 1 to 10 and see your wheel, your Life Balance score and your weakest area in about 2 minutes. Your result shows on screen. Leave your email only if you want the result and a first step sent to you.",
    facts: ["6 areas of life", "2 minutes", "Printable template"],
    top: [{ tool: "wheel-calculator" }],
    sections: [
      {
        h2: "How the calculator works",
        blocks: [
          { steps: [
            { title: "Rate each area from 1 to 10", text: "One question per area: how satisfied are you with it right now? Go with your first answer. The 6 areas are Health, Relationships, Spirituality, Leisure, Personal Growth and Finance & Career, the same as in the [Elegix app](/wheel-of-life-app)." },
            { title: "See your wheel and score", text: "Your Life Balance score is the average of the 6 ratings. The wheel shows the shape: a round wheel rolls, a dented one bumps." },
            { title: "Start with the lowest area", text: "The calculator names your weakest area. That is where one small step this week changes the most." },
          ] },
          { p: "Nothing you enter is stored unless you choose to get the result by email. Then we keep your email and your 6 scores, so we can send it, as our [Privacy Policy](/privacy) explains." },
        ],
      },
      {
        h2: "How to read your score",
        blocks: [
          { table: {
            head: ["Score", "What it usually means", "What to do"],
            rows: [
              ["8 to 10", "Most areas are in good shape", "Keep your routine and re-check monthly so a slip doesn't go unnoticed"],
              ["5 to 7.9", "A mixed picture: one or two areas carry the rest", "Pick the lowest area and give it one small step a week"],
              ["Below 5", "Several areas are low at once", "Start with sleep and health, then one more area. Talk to someone you trust"],
            ],
          } },
          { p: "The shape matters as much as the number. A score of 7 with one area at 2 needs more attention than a flat 6. Read more in [how to fill in the Wheel of Life and read your score](/guides/wheel-of-life)." },
        ],
      },
      {
        h2: "Printable Wheel of Life template",
        blocks: [
          { p: "Prefer paper? Print the blank wheel, colour in your scores with a pen and keep the sheet. Next month, fill in a new one and put them side by side." },
          { tool: "wheel-template" },
        ],
      },
      {
        h2: "Why 6 areas and not 8",
        blocks: [
          { p: "The classic coaching wheel has 8 segments, often with separate slices for money, career, environment and fun. We merged overlapping ones, so a check-in takes a minute and each area means something different. The reasoning is in [Areas of life: why 6 and not 8 or 12](/guides/areas-of-life)." },
        ],
      },
      {
        h2: "From a one-time check to a weekly habit",
        blocks: [
          { p: "One wheel is a snapshot. The useful part is the trend: which area slid over the last month, and whether your step moved it. In [Elegix](/wheel-of-life-app) you re-rate the 6 areas in a 1-minute weekly check-in, and your goals, habits and tasks sit in the area they serve." },
        ],
      },
    ],
    faq: [
      { q: "What is a Wheel of Life?", a: "A coaching exercise where you rate the main areas of your life from 1 to 10 and draw the scores as a wheel. It shows at a glance which area is getting too little of your time and energy." },
      { q: "Is the Wheel of Life calculator free?", a: "Yes. The calculator and the printable template are free, and you don't need an account. Email is optional." },
      { q: "How often should I do the Wheel of Life?", a: "A full wheel once a month works for most people, with a quick weekly re-rating in between. Weekly is often enough to catch a slip early, monthly is often enough to see a trend." },
      { q: "What is a good Wheel of Life score?", a: "There's no pass mark. Most people land between 5 and 7. The useful question is which area is lowest and whether it moves after a few weeks of small steps." },
    ],
  },

  "/tools/burnout-test": {
    short: "Burnout test",
    title: "Burnout test: a free 12-question self-check with a score",
    description: "Free burnout test: rate 12 statements from 1 to 5 and get a score out of 60 in 2 minutes, with what to do next. A private self-check, not a diagnosis. Get your result and a 3-step plan by email if you like.",
    crumb: "Burnout test",
    label: "Free tool",
    h1: "Burnout test: 12 questions, one score",
    lede: "Rate how often each statement has been true for you over the last month, from 1 (never) to 5 (always). You'll see your score out of 60 and which part of life gives the strongest signals. It's a self-check for reflection, not a diagnosis.",
    facts: ["12 questions", "2 minutes", "No sign-up"],
    top: [{ tool: "burnout-test" }],
    sections: [
      {
        h2: "What the test looks at",
        blocks: [
          { p: "The World Health Organization describes burnout as a result of chronic workplace stress that hasn't been managed, with three signs: exhaustion, growing mental distance or cynicism about your job, and reduced professional efficacy ([WHO, 2019](https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases)). It's an occupational phenomenon, not a medical condition." },
          { p: "The 12 statements cover those three signs and the places where they show up first in everyday life. They come in three groups of four: body and energy, mind and work, life and people. That's why the test asks about your whole week, not only about work." },
        ],
      },
      {
        h2: "How to read your result",
        blocks: [
          { table: {
            head: ["Score", "What it suggests", "Next step"],
            rows: [
              ["12 to 24", "Low: most answers are “never” or “rarely”", "Keep an eye on it with a short weekly check-in"],
              ["25 to 36", "Moderate: several signs show up regularly", "Make it visible: rate your 6 areas of life and protect your sleep this week"],
              ["37 to 60", "High: many signs show up often", "Take it seriously: protect sleep, ask for one change at work, talk to a doctor or therapist"],
            ],
          } },
          { p: "Look at the group bars too. The group with the highest score is where to start: sleep and energy, the way you work, or the people and things you've let go of. And the direction matters more than the number: if your score is higher this month than last, act now, even if it's still low." },
        ],
      },
      {
        h2: "What to do this week",
        blocks: [
          { steps: [
            { title: "Name it", text: "Write down the statements you rated 4 or 5. Seeing them on paper makes it easier to talk about them and to notice when they change." },
            { title: "Protect sleep first", text: "Sleep is usually the first thing cut and the first thing that brings energy back. Pick a fixed wake-up time and count back 7.5 to 8 hours." },
            { title: "Drop one thing", text: "One meeting, one commitment, one evening task. Make room before adding anything new." },
            { title: "See the whole picture", text: "Burnout rarely starts at work alone. Rate your 6 areas with the free [Wheel of Life calculator](/tools/wheel-of-life-calculator) to see which part of life has been quietly giving way." },
          ] },
          { p: "Our founder wrote about [how he recovered from burnout at 20](/blog/how-i-recovered-from-burnout), and the guide to the [12 signs of burnout](/guides/signs-of-burnout) explains each sign in detail." },
        ],
      },
      {
        h2: "When to get help",
        blocks: [
          { tip: "If you feel hopeless, can't get through the day, or have thoughts of harming yourself, please talk to a doctor or a mental health professional now, or contact your local emergency number. A self-check can't replace a conversation with a professional." },
          { p: "Researchers and clinicians use longer, validated questionnaires, such as the Maslach Burnout Inventory, to measure burnout. This short test is a starting point for reflection, not a substitute for them." },
        ],
      },
    ],
    faq: [
      { q: "Is this burnout test a diagnosis?", a: "No. It's a short self-check to help you notice warning signs. Only a doctor or mental health professional can assess your health." },
      { q: "Are my answers stored?", a: "No. Your answers stay in your browser. If you choose to get your result by email, we keep your email, your score and the group with the strongest signals so we can send it." },
      { q: "How often should I take it?", a: "Once a month is enough. Comparing this month with last month tells you more than a single result." },
      { q: "What's the difference between stress and burnout?", a: "Stress is usually too much: too many demands, too much urgency. Burnout feels more like too little: too little energy, too little care, too little sense that your effort matters. Stress can lead to burnout when it goes on for months without recovery." },
    ],
    sources: [
      { label: "WHO: Burn-out an occupational phenomenon (2019)", url: "https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases" },
    ],
  },

  "/tools/new-year-plan": {
    short: "New year plan template",
    title: "New year plan template for 2027: one goal for each area of life",
    description: "Free new year plan template for 2027: rate 2026 in 6 areas of life, set one goal and one habit for each, and print your plan on one page. Saved in your browser.",
    crumb: "New year plan",
    label: "Free tool",
    h1: "Plan 2027 by area of life",
    lede: "A year plan that isn't only about work. For each of the 6 areas, rate how 2026 went, choose one goal and one small habit for 2027, then print your plan on one page. It saves in your browser as you type.",
    facts: ["6 areas of life", "One goal and one habit each", "One-page PDF"],
    top: [{ tool: "year-planner" }],
    sections: [
      {
        h2: "Why plan the year by area of life",
        blocks: [
          { p: "Most new year plans are a list of work goals plus “go to the gym”. By March, work has taken the whole list. Planning by area gives each part of your life one goal, so health, relationships and rest aren't left to whatever time is left." },
          { p: "One goal per area is enough. Six goals you keep in view beat twenty you forget by February." },
        ],
      },
      {
        h2: "How to fill in the plan",
        blocks: [
          { steps: [
            { title: "Rate 2026 honestly (5 minutes)", text: "Give each area a score from 1 to 10 for the year as a whole. Don't average your best and worst months: go with your gut." },
            { title: "Choose one goal per area (10 minutes)", text: "Start with the lowest area. Write the goal as a result you could check in December: “run a 10 km race”, not “be healthier”." },
            { title: "Add one weekly habit (5 minutes)", text: "The habit is what you'll actually do: “two runs a week”, “call my parents on Sundays”. Keep it small enough to do on a bad week." },
            { title: "Pick when you'll start", text: "Not everything has to start on January 1. Spread the starts over the first months so you add one new habit at a time." },
          ] },
          { tip: "Leave one area on “keep as it is”. Not every area needs a new goal every year, and a lighter plan is easier to keep." },
        ],
      },
      {
        h2: "How to keep the plan alive",
        blocks: [
          { list: [
            "**Weekly:** a [10-minute weekly review](/guides/weekly-review) with one step for the area that needs you most.",
            "**Monthly:** re-rate all 6 areas with the [Wheel of Life calculator](/tools/wheel-of-life-calculator) and compare with January.",
            "**Quarterly:** keep what works, drop what doesn't, and move a start date if life got in the way.",
          ] },
          { p: "The full method, with examples for each area, is in our guide on [how to plan the next year by area of life](/guides/plan-next-year-by-area-of-life). In [Elegix](/goal-setting-app) each goal is linked to its area and its habits, so the weekly check-in shows whether the plan is moving." },
        ],
      },
    ],
    faq: [
      { q: "Is the new year plan template free?", a: "Yes. Fill it in on this page and print it or save it as a PDF from the print window. You don't need an account." },
      { q: "Where is my plan saved?", a: "Only in your browser, on this device. Nothing is sent to us. Clearing your browser data deletes it, so print or save a PDF when you're done." },
      { q: "How many goals should I set for the year?", a: "One per area at most, and it's fine to leave one or two areas without a new goal. A few goals you keep in view work better than a long list." },
      { q: "What if I start late?", a: "Start whenever you read this. A plan made in February that you keep is better than a January plan you've already dropped." },
    ],
  },

  "/compare/notion": {
    short: "Elegix vs Notion",
    title: "Elegix vs Notion: a life balance app or a life planner template?",
    description: "Elegix vs Notion for planning your life: what each does well, where each falls short, and when to use both. An honest comparison from the Elegix team.",
    crumb: "Elegix vs Notion",
    label: "Compare",
    h1: "Elegix vs Notion for your personal life",
    lede: "Notion is a flexible workspace where you build your own system. Elegix is a ready-made system for one job: seeing all 6 areas of your life and which one is slipping. We make Elegix, so read this with that in mind. We've tried to be fair.",
    top: [{ table: {
      head: ["", "Notion", "Elegix"],
      rows: [
        ["What it is", "A flexible workspace for notes, docs, databases and projects", "A life balance tracker for 6 areas of life"],
        ["Setup", "You build or import a template and maintain it", "The 6 areas are ready; start from a template in about 2 minutes"],
        ["Life areas", "Possible if you build them into your template", "Built in: every goal, habit and task belongs to an area"],
        ["Balance over time", "Only if you build formulas and charts yourself", "One Life Balance score and a radar, week by week"],
        ["Weekly check-in", "A template page you fill in by hand", "A 1-minute check-in that updates your wheel"],
        ["Notes and documents", "Excellent", "Not the focus: short notes on goals only"],
        ["Working with others", "Shared workspaces and pages", "Personal only"],
        ["Platforms", "Web, desktop and mobile", "iOS and Android"],
        ["Price", "Free plan for individuals; paid plans for more", "Free; optional Premium"],
      ],
    } }],
    sections: [
      {
        h2: "The short answer",
        blocks: [
          { p: "Choose **Notion** if you enjoy building your own system, want your notes, journal and plans in one place, or work on a computer most of the day." },
          { p: "Choose **Elegix** if you've built Notion life planners before and stopped maintaining them, and you want a phone app that tells you which part of your life needs attention without any setup." },
        ],
      },
      {
        h2: "Where Notion is better",
        blocks: [
          { list: [
            "**Flexibility.** You can model almost anything: reading lists, trip plans, finances, a full life OS.",
            "**Writing.** Long notes, journals and documents are where Notion shines.",
            "**Computer and team use.** It works in the browser and on desktop, and you can share pages with others.",
            "**Templates.** There's a large gallery of life planner templates made by the community.",
          ] },
        ],
      },
      {
        h2: "Where Elegix is better",
        blocks: [
          { list: [
            "**No setup to keep alive.** The structure is fixed on purpose, so there's nothing to rebuild when your system breaks.",
            "**Balance, not just lists.** Elegix combines your weekly ratings with what you actually did and shows one score and a radar of 6 areas.",
            "**A weekly rhythm built in.** A 1-minute check-in and a 10-minute monthly review, with one next step for the weakest area.",
            "**Made for the phone.** Quick to open between meetings, which is when most check-ins happen.",
          ] },
        ],
      },
      {
        h2: "Using both",
        blocks: [
          { p: "Many people keep Notion for notes and work projects and use Elegix for the picture of their whole life. If you have a Notion life planner, keep it as your archive and move only your current goals: one or two per area, each with one habit." },
          { p: "Not sure which areas matter most right now? Take the free [Wheel of Life calculator](/tools/wheel-of-life-calculator) first. It takes 2 minutes and works with either tool." },
        ],
      },
    ],
    faq: [
      { q: "Is Elegix a Notion template?", a: "No. Elegix is a separate mobile app for iOS and Android. It doesn't connect to Notion." },
      { q: "Can I import my Notion life planner into Elegix?", a: "Not automatically. Most people move only their current goals by hand, which takes a few minutes and is a good chance to drop the ones that no longer matter." },
      { q: "Is Elegix free?", a: "Yes. Elegix is free to use, with an optional Premium plan. " + LAUNCH },
      { q: "Does Elegix have a web or desktop version?", a: "Not yet. Elegix is a phone app for iOS and Android." },
    ],
    sources: [
      { label: "Notion: plans and pricing", url: "https://www.notion.com/pricing" },
    ],
  },

  "/compare/todoist": {
    short: "Elegix vs Todoist",
    title: "Elegix vs Todoist: tasks or the balance of your whole life?",
    description: "Elegix vs Todoist: Todoist is a task manager, Elegix is a life balance tracker for 6 areas of life. What each does best, and how to use them together.",
    crumb: "Elegix vs Todoist",
    label: "Compare",
    h1: "Elegix vs Todoist: tasks or your whole life?",
    lede: "Todoist answers “did I do my tasks?”. Elegix answers “am I living the way I want to?”. They solve different problems, and many people use both. We make Elegix, so we've tried to be fair to Todoist.",
    top: [{ table: {
      head: ["", "Todoist", "Elegix"],
      rows: [
        ["What it is", "A task manager", "A life balance tracker for 6 areas of life"],
        ["Best at", "Capturing and organising tasks fast", "Showing which area of life is slipping"],
        ["Structure", "Projects, sections, labels and filters", "6 life areas with goals, habits and tasks inside"],
        ["Recurring tasks and reminders", "Yes, very flexible", "Habits with a simple weekly rhythm"],
        ["Progress view", "Productivity charts of completed tasks", "A Life Balance score and a radar of 6 areas"],
        ["Weekly review", "Up to you", "A 1-minute check-in and a 10-minute monthly review"],
        ["Working with others", "Shared projects and team plans", "Personal only"],
        ["Platforms", "Web, desktop, mobile and more", "iOS and Android"],
        ["Price", "Free Beginner plan; paid plans for more", "Free; optional Premium"],
      ],
    } }],
    sections: [
      {
        h2: "The short answer",
        blocks: [
          { p: "Use **Todoist** to get tasks out of your head and done on time. It's one of the best tools for that." },
          { p: "Use **Elegix** when your task list is under control but the rest of your life isn't: you close 90% of your tasks and still sleep five hours and haven't seen friends in weeks. A task manager can't show that, because it only counts tasks." },
        ],
      },
      {
        h2: "Where Todoist is better",
        blocks: [
          { list: [
            "**Fast capture.** Type a task in plain language with a date, and it lands in the right place.",
            "**Organising lots of tasks.** Projects, labels and filters handle hundreds of tasks across work and home.",
            "**Teams.** You can share projects and assign tasks.",
            "**Everywhere.** It runs in the browser, on desktop and on phones.",
          ] },
        ],
      },
      {
        h2: "Where Elegix is better",
        blocks: [
          { list: [
            "**The whole picture.** Health, Relationships, Spirituality, Leisure, Personal Growth and Finance & Career on one radar.",
            "**Balance, not volume.** A busy week full of work tasks looks great in a task manager. In Elegix it shows the other 5 areas dropping.",
            "**Goals with a reason.** Every goal keeps the “why” you wrote, and links to the habits and tasks that move it.",
            "**One next step.** Instead of more tasks, Elegix suggests one small step for the area that needs you most.",
          ] },
        ],
      },
      {
        h2: "Using both",
        blocks: [
          { p: "A simple split works well: work tasks and errands in Todoist, life goals and habits in Elegix. Once a week, in the [weekly review](/guides/weekly-review), look at Elegix first, choose one step for your weakest area and put it in Todoist with a date." },
          { p: "Want to see where you stand before choosing? The free [Wheel of Life calculator](/tools/wheel-of-life-calculator) takes 2 minutes." },
        ],
      },
    ],
    faq: [
      { q: "Can Elegix replace Todoist?", a: "For personal goals and habits, yes. If you manage many work projects or share tasks with a team, keep Todoist for that and use Elegix for the rest of your life." },
      { q: "Does Elegix sync with Todoist?", a: "No. The two apps don't connect. Most people move one step a week from Elegix to their task list by hand." },
      { q: "Is Elegix free?", a: "Yes. Elegix is free to use, with an optional Premium plan. " + LAUNCH },
    ],
    sources: [
      { label: "Todoist: plans and pricing", url: "https://todoist.com/pricing" },
    ],
  },

  "/best-life-balance-apps": {
    short: "Best life balance apps",
    title: "Best life balance apps in 2027: 7 options, compared honestly",
    description: "The best life balance apps in 2027 compared: Elegix, Griply, Notion, Todoist, Habitica, Finch and a paper Wheel of Life. Who each one is for, and what it can't do.",
    crumb: "Best life balance apps",
    label: "Compare",
    h1: "The best life balance apps in 2027",
    lede: "There's no single best app, only the best fit for how you plan. Below are 7 options, from a full life OS to a sheet of paper, with who each one is for and what it can't do. We make Elegix, and we put it first. We've tried to be fair to the others.",
    top: [{ table: {
      head: ["App", "Best for", "Life areas", "Platforms", "Price"],
      rows: [
        ["Elegix", "Seeing which area of life is slipping", "6, built in", "iOS, Android", "Free; optional Premium"],
        ["Griply", "Goal-first planning with life areas", "Built in", "iOS, Android, web, desktop", "Free plan; paid plans"],
        ["Notion", "Building your own life OS", "If you build them", "Web, desktop, mobile", "Free plan; paid plans"],
        ["Todoist", "Tasks and to-do lists", "No", "Web, desktop, mobile", "Free plan; paid plans"],
        ["Habitica", "Habits as a game", "No", "iOS, Android, web", "Free; optional subscription"],
        ["Finch", "Gentle self-care routines", "No", "iOS, Android", "Free; in-app purchases"],
        ["Paper Wheel of Life", "A one-off check", "8 classic, or our 6", "Paper", "Free"],
      ],
      caption: "Platforms and free plans as listed on each app's own site or store page, December 2026.",
    } }],
    sections: [
      {
        h2: "How we chose",
        blocks: [
          { p: "A life balance app should help with three things: see all the main areas of your life, notice when one slips, and act on it with small steps. We looked at how well each option does those three, how much setup it needs, and what it costs to start." },
        ],
      },
      {
        h2: "1. Elegix: best for seeing which area is slipping",
        blocks: [
          { p: "Elegix links your goals, habits and tasks to 6 areas of life and combines a 1-minute weekly check-in with what you actually did into one Life Balance score. A radar shows the shape of your week, and the weakest area gets one next step." },
          { list: [
            "**Good:** no setup, a calm weekly rhythm, built around balance rather than productivity.",
            "**Not so good:** it's new and in early access, phone only, and it's personal, not for teams.",
          ] },
          { p: "More: [Life balance app](/life-balance-app)." },
        ],
      },
      {
        h2: "2. Griply: best for goal-first planning",
        blocks: [
          { p: "[Griply](https://griply.app/) describes itself as a goal-first planner with a hierarchy of life areas, visions, goals, subgoals, tasks and habits. Goals can have target values and deadlines, and you track progress on a chart." },
          { list: [
            "**Good:** a deep goal system, works on phone, web and desktop.",
            "**Not so good:** life areas are mainly a way to organise goals; there's no single balance score across them.",
          ] },
        ],
      },
      {
        h2: "3. Notion: best for building your own system",
        blocks: [
          { p: "[Notion](https://www.notion.com/) is a flexible workspace. With a life planner template you can track areas, goals, habits and a journal in one place, exactly the way you want." },
          { list: [
            "**Good:** endless flexibility, great for notes and writing, free plan for individuals.",
            "**Not so good:** you build and maintain the system yourself, and many people stop when it breaks.",
          ] },
          { p: "More: [Elegix vs Notion](/compare/notion)." },
        ],
      },
      {
        h2: "4. Todoist: best for tasks",
        blocks: [
          { p: "[Todoist](https://todoist.com/) is a task manager with fast capture, projects, labels and recurring tasks. It isn't a life balance app, but many people try to use it as one." },
          { list: [
            "**Good:** excellent for getting things done, works everywhere.",
            "**Not so good:** it counts tasks, so a week full of work looks like a great week.",
          ] },
          { p: "More: [Elegix vs Todoist](/compare/todoist)." },
        ],
      },
      {
        h2: "5. Habitica: best if games motivate you",
        blocks: [
          { p: "[Habitica](https://habitica.com/) turns habits and to-dos into a role-playing game: you earn experience and gold for real-life tasks and lose health for missed ones." },
          { list: [
            "**Good:** fun, social, and the game keeps some people going for years.",
            "**Not so good:** no life areas, and points can matter more than the balance behind them.",
          ] },
        ],
      },
      {
        h2: "6. Finch: best for gentle self-care",
        blocks: [
          { p: "[Finch](https://apps.apple.com/app/id1528595748) is a self-care app with a virtual pet that grows as you complete small goals, journal and check in on your mood." },
          { list: [
            "**Good:** kind, low-pressure and very easy to start.",
            "**Not so good:** focused on self-care, not on work, goals or the balance between areas.",
          ] },
        ],
      },
      {
        h2: "7. A paper Wheel of Life: best for a one-off check",
        blocks: [
          { p: "Sometimes you don't need an app. A printed wheel and a pen show where you stand in 5 minutes. Use our free [Wheel of Life calculator and template](/tools/wheel-of-life-calculator)." },
          { list: [
            "**Good:** free, private, no screen.",
            "**Not so good:** one snapshot; it's hard to see a trend unless you keep every sheet.",
          ] },
        ],
      },
      {
        h2: "Which one should you choose?",
        blocks: [
          { list: [
            "You want to **see your whole life and act on the weak spot**: Elegix.",
            "You think in **big goals with milestones**: Griply.",
            "You **love building systems** and writing: Notion.",
            "Your problem is **too many tasks**: Todoist.",
            "You need **fun to stick with habits**: Habitica.",
            "You need **gentle care first**: Finch.",
          ] },
        ],
      },
    ],
    faq: [
      { q: "What is a life balance app?", a: "An app that shows how your time and energy are spread across the main areas of your life, such as health, relationships and work, and helps you notice when one area is neglected." },
      { q: "Is there a free life balance app?", a: "Yes. Elegix is free to use with an optional Premium plan, and most apps on this list have a free plan. A paper Wheel of Life is free too." },
      { q: "Is the Wheel of Life the same as a life balance app?", a: "The Wheel of Life is the exercise many life balance apps are built on. An app repeats it every week and links it to what you do, so you see a trend instead of one snapshot." },
      { q: "Why is Elegix first on a list written by Elegix?", a: "Because we make it and believe in it. We've said what it can't do, and linked every other app's own site so you can check for yourself." },
    ],
    sources: [
      { label: "Griply: what is a life OS", url: "https://griply.app/faq/what-is-a-life-os" },
      { label: "Notion: plans and pricing", url: "https://www.notion.com/pricing" },
      { label: "Todoist: plans and pricing", url: "https://todoist.com/pricing" },
      { label: "Habitica on the App Store", url: "https://apps.apple.com/us/app/habitica-gamified-taskmanager/id994882113" },
      { label: "Finch on the App Store", url: "https://apps.apple.com/app/id1528595748" },
    ],
  },
};

export const seoPage = (lang: Lang, path: SeoPagePath): SeoPage => (lang === "uk" ? UK_SEO_PAGES[path] : SEO_PAGES_EN[path]);
