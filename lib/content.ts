/**
 * All copy and media for the landing page lives here.
 *
 * Inline markup (see components/ui/Rich.tsx):
 *   *word*   italic serif accent, for headlines
 *   ==word== highlighted word in a small pill, for body text
 * Text in [square brackets] is a placeholder to fill in before launch. It shows on the page as-is.
 *
 * Media: every image slot has an `alt`, a `brief` (what to shoot or export) and a `ratio`.
 * Leave `src` empty to show the designed placeholder. To use a real image, put the file in
 * /public/images and set `src: "/images/your-file.jpg"`.
 */

export type AreaKey = "health" | "people" | "meaning" | "hobby" | "growth" | "career";

export type MediaSlot = {
  src?: string;
  alt: string;
  brief: string;
  ratio: string; // CSS aspect-ratio, e.g. "4 / 5"
  /** CSS object-position for the crop, e.g. "50% 25%" to keep a face in frame */
  position?: string;
};

/** The 6 life areas, named and ordered exactly as in the app's Life Area radar. */
export const AREAS: Record<AreaKey, { name: string; short: string; description: string; neglect: string }> = {
  health: { name: "Health", short: "Health", description: "Sleep, movement, food and energy.", neglect: "Sleep, food and movement are the first to go when work gets loud." },
  people: { name: "Relationships", short: "Relationships", description: "Family, friends, partner and community.", neglect: "The people who matter get whatever energy is left." },
  meaning: { name: "Spirituality", short: "Spirituality", description: "Values, reflection, mindfulness and inner calm.", neglect: "Busy days leave no time to stop and ask why." },
  hobby: { name: "Leisure", short: "Leisure", description: "Rest, play, creativity and things you do for fun.", neglect: "When did you last do something just for fun?" },
  growth: { name: "Personal Growth", short: "Personal Growth", description: "Learning, skills, reading and new challenges.", neglect: "Learning stopped when the busy season started." },
  career: { name: "Finance & Career", short: "Finance & Career", description: "Work, income, savings and business.", neglect: "Work gets every hour. But is it taking you where you want?" },
};

export const AREA_ORDER: AreaKey[] = ["health", "people", "meaning", "hobby", "growth", "career"];

export const META = {
  title: "Elegix · Life balance tracker for 6 areas of your life",
  description: "Elegix tracks goals, habits and tasks across 6 life areas and shows which part of your life you're neglecting, before it turns into burnout.",
  keywords: ["life balance tracker", "life balance app", "work-life balance app", "wheel of life app", "balance wheel", "habit tracker", "goal tracker", "burnout prevention", "life areas", "personal growth app"],
};

/** What the name means and the brand line: used in the Organization schema and llms.txt. Keep in sync with the About "Why the name" block. */
export const BRAND = {
  slogan: "Choose your balance.",
  nameMeaning: "The name Elegix comes from Valencian and Western Catalan, where elegix means “choose” (and “he or she chooses”). A balanced life isn't something you find. It's something you choose, one week at a time.",
};

export const NAV = [
  { href: "/about", label: "About" },
  { href: "/guides", label: "Guides" },
  { href: "/blog", label: "Blog" },
];
export const NAV_CTA: string = "Get early access";

/** Official Elegix profiles: site footer and email footer. */
export const SOCIALS = [
  { href: "https://www.instagram.com/elegix.official", label: "Instagram" },
  { href: "https://www.tiktok.com/@elegix.official", label: "TikTok" },
  { href: "https://www.linkedin.com/company/elegixofficial", label: "LinkedIn" },
  { href: "https://x.com/elegixofficial", label: "X" },
  { href: "https://www.pinterest.com/elegixofficial/", label: "Pinterest" },
];

/**
 * Private Telegram group for waitlist members. The invite link is NOT here: it's the server-only
 * env var TELEGRAM_COMMUNITY_URL (Vercel → Settings → Environment Variables), so it never reaches
 * the public site. While it's unset, the email card and the "check your inbox" line are hidden.
 */
export const COMMUNITY = {
  emailTitle: "Your invite to our private community",
  emailText: "A private Telegram group just for early members. Meet the others, see what we're building and help shape it.",
  button: "Join the private group",
  siteLine: "Check your inbox: your invite to our private Telegram community is there.",
};

/** Shown under every signup form. Bump POLICY_VERSION whenever the privacy policy text changes. */
export const POLICY_VERSION = "2026-10-26.1";

/** Who runs Elegix, shown in the privacy policy: an individual entrepreneur (FOP) in Ukraine. */
export const LEGAL_ENTITY = { name: "Eduard Korytskyi", form: "an individual entrepreneur (FOP)", city: "Lutsk", country: "Ukraine" };
export const CONSENT = { before: "By joining, you agree to our", link: "Privacy Policy", after: ". Unsubscribe any time." };


// 1
export const HERO = {
  eyebrow: "Life balance tracker · Early access",
  title: "Crushing it at work. *Losing* the rest?",
  /** Start of the page's h1 for Google and screen readers (not shown; the eyebrow above says it visually). */
  h1Prefix: "Elegix, the life balance tracker",
  lede: "Elegix tracks your goals, habits and tasks across 6 life areas and shows which part of your life you're neglecting, before it turns into burnout.",
  cta: "I want to try it",
  trust: ["Free app", "iOS & Android", "No spam"],
  media: { src: "/images/hero.jpg", alt: "A woman sitting on a grassy cliff, looking out over the sea in soft morning light", brief: "Hero photo · person outdoors at golden hour, calm · full-bleed 2400×1600", ratio: "3 / 2" } as MediaSlot,
  card: {
    title: "Life Balance",
    value: "5.6",
    of: "/10",
    scores: [4, 5, 3, 3, 6, 9],
    rows: [
      { area: "career" as AreaKey, value: "9.2", trend: "up" as const },
      { area: "health" as AreaKey, value: "4.1", trend: "down" as const },
    ],
  },
};

/** Home opening (black, Duna style): two caption lines under the headline and the facts row next to the form. */
export const OPENING = {
  // two caption lines at the top of the first screen
  captions: [["Life balance tracker.", "6 areas. One whole picture."], ["Goals, habits and tasks.", "Your path to change in one place."]],
  // the three points under the hero form (the app landings keep HERO.trust)
  trust: ["Small steps. Real change", "iOS & Android", "No spam"],
  // statement under the first screen: the first part bright, the rest muted
  // *word* = lime accent; the lead is bright, the rest muted
  statement: { label: "How will Elegix help you find time to live?", lead: "Elegix helps you keep your goals, habits and important tasks in view across *six life areas*.", rest: " And notice in time where you're *putting yourself off for later*, before it turns into *burnout*." },
  // photo strip under the statement (the middle one is larger), then a short text under the middle photo
  strip: [
    { src: "/images/ready/hobby.jpg", alt: "Hands playing a guitar" },
    { src: "/images/area-health.jpg", alt: "A man running on a track at sunrise" },
    { src: "/images/how-areas.jpg", alt: "Friends laughing while making pizza together in a kitchen" },
    { src: "/images/area-growth.jpg", alt: "A stack of books on a green armchair" },
    { src: "/images/ready/career.jpg", alt: "A laptop on a desk" },
  ],
  about: {
    title: "More than a planner. A *view* of your whole life.",
    text: "Apps push you to get more done. Elegix helps you see what that “more” is costing you. Once a week, a few minutes to rate your life balance, spot the area that's missing attention and pick one small next step for it.",
  },
  card: { title: "Ready to get started?", text: "Leave your email to be the first to get access to Elegix." },
};

/**
 * Second screen of the home page: the "What is Elegix" statement lights up word by word, then the phone with the
 * real Life Area screen rises and straightens while scrolling, and three notes point at what it shows.
 * The numbers in the notes are the ones on the screenshot (public/images/app/life-area-v2.jpg): change them together.
 */
export const PRODUCT = {
  screen: "Life Area",
  callouts: [
    { title: "Your week, across six areas", text: "One radar shows at once where your energy went and where it ran short." },
    { title: "Your changes, in numbers", text: "Health +50%. See how your results changed compared with last week." },
    { title: "Your Life Balance: 5.0 out of 10", text: "+24%. One number that shows how things are overall." },
  ],
};

/** Facts ticker under the hero: a value and a short caption, scrolling on a dark strip. */
export const FACTS = [
  { value: "6", caption: "life areas" },
  { value: "1", caption: "balance score" },
  { value: "2 min", caption: "to set up" },
  { value: "1 min", caption: "weekly check-in" },
  { value: "Easy-to-use app", caption: "iOS & Android" },
];

// 2
export const PROBLEM = {
  eyebrow: "We know what keeps nagging at you. Do you?",
  title: "Your days have long turned into a marathon of tasks and worries. So why does it feel like something important is *passing you by*?",
  text: "Your inbox is at zero. Your gym bag has sat untouched for three weeks. You promise your parents, again, that you'll call tomorrow. You're ==productive==. But are you ==doing well== at this pace?",
  cards: [
    { area: "meaning" as AreaKey, text: "When did a day last belong only to you?", src: "/images/area-meaning.jpg" },
    { area: "health" as AreaKey, text: "You're always short on sleep.", src: "/images/how-score.jpg" },
    { area: "people" as AreaKey, text: "Invitations from friends have become rare.", src: "/images/area-people.jpg" },
    { area: "hobby" as AreaKey, text: "Hobbies that once brought you joy are waiting for their someday.", src: "/images/area-hobby.jpg" },
  ],
  closing: "Burnout doesn't set in overnight. It builds quietly in the areas of life you no longer have the energy for.",
};

// 2b. One life, six areas: a stack of photos that fans out around the headline while scrolling
export const SPREAD = {
  title: "Six areas. *Your life.*",
  text: "No area slips out of sight. Elegix shows you where it's time to restore your balance.",
  photos: [
    { area: "health" as AreaKey, src: "/images/area-health.jpg", alt: "A man running on a track at sunrise" },
    { area: "career" as AreaKey, src: "/images/area-career.jpg", alt: "A woman working on a laptop at a wooden table" },
    { area: "people" as AreaKey, src: "/images/how-areas.jpg", alt: "Friends laughing while making pizza together in a kitchen" },
    { area: "growth" as AreaKey, src: "/images/area-growth.jpg", alt: "A stack of books on a green armchair next to plants" },
    { area: "meaning" as AreaKey, src: "/images/about-hero.jpg", alt: "A man sitting on a mountain ridge above the clouds" },
    { area: "hobby" as AreaKey, src: "/images/ready/hobby.jpg", alt: "Over-ear headphones on a wooden table" },
  ],
};

// 3
export const COMPARE = {
  eyebrow: "Why other apps fail",
  title: "Your apps count tasks. Nobody counts your *life*.",
  lede: "To-do apps ask “Did you get it done?” Elegix asks “Are you living the way you want?”",
  columns: ["To-do apps and Notion", "Elegix"],
  rows: [
    { label: "What it tracks", them: "Tasks completed", us: "Balance across 6 life areas" },
    { label: "Setup", them: "Build your own system", us: "Ready framework, 2-minute start" },
    { label: "What it tells you", them: "How many boxes you checked", us: "Which area is slipping, and for how long" },
    { label: "Horizon", them: "Today", us: "Your month and your year" },
  ],
  line: "Not another to-do app. One clear view of all *6 areas* of your life.",
};

// 4 · How it works: the 6 areas, then three steps shown as cards with the app inside
export const HOW = {
  label: "How it works",
  title: "Feel your balance. Choose what comes *next*.",
  lede: "Every goal, habit and task has its place among the six life areas. Together they show how balanced your life is.",
  more: { href: "/about", label: "Learn more about Elegix" },
  steps: [
    {
      key: "balance",
      title: "See",
      text: "One Life Balance score and 6 area scores, so you see at a glance which part of your life needs you.",
      screen: "Life Area",
      tint: ["health", "growth"] as [AreaKey, AreaKey],
      scroll: 0,
    },
    {
      key: "goals",
      title: "Act",
      text: "Goals linked to daily habits and tasks, each with your “why” next to it, and one next step for the area that needs you most.",
      screen: "Plan",
      tint: ["hobby", "people"] as [AreaKey, AreaKey],
      scroll: 0,
    },
    {
      key: "review",
      title: "Reflect",
      text: "A 1-minute weekly check-in, plus a 10-minute monthly review: what grew, what dropped, what to change next.",
      screen: "Life Area",
      tint: ["meaning", "growth"] as [AreaKey, AreaKey],
      scroll: 36,
    },
  ] as { key: "balance" | "goals" | "review"; title: string; text: string; screen: string; tint: [AreaKey, AreaKey]; scroll: number }[],
  /** demo values in the floating chips; each chip is labelled as an example */
  example: "Example",
  next: { title: "Next step", item: "20-minute walk", area: "health" as AreaKey },
  trends: { title: "This week", rows: [
    { area: "health" as AreaKey, trend: "up" as const },
    { area: "people" as AreaKey, trend: "up" as const },
    { area: "career" as AreaKey, trend: "down" as const },
  ] },
};

// 4b · What changes: an illustrative month of weekly check-ins, so the page shows the good part, not only the problem
export const RESULT = {
  label: "After 4 weeks",
  title: "Small steps. A *visible* change.",
  lede: "One area gets a little attention every week, and the whole picture moves. This is what four 1-minute check-ins can look like.",
  /** under the big focus-area number: "+4 in 4 weeks" */
  inWeeks: "in 4 weeks",
  monthLabel: "The month at a glance",
  weeks: ["Week 1", "Week 2", "Week 3", "Week 4"],
  /** the area that got the weekly next step; its score per week, then the Life Balance score per week */
  focus: "health" as AreaKey,
  focusScores: [3, 4, 6, 7],
  balance: [4.7, 5.1, 5.7, 6.2],
  balanceLabel: "Life Balance score",
  /** the 6 area scores (AREA_ORDER) on the first and the last week, for the Life Area chart */
  before: { label: "Week 1", scores: [3, 5, 4, 3, 5, 8] },
  after: { label: "Week 4", scores: [7, 6, 5, 5, 6, 8] },
  stats: [
    { value: "3 to 7", label: "Health, after one 20-minute walk a day" },
    { value: "4.7 to 6.2", label: "Life Balance score" },
    { value: "4 min", label: "spent on check-ins all month" },
  ],
  note: "An illustrative example, not a promise. Your own numbers come from your check-ins.",
};

// 6
export const AREAS_SECTION = {
  label: "Six areas",
  title: "Which area are you *neglecting*?",
  media: {
    health: { src: "/images/area-health.jpg", alt: "A man running on a track at sunrise", brief: "Morning run, park", ratio: "4 / 5" },
    people: { src: "/images/area-people.jpg", alt: "Friends clinking glasses of red wine over dinner", brief: "Dinner with friends", ratio: "4 / 5" },
    career: { src: "/images/area-career.jpg", alt: "A woman working on a laptop at a wooden table", brief: "Deep work, desk", ratio: "4 / 5" },
    growth: { src: "/images/area-growth.jpg", alt: "A stack of books on a green armchair next to plants", brief: "Reading, sofa", ratio: "4 / 5" },
    hobby: { src: "/images/area-hobby.jpg", alt: "Close-up of hands playing a guitar", brief: "Hobby, hands at work", ratio: "4 / 5" },
    meaning: { src: "/images/area-meaning.jpg", alt: "A woman standing at a tall window at dusk", brief: "Reflection, window light", ratio: "4 / 5" },
    home: { src: "/images/area-home.jpg", alt: "A bright, tidy living room with plants and an orange armchair", brief: "Home, plants, order", ratio: "4 / 5" },
  } as Record<AreaKey, MediaSlot>,
};

/**
 * "One picture" block (after Problem): a big ring with the logo mark in the middle and round photos of
 * every life area scattered around it. x/y are the circle centre in % of the stage, size in % of its width.
 */
export const ORBIT = {
  label: "Six areas, one view",
  title: "Elegix brings work, health, people and everything in between into *one picture*",
  caption: "Six life areas, one balance score. See where your energy goes, and what is quietly slipping.",
  photos: [
    { area: "health", src: "/images/area-health.jpg", x: 27, y: 30, size: 7.6 },
    { area: "people", src: "/images/area-people.jpg", x: 22, y: 52, size: 7.6 },
    { area: "hobby", src: "/images/ready/hobby.jpg", x: 22, y: 76, size: 7.6 },
    { area: "growth", src: "/images/area-growth.jpg", x: 37, y: 86, size: 7.6 },
    { area: "meaning", src: "/images/ready/meaning.jpg", x: 50, y: 98, size: 7.6 },
    { area: "career", src: "/images/area-career.jpg", x: 63, y: 12, size: 7.6 },
    { area: "people", src: "/images/ready/people.jpg", x: 75, y: 22, size: 7.6 },
    { area: "hobby", src: "/images/area-hobby.jpg", x: 72, y: 46, size: 7.6 },
    { area: "hobby", src: "/images/area-home.jpg", x: 66, y: 66, size: 7.6 },
    { area: "meaning", src: "/images/area-meaning.jpg", x: 71, y: 94, size: 7.6 },
    { area: "health", src: "/images/ready/health.jpg", x: 34, y: 14, size: 6 },
    { area: "growth", src: "/images/ready/growth.jpg", x: 84, y: 70, size: 6 },
  ] as { area: AreaKey; src: string; x: number; y: number; size: number }[],
};

/** Real app screenshots: the hero phone, the How it works cards, the About hero and Ready. */
export const APP = {
  screens: [
    { label: "Home", media: { src: "/images/app/home-v2.jpg", alt: "Elegix app home screen: goals and habits counters, categories, the Life Area balance score and Why Story", brief: "App screenshot · Home", ratio: "9 / 19.5" } },
    { label: "Life Area", media: { src: "/images/app/life-area-v2.jpg", alt: "Elegix Life Area screen: a radar chart of life areas with weekly changes and a balance score out of 10", brief: "App screenshot · Life Area", ratio: "9 / 19.5" } },
    { label: "Plan", media: { src: "/images/app/plan-v2.jpg", alt: "Elegix Plan screen: a week calendar with today's habits, unchecked and completed, each tagged with its category", brief: "App screenshot · Plan", ratio: "9 / 19.5" } },
  ] as { label: string; media: MediaSlot }[],
};

// 8
export const CHECK = {
  eyebrow: "Free Life Balance Check",
  title: "Find your weakest area in *2 minutes*",
  text: "Rate your 6 life areas from 1 to 10. We'll email your Life Balance score and one first step for your lowest area. Free, and you'll get a spot on the waitlist.",
  question: "How satisfied are you with this area right now?",
  button: "Take the free check",
  result: "Your Life Balance score",
  lowest: "Your weakest area",
  done: "We'll email your score and a first step to",
  sent: "We've emailed your score and a first step to",
  /** the step-by-step check inside the modal */
  low: "Not at all",
  high: "Completely",
  back: "Back",
  next: "Next",
  finish: "See my result",
  emailTitle: "Where should we send your first step?",
  emailNote: "You'll also get a printable Wheel of Life (PDF) to check again in a month.",
  submit: "Send my first step",
  restart: "Start over",
};

// 9
export const TRUST = {
  eyebrow: "Who's behind it",
  title: "Why I started *Elegix*",
  founder: {
    quote: "I tried every planner and habit tracker. Each fixed one piece, and none answered the bigger question: how do you build a balanced life without the process itself becoming overwhelming? Elegix is my answer.",
    fallback: "Questions, ideas or your own story with burnout? Write to me directly at hello@elegix.net. I read every message.",
    storyLink: { href: "/about/stories/why-i-built-elegix", label: "Read my story" },
    name: "Edward Korytskyi",
    role: "Founder",
    /** Edward's personal profiles (LinkedIn first). They go into the Person schema as sameAs. */
    profiles: ["https://www.linkedin.com/in/korytsky"] as string[],
    /** One line of experience under the author's name in every guide. */
    experience: "Spent years trying every planner and habit tracker until keeping up with his own goals became a source of overwhelm. Writes about burnout and balance so others can spot a slipping area of life early.",
    knowsAbout: ["Work-life balance", "Burnout", "Wheel of Life", "Goal setting", "Habit building", "Life planning"],
    media: { src: "/images/founder.jpg", alt: "Edward Korytskyi, founder of Elegix, smiling in a white T-shirt in front of tropical greenery", brief: "Founder portrait · natural light · 4:5", ratio: "4 / 5" } as MediaSlot,
  },
};

/**
 * Early testers on the home page, above the founder. A quote goes up only with the person's OK.
 * The waitlist counter shows the size of the Mailgun list once it reaches `min` (lib/waitlist-count.ts);
 * below that, or without Mailgun keys, it's hidden.
 */
export const TESTERS = {
  label: "Early testers",
  title: "What people say after a few *weeks*",
  quotes: [
    {
      text: "I've had Notion and three habit trackers, and all of them told me how busy I was. Elegix was the first to show me I hadn't done a single thing for my health in a month. The weekly check-in takes a minute, and it's the only one I haven't skipped.",
      name: "Oleksandr Klimanov",
      role: "Early tester",
    },
  ] as { text: string; name: string; role: string; photo?: string }[],
  counter: { min: 50, before: "", after: "people are already on the waitlist" },
};

/** The team on /about#team. Add `photo` when a portrait arrives; until then initials show. */
export const TEAM = {
  label: "Team",
  title: "The people behind *Elegix*",
  members: [
    { name: "Edward Korytskyi", role: "Founder", photo: "/images/founder.jpg", linkedin: "https://www.linkedin.com/in/korytsky" },
    { name: "Alina Krupa", role: "CMO & Co-founder", photo: "/images/alina-krupa.jpg", linkedin: "https://www.linkedin.com/in/alinakrupa/" },
    { name: "Maksym Zhuravskyi", role: "CTO & Co-founder", photo: "/images/maksym-zhuravskyi.jpg", linkedin: "https://www.linkedin.com/in/mesiriak/" },
    { name: "Yevhenii Bohomol", role: "Co-founder", photo: "/images/yevhenii-bohomol.jpg", linkedin: "https://www.linkedin.com/in/evgeniybogomol/" },
  ] as { name: string; role: string; photo?: string; linkedin?: string; bio?: string }[],
};

/** Shared by the founder block on the home page and "Our principles" on /about. The last one (dark, with the lock) carries the privacy promise. */
export const PRINCIPLES: { title: string; text: string; dark?: boolean }[] = [
  { title: "Freedom, not burnout.", text: "Productivity should create freedom. If a planner makes you feel worse, it's the planner's fault." },
  { title: "One step, not a wall of tasks.", text: "No guilt, no fake streaks. Elegix shows the picture and one small next step." },
  { title: "An honest score.", text: "When there isn't enough data, Elegix says so instead of guessing." },
  { title: "Your data is yours.", text: "It's never sold. Analytics run only if you say yes, and you can have your data deleted any time.", dark: true },
];

// 10
export const JOIN = {
  eyebrow: "Early access",
  title: "Join before *launch*.",
  // one plain line under the title instead of a perks list
  sub: "First access, and 3 months of Premium free at launch.",
  perks: ["First access, in the order you join", "3 months of Premium free at launch", "Vote on what we build next", "Behind-the-scenes updates as it's built"],
  media: { src: "/images/join.jpg", alt: "Morning sun casting leaf shadows on a warm, weathered wall with a plant in the corner", brief: "Early access · warm, sunlit, calm · 2400×1600", ratio: "3 / 2" } as MediaSlot,
  signature: { name: "Edward Korytskyi", role: "Founder, Elegix" },
  button: "Get early access",
  note: "No payment now.",
  /** what happens after the form, under it. `nowCommunity` replaces `now` while the Telegram invite is switched on */
  after: {
    title: "What happens next",
    steps: [
      { when: "Right away", now: "A welcome email with your place on the list.", nowCommunity: "A welcome email and an invite to our private Telegram group." },
      { when: "Before launch", now: "Beta invites go out in the order people joined, plus updates as we build." },
      { when: "At launch", now: "Full access, plus 3 months of Premium free." },
    ] as { when: string; now: string; nowCommunity?: string }[],
  },
};

// 11
export const FAQ_SECTION = {
  title: "Questions before you *join*",
  text: "Didn't find your question? Write to us any time. We read every message.",
  email: "hello@elegix.net",
};

export const FAQ = [
  { q: "How is Elegix different from Todoist or Notion?", a: "They track whether you finished tasks. Elegix shows whether your life is balanced: 6 areas, one Life Balance score, a weekly check-in and a monthly review. No system to build." },
  { q: "Is the Life Balance score real or just a number?", a: "It combines your 1-minute weekly check-in, where you rate each area, with what you actually do. If there's too little data, Elegix tells you instead of guessing." },
  { q: "I've given up on every planner. Why would this one stick?", a: "You start from a ready template in 2 minutes. After that it's a 1-minute weekly check-in, plus a 10-minute monthly review. There's nothing to maintain." },
  { q: "When does it launch?", a: "We're finishing the first version. Waitlist members get in first, in the order they joined." },
  { q: "Is it free?", a: "Yes, Elegix is free to use. An optional Premium plan adds more, and its pricing will be announced before launch. Waitlist members get 3 months of Premium free." },
  { q: "Which platforms?", a: "iOS and Android, one account on all your devices." },
  { q: "What happens to my data?", a: "It's used only to run the app for you. It's never sold, and you can delete it any time." },
  { q: "What do I get for joining early?", a: "First access, 3 months of Premium free at launch and a say in what we build next." },
  { q: "What does Elegix mean?", a: "It comes from Valencian and Western Catalan, where elegix means “choose”. We picked it because Elegix is about consciously choosing how you spend your time and energy across the areas of your life." },
];

export const FOOTER = {
  caption: "Elegix",
  about: "A life balance tracker for people who want to grow at work without losing the rest of their life.",
  name: "Elegix: Valencian for “choose”.",
  email: "hello@elegix.net",
  nav: [{ href: "/about", label: "About" }, { href: "/guides", label: "Guides" }, { href: "/authors", label: "Authors" }, { href: "/blog", label: "Blog" }, { href: "/careers", label: "Careers" }, { href: "/press", label: "Press" }, { href: "/#faq", label: "FAQ" }, { href: "/#join", label: "Get early access" }],
  legal: [{ href: "/privacy", label: "Privacy policy" }, { href: "/terms", label: "Terms" }],
  socials: SOCIALS,
  wordmark: "Elegix",
};

/**
 * Emails sent by /api/waitlist through Mailgun, built in lib/email/template.ts after the Figma file
 * "[DS] Foundation Elegix" → Email Template → Welcome eng. {score} and {area} are filled in per person.
 */
export const EMAIL = {
  tagline: ["Design a life", "you're proud of"],
  welcome: {
    subject: "You're on the Elegix waitlist",
    title: "You're in. Let's bring your whole life back into balance.",
    subtitle: "You're on the Elegix waitlist. We'll email you the moment your spot opens.",
    gridTitle: "With Elegix, you'll:",
    grid: [
      { icon: "chart.png", text: "See all 6 areas of your life on one screen" },
      { icon: "battery.png", text: "Notice what's slipping before it turns into burnout" },
      { icon: "timer.png", text: "Have time to rest, not just work" },
      { icon: "box.png", text: "Turn big goals into small daily steps, without guilt" },
    ],
    button: { label: "Take the free Life Balance Check", href: "https://www.elegix.net/#check" },
    reply: "Which area of your life do you want to work on first? Just hit reply, I read every answer.",
  },
  check: {
    subject: "Your Life Balance score: {score}/10",
    title: "Your Life Balance score: {score}/10",
    subtitle: "Your lowest area right now is {area}. That's not a failure. It's the best place to start.",
    areasTitle: "Your 6 life areas",
    stepTitle: "Your first step for {area}",
    button: { label: "See how Elegix works", href: "https://www.elegix.net/#how" },
    reply: "Want to talk through your result? Just hit reply, I read every answer.",
    /** the lead magnet: the printable Wheel of Life from the guides */
    pdf: {
      title: "Your printable Wheel of Life",
      text: "Print it, colour in your scores and check again in a month. Seeing the change on paper keeps the weak area in view.",
      button: { label: "Download the PDF", href: "https://www.elegix.net/downloads/wheel-of-life-template.pdf" },
    },
  },
  /** the burnout test's result email (/tools/burnout-test); {n} is the number of signs ticked */
  burnout: {
    subject: "Your burnout test: {n} out of 60",
    title: "Your burnout test: {n} out of 60",
    bands: {
      few: "Low. Few signs of burnout right now. Keep an eye on them with a short weekly check-in.",
      several: "Moderate. Several signs show up regularly. This week, make them visible and protect your sleep.",
      many: "High. Many signs show up often. Please take this seriously and talk to a doctor or a mental health professional.",
    },
    strongest: "Your strongest signals were in {area}.",
    areas: { body: "body and energy", mind: "mind and work", life: "life and people" },
    stepsTitle: "Three steps for this week",
    steps: [
      "Write down the statements you rated 4 or 5. Seeing them on paper makes it easier to talk about them and to notice when they change.",
      "Protect your sleep first: a fixed wake-up time, and bed 7.5 to 8 hours before it.",
      "Drop one thing this week: one meeting, one commitment, one evening task.",
    ],
    note: "This is a self-check, not a diagnosis. If you feel hopeless or can't get through the day, please talk to a doctor or a mental health professional now.",
    button: { label: "Check your 6 areas of life", href: "https://www.elegix.net/tools/wheel-of-life-calculator" },
    reply: "Want to talk about your result? Just hit reply, I read every answer.",
  },
  belief: { title: "At Elegix, we believe", text: "A good life isn't the most productive one. It's a balanced one." },
  wait: { title: "While you wait", name: "Edward Korytskyi, Founder", note: "Coming soon to iOS & Android" },
  footer: {
    sent: "This email was sent to {email} because you joined the Elegix waitlist. If you'd rather not receive these emails, you can",
    unsubscribe: "unsubscribe",
    copyright: "© 2026 Elegix",
  },
  firstSteps: {
    health: "Pick one evening this week and be in bed 30 minutes earlier. Just one.",
    people: "Message one person you've been meaning to call and put a time in the calendar.",
    career: "Write down where you want work to take you in a year, then check if this week moved you closer.",
    growth: "Choose one book or course and give it 15 minutes, three times this week.",
    hobby: "Block one hour this weekend for something you do just for fun, with no goal attached.",
    meaning: "Take 5 quiet minutes tonight, no phone, and write down what mattered most to you today.",
  } as Record<AreaKey, string>,
};

/** The founder story (shown on /about#story), in Edward's words: one quote, one signature, two facts beside his photo, then the takeaway. */
export const STORY = {
  label: "Our story",
  title: "Why I created Elegix",
  quote: "At 20 I worked 20 hours a day and nearly lost my health. *Elegix* is the app I badly needed back then.",
  /** two facts from the story, floating beside the founder photo */
  facts: [
    { value: "48 kg", text: "my weight at 20 (106 lb)" },
    { value: "5 days", text: "without sleep, once" },
  ],
  takeaway: "You don't have to make it to everything, only to *what's yours*.",
  text: "I got my life back by doing less, not more. Elegix shows which of the 6 areas of your life is slipping, before it costs you what it cost me.",
  more: { href: "/about/stories/why-i-built-elegix", label: "Read the full story" },
  cta: "Get early access",
};

/** The About page (/about): what Elegix is, how it works and who's behind it. */
export const ABOUT_PAGE = {
  meta: {
    title: "What is Elegix? About the life balance tracker and team",
    description: "Elegix is a life balance tracker: goals, habits and tasks across 6 life areas, one Life Balance score and a 1-minute weekly check-in. Meet the team.",
  },
  hero: {
    label: "What is Elegix",
    title: "Built for a *balanced* life, not a busier one",
    media: { src: "/images/about-hero.jpg", alt: "A man sitting on a cliff edge, looking out over misty mountains at dawn", brief: "About hero · calm person outdoors · 2400×1600", ratio: "3 / 2" } as MediaSlot,
    lede: "Elegix is a life balance tracker. It links your goals, habits and tasks to 6 life areas and shows, in one Life Balance score, which part of your life needs you next.",
    /** one line under the lede: who is behind it */
    who: "A team of 4 from Lutsk, Ukraine, building it in public.",
    mission: { label: "Our mission", text: "To help people build a life they're *proud of*, one *small step* at a time. Not by doing more, but by seeing *all six areas* at once." },
    strip: [
      { src: "/images/area-people.jpg", alt: "Friends clinking glasses of red wine over dinner" },
      { src: "/images/area-meaning.jpg", alt: "A woman standing at a tall window at dusk" },
      { src: "/images/how-areas.jpg", alt: "Friends laughing while making pizza together in a kitchen" },
      { src: "/images/area-home.jpg", alt: "A bright, tidy living room with plants and an orange armchair" },
      { src: "/images/area-career.jpg", alt: "A woman working on a laptop at a wooden table" },
    ],
    cta: "Get early access",
  },
  audience: {
    label: "Who it's for",
    title: "Who is *Elegix* for?",
    lede: "For anyone who's good at getting things done and tired of everything else quietly slipping.",
    items: [
      { title: "For people crushing it at work", quote: "“My career is growing. My gym bag hasn't moved in three weeks.”", text: "Sleep, friends and hobbies keep getting pushed to “later”. Elegix shows the trade-off before it turns into burnout.", src: "/images/area-career.jpg", alt: "A woman working on a laptop at a wooden table" },
      { title: "For those who've tried every planner", quote: "“I've built five Notion systems. None of them lasted a month.”", text: "Each app solved one problem. Elegix gives you one framework for all of it, ready from day one.", src: "/images/how-next.jpg", alt: "A notebook, pen and laptop on a wooden desk" },
      { title: "For anyone who wants to feel in control again", quote: "“Too many goals, too many apps. I don't know where to start.”", text: "Elegix brings them into one calm place and shows you the next small step.", src: "/images/area-meaning.jpg", alt: "A woman standing at a tall window at dusk" },
    ],
  },
  /** How Elegix works: the wheel, three steps and the rhythm in one block (replaces the 6 area photos, the rhythm and the idea blocks) */
  how: {
    label: "How it works",
    title: "Built on the *Wheel of Life*. Used every week.",
    lede: "The Wheel of Life is a classic coaching exercise: rate each area of your life and the gaps become obvious. People do it once and forget it. Elegix turns it into a habit, linked to your real goals, habits and tasks.",
    wheel: { label: "A wheel of life with 6 areas", balance: "Life Balance", last: "Last week", now: "This week", scores: [7, 6, 5, 6, 7, 8], prev: [6, 6, 3, 7, 6, 8] },
    steps: [
      { title: "See", text: "One Life Balance score and 6 area scores show which part of your life needs you." },
      { title: "Act", text: "Every goal, habit and task belongs to an area, with your “why” next to it and one next step." },
      { title: "Reflect", text: "See what grew and what dropped, and choose the one area to focus on next." },
    ],
    rhythm: [
      { time: "1 min", title: "Weekly check-in", text: "Rate each area from 1 to 10." },
      { time: "10 min", title: "Monthly review", text: "What grew, what dropped, what to change." },
    ],
  },
  /** Where we are: the road to launch, with the current stage marked */
  stage: {
    label: "Where we are",
    title: "Building the *first version*",
    lede: "Elegix is in development. Waitlist members get in first, in the order they joined.",
    now: "We're here",
    steps: [
      { title: "The idea", text: "Years of planners that fixed one piece and missed the whole picture." },
      { title: "Design and prototype", text: "The 6 areas, the Life Balance score and the weekly check-in, tested on ourselves." },
      { title: "First version", text: "Building the iOS and Android app and sharing every step in public.", current: true },
      { title: "Early access", text: "Waitlist members get in first, with 3 months of Premium free." },
      { title: "Public launch", text: "Elegix on the App Store and Google Play." },
    ] as { title: string; text: string; current?: boolean }[],
  },
  /** small facts next to the team */
  teamFacts: ["Lutsk, Ukraine", "4-day work week", "Building in public"],
  /** full-bleed photo behind the pricing and name block */
  photo: { src: "/images/how-score.jpg", alt: "A person walking along a waterfront path at sunset", brief: "Calm walk at sunset · full-bleed", ratio: "3 / 2" } as MediaSlot,
  pricing: {
    label: "Pricing",
    title: "Free to use. *Premium* if you want more.",
    text: "Elegix is free to download and use. An optional Premium plan adds more, and its pricing will be announced before launch. Waitlist members get 3 months of Premium free.",
  },
  name: {
    label: "Why the name",
    title: "Why “Elegix”?",
    text: ["In Valencian and Western Catalan, ", "elegix", " means “choose”, and also “she chooses”. That’s the whole idea behind the app: a balanced life isn’t something you find. It’s something you choose, one week at a time."],
    /** the word "choose" in other languages, cycling before it lands on elegix */
    words: [
      { word: "обирай", lang: "uk" }, { word: "elige", lang: "es" },
      { word: "choisis", lang: "fr" }, { word: "wähle", lang: "de" }, { word: "scegli", lang: "it" }, { word: "elegix", lang: "ca-valencia" },
    ],
    /** shown after the cycling word: elegix = “choose” */
    meaning: "“choose”",
  },
  /** questions about the company (the product questions are on the home page) */
  faq: {
    title: "Questions about *us*",
    items: [
      { q: "Who is behind Elegix?", a: "Four people: Edward Korytskyi (founder), Alina Krupa (CMO and co-founder), Maksym Zhuravskyi (CTO and co-founder) and Yevhenii Bohomol (co-founder). Elegix is registered in Ukraine as an individual entrepreneur (FOP) business in Edward's name." },
      { q: "Where are you based?", a: "In Lutsk, Ukraine. We work as a small remote team, four days a week." },
      { q: "What stage is Elegix at?", a: "We're building the first version of the iOS and Android app. Waitlist members get in first, in the order they joined." },
      { q: "How do I get early access?", a: "Join the waitlist with your email. Early members also get 3 months of Premium free at launch." },
      { q: "What do you do with my data?", a: "Only what's needed to run the app for you. It's never sold, analytics run only if you agree, and you can have your data deleted any time. The details are in our Privacy Policy." },
      { q: "How can I contact you?", a: "Email hello@elegix.net. Edward reads every message, and we usually reply within a couple of days." },
    ],
  },
  story: { label: "Our story", id: "story" },
  beliefs: { label: "What we believe", title: "Our *principles*" },
  publicBuild: { title: "Built in public", text: "Elegix is in development and we share every step. Follow along:" },
  cta: { title: "Ready to see your *whole* life?", text: "Join the waitlist and get early access, 3 months of Premium free and a say in what we build next." },
};

/** Closing "Ready when you are": the app in the middle, one everyday object per life area around it. */
export const READY = {
  label: "Get started",
  title: "Ready when *you* are",
  lede: "A good life isn't the most productive one. It's a ==balanced== one.",
  cta: "Get early access",
  objects: [
    { area: "health" as AreaKey, src: "/images/ready/health.jpg", alt: "A water bottle with fresh mint" },
    { area: "growth" as AreaKey, src: "/images/ready/growth.jpg", alt: "A notebook with a pen" },
    { area: "people" as AreaKey, src: "/images/ready/people.jpg", alt: "Two cups of coffee on a wooden tray, seen from above" },
    { area: "meaning" as AreaKey, src: "/images/ready/meaning.jpg", alt: "Two candles in glass holders" },
    { area: "hobby" as AreaKey, src: "/images/ready/hobby.jpg", alt: "A pair of over-ear headphones" },
    { area: "career" as AreaKey, src: "/images/ready/career.jpg", alt: "A laptop on a desk" },
  ],
};

/** Careers (/careers): honest for an early team. No listings until there are real roles. */
export const CAREERS = {
  meta: {
    title: "Careers at Elegix: work on a life balance app, 4-day week",
    description: "Careers at Elegix, the life balance app. A small early-stage team with a 4-day week. No open roles yet, but we'd like to hear from you.",
  },
  label: "Careers",
  h1Prefix: "Careers at Elegix",
  title: "Help build a *calmer* way to live",
  lede: "Elegix helps people see all 6 areas of their life and grow without burning out. We're a small, early-stage team, building it in public.",
  media: { src: "/images/area-career.jpg", alt: "A woman working on a laptop at a wooden table", brief: "Careers hero", ratio: "3 / 2" } as MediaSlot,
  cta: "Introduce yourself",
  statement: {
    label: "Why we build it",
    text: "Most apps reward people for doing more. We're building one that shows what doing more is *costing* them, and helps them *grow* without *burning out*.",
    strip: [
      { src: "/images/ready/growth.jpg", alt: "A handwritten notebook page with a pen" },
      { src: "/images/ready/career.jpg", alt: "A laptop on a desk next to a small model motorbike" },
      { src: "/images/how-areas.jpg", alt: "Friends laughing while making pizza together in a kitchen" },
      { src: "/images/ready/people.jpg", alt: "Two cups of coffee on a wooden tray" },
      { src: "/images/ready/health.jpg", alt: "A glass water bottle on a table by an open window" },
    ],
  },
  how: {
    label: "Our culture",
    title: "What it's like to build *Elegix*",
    lede: "We're building a product against burnout, so the way we work has to match it.",
    items: [
      { title: "Calm over hustle", text: "We're building a product against burnout, so we try not to run on it ourselves: clear priorities and one next step.", src: "/images/ready/meaning.jpg", alt: "Two candles glowing on a wooden table" },
      { title: "Built in public", text: "We share progress and decisions openly, with our early members and on our socials.", src: "/images/how-next.jpg", alt: "A notebook, pen and laptop on a wooden desk" },
      { title: "Small team, real ownership", text: "Everyone works close to the product and to the people who use it.", src: "/images/ready/people.jpg", alt: "Two cups of coffee on a wooden tray" },
      { title: "A 4-day week", text: "We work four days a week, with Wednesday off. Nobody goes more than two days without a break.", src: "/images/how-score.jpg", alt: "A person walking along a waterfront path at sunset" },
    ],
  },
  product: {
    label: "What you'd work on",
    title: "A life balance tracker for *iOS and Android*",
    text: "Elegix links goals, habits and tasks to 6 life areas: Health, Relationships, Spirituality, Leisure, Personal Growth and Finance & Career. One Life Balance score shows which part of life needs attention next.",
    points: [
      "One Life Balance score and 6 area scores",
      "Goals, habits and tasks linked to an area and a “why”",
      "A 1-minute weekly check-in and a 10-minute monthly review",
      "Free to use, with an optional Premium plan",
    ],
    link: { href: "/about", label: "More about Elegix" },
  },
  faq: {
    title: "Questions about *working* with us",
    items: [
      { q: "Is Elegix hiring right now?", a: "Not for specific roles yet. We're a small, early-stage team. When a role opens, we'll post it on this page and on our socials first." },
      { q: "How can I get in touch about a job?", a: "Email hello@elegix.net with the subject “Careers”. Tell us what you do, what you'd like to work on and why this problem matters to you. A link to your work helps." },
      { q: "What does the Elegix team work on?", a: "A life balance tracker for iOS and Android. It links goals, habits and tasks to 6 life areas and shows, in one Life Balance score, which part of your life needs you next." },
      { q: "What is the work week like?", a: "We work four days a week, with Wednesday off, so nobody goes more than two days without a break. We try to keep clear priorities and one next step, the same way the app does." },
      { q: "Who is on the team?", a: "Edward Korytskyi (founder), Alina Krupa (CMO and co-founder), Maksym Zhuravskyi (CTO and co-founder) and Yevhenii Bohomol (co-founder). You can meet the team on the About page." },
    ],
  },
  open: {
    title: "No open roles *right now*",
    text: "We're not hiring for specific roles yet. If Elegix feels like your kind of problem, introduce yourself: tell us what you do and what you'd like to work on.",
    button: "Introduce yourself",
    email: "hello@elegix.net",
    subject: "Careers",
    team: { href: "/about#team", label: "Meet the team" },
  },
};


/**
 * /press: the press kit for journalists. Facts, descriptions and quotes here must stay true:
 * no invented numbers (see brand-words/elegix-media-hooks "Чего не делать").
 * Files live in public/press/ and public/images/; the ZIP is rebuilt by scripts/press-kit.mjs.
 */
export const PRESS = {
  meta: { title: "Elegix press kit: logos, photos, facts and app screenshots", description: "Elegix logos, team photos, app screenshots, key facts and ready-to-use descriptions for journalists. Free to use in stories about Elegix." },
  label: "Press",
  title: "Elegix *press kit*",
  lede: "Logos, photos, facts and ready-made descriptions of Elegix. Use anything on this page in a story about us. Need an interview, a comment or something that isn't here? Write to us.",
  download: { label: "Download press kit (ZIP)", href: "/press/elegix-press-kit.zip" },
  contact: { label: "Contact the press team", email: "hello@elegix.net", subject: "Press enquiry" },
  facts: {
    label: "Key facts",
    title: "Elegix in *one minute*",
    items: [
      { k: "What it is", v: "A life balance tracker app" },
      { k: "What it does", v: "Shows which of 6 life areas is slipping, before it turns into burnout" },
      { k: "Stage", v: "In development, waitlist open" },
      { k: "Platforms", v: "iOS and Android" },
      { k: "Pricing", v: "Free, with an optional Premium plan" },
      { k: "Founder", v: "Edward Korytskyi" },
      { k: "Team", v: "Lutsk, Ukraine" },
      { k: "The name", v: "Valencian for “choose”" },
    ],
  },
  about: {
    label: "Descriptions",
    title: "Describe us in *your length*",
    lede: "Copy whichever fits your piece. They all say the same thing, just at different lengths.",
    copy: "Copy",
    copied: "Copied",
    items: [
      { label: "One line", text: "Elegix is a life balance tracker app that shows which of your 6 life areas is slipping, before it turns into burnout." },
      { label: "About 50 words", text: "Elegix is a life balance tracker for ambitious people who want to grow at work without losing the rest of their life. It brings goals, habits and tasks together across 6 life areas and shows which one needs attention next. The name is Valencian for “choose”. Elegix is coming to iOS and Android." },
      { label: "About 150 words", text: "Elegix is a life balance tracker for people who want to grow at work without losing the rest of their life. Most planners fix one piece: a to-do list, a habit streak, a goal. Elegix looks at the whole picture. It brings goals, habits and tasks together across 6 life areas: health, relationships, spirituality, leisure, personal growth, and finance and career. A one-minute weekly check-in and a 10-minute monthly review show what grew, what dropped and which area to focus on next, before a slipping area turns into burnout.\n\nThe name comes from Valencian and Western Catalan, where elegix means “choose”: a balanced life isn't something you find, it's something you choose, one week at a time. Elegix was founded by Edward Korytskyi and is built by a small team from Lutsk, Ukraine. The app is in development for iOS and Android, free to use with an optional Premium plan, and the waitlist is open at elegix.net." },
    ],
  },
  logos: {
    label: "Logo",
    title: "Logo and *logomark*",
    lede: "Green, dark green or dark on light backgrounds; light green or white on dark ones. Please don't recolour, stretch or add effects to the logo.",
    items: [
      { name: "Logo, green", file: "elegix-logo-green", ground: "light" },
      { name: "Logo, dark green", file: "elegix-logo-dark-green", ground: "light" },
      { name: "Logo, dark", file: "elegix-logo-dark", ground: "light" },
      { name: "Logo, light green", file: "elegix-logo-light-green", ground: "dark" },
      { name: "Logo, white", file: "elegix-logo-white", ground: "dark" },
      { name: "Logomark, green", file: "elegix-mark-green", ground: "light" },
      { name: "Logomark, dark green", file: "elegix-mark-dark-green", ground: "light" },
      { name: "Logomark, dark", file: "elegix-mark-dark", ground: "light" },
      { name: "Logomark, light green", file: "elegix-mark-light-green", ground: "dark" },
      { name: "Logomark, white", file: "elegix-mark-white", ground: "dark" },
    ] as { name: string; file: string; ground: "light" | "dark" }[],
    colours: [{ name: "Green", hex: "#009A44" }, { name: "Dark green", hex: "#1A251E" }, { name: "Dark", hex: "#121212" }, { name: "Light green", hex: "#D5F45E" }, { name: "White", hex: "#FFFFFF" }],
  },
  concept: {
    label: "Logo story",
    title: "Wind + water = *E*",
    lede: "The logomark joins two elements in one letter. Wind stands for freedom, water for life. Together they draw the E of Elegix.",
    parts: [{ word: "Wind", meaning: "Freedom" }, { word: "Water", meaning: "Life" }, { word: "E", meaning: "Elegix" }],
    download: { label: "Download the logo concept (PNG)", href: "/press/elegix-logo-concept.png" },
  },
  photos: {
    label: "Team",
    title: "The *co-founders*",
    lede: "Portraits of the people building Elegix.",
    download: "Download",
    team: [
      { name: "Edward Korytskyi", role: "Founder", src: "/images/founder.jpg" },
      { name: "Alina Krupa", role: "CMO & Co-founder", src: "/images/alina-krupa.jpg" },
      { name: "Maksym Zhuravskyi", role: "CTO & Co-founder", src: "/images/maksym-zhuravskyi.jpg" },
      { name: "Yevhenii Bohomol", role: "Co-founder", src: "/images/yevhenii-bohomol.jpg" },
    ],
  },
  screens: {
    label: "App",
    title: "Real *screens*",
    lede: "Screenshots from the current build of the app, at full phone resolution.",
    items: [
      { name: "Home screen", text: "Goals, habits, categories and the Life Area score in one place.", src: "/press/elegix-app-home.jpg" },
      { name: "Life Area screen", text: "The 6 life areas on a radar chart, with this week against last and the Balance score.", src: "/press/elegix-app-life-area.jpg" },
      { name: "Plan screen", text: "The week's habits and tasks, checked off day by day.", src: "/press/elegix-app-plan.jpg" },
    ],
  },
  quotes: {
    label: "Quotes",
    title: "In *their words*",
    items: [
      { text: "At 20 I worked 20 hours a day and nearly lost my health. Elegix is the app I badly needed back then.", name: "Edward Korytskyi", role: "Founder of Elegix" },
      { text: "A balanced life isn't something you find. It's something you choose, one week at a time. That's why the app is called Elegix: it means “choose”.", name: "Edward Korytskyi", role: "Founder of Elegix" },
      { text: "Years at C-level taught me to measure everything. Everything except my own life.", name: "Alina Krupa", role: "CMO and Co-founder of Elegix" },
    ],
  },
  stories: {
    label: "Background",
    title: "The *stories* behind it",
    links: [
      { href: "/about/stories/why-i-built-elegix", label: "Edward's story: why he built Elegix" },
      { href: "/about/stories/alina-krupa", label: "Alina's story: why she co-founded Elegix" },
      { href: "/about", label: "About Elegix and the team" },
    ],
  },
  cta: { title: "Writing about *balance or burnout*?", text: "We're happy to give a comment, share what we see in our free Life Balance Check, or set up an interview with the founders." },
};
