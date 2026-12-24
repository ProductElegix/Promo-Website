/**
 * "Elegix for…" pages: one page per search that means "I want an app for this" (wheel of life app,
 * work-life balance app…). Each lives at a plain path (/wheel-of-life-app) and is listed in the footer.
 * English copy here, Ukrainian in lib/uk/app-landings.ts under the same slugs. Paths in [words](/path)
 * links and in `read` are English paths: the Lang link adds /uk on Ukrainian pages.
 *
 * Only promise what the app does today (see HOW and FAQ in lib/content.ts): 6 areas, one Life Balance score,
 * goals linked to habits and tasks, a 1-minute weekly check-in, a 10-minute monthly review, one next step.
 */

export type AppLanding = {
  slug: string;
  /** short name: footer link and breadcrumb */
  label: string;
  /** <title> and Open Graph title (the layout adds " · Elegix") */
  title: string;
  description: string;
  /** the page heading; *word* is the accent */
  h1: string;
  lede: string;
  /** "This is for you if you want to…": 6 points */
  forYou: { title: string; text: string }[];
  /** how it works for this need: 3 steps */
  steps: { title: string; text: string }[];
  /** what a week looks like: 3 moments */
  week: { when: string; title: string; text: string }[];
  /** guides and tools to read next */
  read: { href: string; label: string }[];
  faq: { q: string; a: string }[];
  /** the early access block at the end; *word* is the accent */
  cta: { title: string; text: string };
};

export type AppLandingText = Omit<AppLanding, "slug">;

/** Footer and page order. */
export const APP_LANDING_SLUGS = [
  "wheel-of-life-app",
  "life-balance-app",
  "work-life-balance-app",
  "burnout-prevention-app",
  "goal-setting-app",
  "habit-tracker-app",
  "life-planner-app",
  "weekly-review-app",
] as const;

export type AppLandingSlug = (typeof APP_LANDING_SLUGS)[number];

const LAUNCH = "We're finishing the first version for iOS and Android. People on the early access list get in first, in the order they joined.";
const FREE = "Yes. Elegix is free to use. An optional Premium plan adds more, and people on the early access list get 3 months of Premium free at launch.";

export const APP_LANDINGS_EN: Record<AppLandingSlug, AppLandingText> = {
  "wheel-of-life-app": {
    label: "Wheel of Life app",
    title: "Wheel of Life app: rate your 6 life areas every week",
    description: "Elegix turns the Wheel of Life into an app: rate 6 life areas in a 1-minute weekly check-in, see one Life Balance score and get one next step for your lowest area.",
    h1: "The Wheel of Life app you actually *come back to*",
    lede: "A paper wheel shows where you stand once. Elegix keeps the same 6 areas in view every week, so you see what is slipping long before it turns into burnout.",
    forYou: [
      { title: "See your whole life on one radar", text: "Health, Relationships, Spirituality, Leisure, Personal Growth and Finance & Career in one picture." },
      { title: "Stop redrawing the wheel by hand", text: "Rate each area from 1 to 10 in about a minute, and the radar draws itself." },
      { title: "Catch a drop while it's still small", text: "Week-over-week changes show which area fell, and for how long." },
      { title: "Turn a low score into one action", text: "The area that needs you most gets one small next step, not a list of twenty." },
      { title: "Tie goals to the area they serve", text: "Every goal, habit and task belongs to one of the 6 areas, so the wheel reflects what you do, not only how you feel." },
      { title: "Look back on a month, not just a day", text: "A 10-minute monthly review puts your weeks side by side: what grew, what dropped, what to change." },
    ],
    steps: [
      { title: "Rate your 6 areas", text: "One question per area, on a scale from 1 to 10. It takes about a minute." },
      { title: "Read your wheel", text: "One Life Balance score out of 10 and a radar with the shape of your week." },
      { title: "Pick one area", text: "Elegix suggests one next step for the area that needs you most. Take it, or choose your own." },
    ],
    week: [
      { when: "Sunday evening", title: "The check-in", text: "One minute to rate the 6 areas. The wheel updates and shows what changed since last week." },
      { when: "During the week", title: "One small step", text: "A 20-minute walk, a call to a friend. The step for your lowest area sits next to your habits and tasks." },
      { when: "End of the month", title: "The monthly review", text: "Ten minutes with your month on one screen, then one decision about what to change next." },
    ],
    read: [
      { href: "/guides/wheel-of-life", label: "The Wheel of Life: how to fill it in and what to do with your score" },
      { href: "/tools/wheel-of-life-calculator", label: "Free Wheel of Life calculator" },
      { href: "/best-life-balance-apps", label: "The best life balance apps, compared honestly" },
    ],
    faq: [
      { q: "What is a Wheel of Life app?", a: "It's the coaching exercise in app form: you rate the main areas of your life from 1 to 10 and see the scores as a wheel. Elegix asks you to do it every week, so you get a trend instead of a single snapshot." },
      { q: "Why does Elegix use 6 areas and not 8?", a: "Fewer areas means a faster check-in and less overlap between them. We explain the choice in [Areas of life: why 6 and not 8 or 12](/guides/areas-of-life)." },
      { q: "Can I still use a paper wheel?", a: "Yes. There's a free [online calculator with a printable template](/tools/wheel-of-life-calculator). Many people start on paper and move to the app when they want to see the trend week by week." },
      { q: "Is the Elegix Wheel of Life app free?", a: FREE },
      { q: "When can I download it?", a: LAUNCH },
    ],
    cta: { title: "Your wheel, *every week*.", text: "Join the early access list. First access, and 3 months of Premium free at launch." },
  },

  "life-balance-app": {
    label: "Life balance app",
    title: "Life balance app: one score for all 6 areas of your life",
    description: "Elegix is a life balance app that tracks goals, habits and tasks across 6 life areas and shows which part of your life you're neglecting, with one Life Balance score.",
    h1: "A life balance app that shows what you're *neglecting*",
    lede: "Most apps count what you got done. Elegix looks at where your time and energy went across 6 areas of life, and tells you which one has been quietly left behind.",
    forYou: [
      { title: "Know if your life is balanced, not just busy", text: "One Life Balance score out of 10, built from your check-ins and what you actually do." },
      { title: "See which area is slipping", text: "A radar of 6 areas shows the weak spot at a glance, with week-over-week changes." },
      { title: "Stop juggling five apps", text: "Goals, habits and tasks live in one place, each tied to the area of life it serves." },
      { title: "Get one next step, not a wall of tasks", text: "Elegix picks the area that needs you most and suggests one small thing to do this week." },
      { title: "Keep your why in sight", text: "Every goal carries the reason you set it, so it's easier to keep going on a tired day." },
      { title: "Spend minutes, not evenings", text: "Setup from a ready template in 2 minutes, a 1-minute weekly check-in, a 10-minute monthly review." },
    ],
    steps: [
      { title: "Start from a template", text: "The 6 areas are ready. Add a goal or a habit where it matters to you, or skip it for now." },
      { title: "Check in once a week", text: "Rate each area from 1 to 10. Elegix combines it with what you did and gives you one score." },
      { title: "Act on the weakest area", text: "One next step for the area that needs you most. Next week you see whether it moved." },
    ],
    week: [
      { when: "Monday", title: "A clear plan", text: "Your habits and tasks for the week, each tagged with its area, so you see the mix before the week fills up." },
      { when: "Midweek", title: "One step for the weak area", text: "The next step for your lowest area sits next to your work tasks, so it doesn't get pushed to someday." },
      { when: "Sunday", title: "A 1-minute check-in", text: "Rate the 6 areas and see your Life Balance score change." },
    ],
    read: [
      { href: "/guides/areas-of-life", label: "Areas of life: what they are, and why 6 and not 8 or 12" },
      { href: "/guides/how-to-choose-priorities-in-life", label: "How to choose your priorities in life" },
      { href: "/tools/wheel-of-life-calculator", label: "Free Wheel of Life calculator" },
    ],
    faq: [
      { q: "What does a life balance app do?", a: "It shows how your time and energy are spread across the main areas of your life. Elegix uses 6 areas, one Life Balance score and a weekly check-in, so you see which area you're neglecting and what to do about it." },
      { q: "Does balance mean equal time for every area?", a: "No. Balance means no area is left at zero for long. A busy work month is fine if you choose it. Elegix makes the trade-off visible so it's a choice, not an accident." },
      { q: "How is the Life Balance score calculated?", a: "It combines your weekly check-in, where you rate each area, with what you actually do: goals, habits and tasks in each area. When there's too little data, Elegix says so instead of guessing." },
      { q: "Is it free?", a: FREE },
      { q: "When does it launch?", a: LAUNCH },
    ],
    cta: { title: "See your balance *before* it slips.", text: "Join the early access list. First access, and 3 months of Premium free at launch." },
  },

  "work-life-balance-app": {
    label: "Work-life balance app",
    title: "Work-life balance app for people who love their work",
    description: "Elegix is a work-life balance app that shows what your work is costing the rest of your life: health, relationships, rest and growth, with a 1-minute weekly check-in.",
    h1: "The work-life balance app for people who *love their work*",
    lede: "You don't need to care less about work. You need to see what it's taking from the other 5 areas of your life, early enough to change something.",
    forYou: [
      { title: "See what work is costing you", text: "Finance & Career next to Health, Relationships, Leisure, Personal Growth and Spirituality, on one radar." },
      { title: "Notice the slide before burnout", text: "Week-over-week changes show when sleep, friends or rest start losing to deadlines." },
      { title: "Protect one thing outside work", text: "Pick one area to look after this week and get one small, doable step for it." },
      { title: "Keep work goals and life goals together", text: "One place for both, each tied to its area, so neither lives in a forgotten list." },
      { title: "Make trade-offs on purpose", text: "A busy launch month is fine when you choose it. Elegix shows the price so you can decide." },
      { title: "Do it in minutes", text: "A 1-minute check-in on Sunday and a 10-minute review at the end of the month." },
    ],
    steps: [
      { title: "Rate work and the rest", text: "Six areas from 1 to 10, Finance & Career included. About a minute." },
      { title: "See the gap", text: "The radar shows where work has pushed other areas down, and for how many weeks." },
      { title: "Take one thing back", text: "One next step for the area that lost the most. Small enough to fit a busy week." },
    ],
    week: [
      { when: "Monday", title: "Work and life in one plan", text: "Your work tasks and one habit outside work, side by side, so the second one doesn't vanish." },
      { when: "Wednesday", title: "The step that fits", text: "A walk at lunch, an evening without email. The next step is sized for a working week." },
      { when: "Sunday", title: "The honest check-in", text: "One minute to rate the 6 areas and see whether work took more than you planned." },
    ],
    read: [
      { href: "/guides/work-life-balance", label: "How to improve work-life balance when you love your work" },
      { href: "/tools#hours-calculator", label: "Free hours calculator: what's left after work and sleep" },
      { href: "/guides/signs-of-burnout", label: "12 signs of burnout in high achievers" },
    ],
    faq: [
      { q: "Can an app really help with work-life balance?", a: "An app can't give you more hours. What it can do is show where your hours and energy went, early, so you can change one thing before it becomes a pattern. That's what Elegix is for." },
      { q: "Is Elegix a time tracker?", a: "No. It doesn't log your hours. You rate 6 areas once a week and add the goals, habits and tasks that matter, and Elegix shows the balance between them." },
      { q: "I love my job. Is this for me?", a: "Yes, it's built for exactly that. Loving your work is what makes it easy to let health, people and rest slide without noticing. Read more in [How to improve work-life balance when you love your work](/guides/work-life-balance)." },
      { q: "Is it free?", a: FREE },
      { q: "When does it launch?", a: LAUNCH },
    ],
    cta: { title: "Love your work. *Keep* the rest.", text: "Join the early access list. First access, and 3 months of Premium free at launch." },
  },

  "burnout-prevention-app": {
    label: "Burnout prevention app",
    title: "Burnout prevention app: spot the slipping area early",
    description: "Elegix helps prevent burnout by showing which area of your life you've been neglecting: sleep, people, rest. A 1-minute weekly check-in across 6 life areas.",
    h1: "A burnout prevention app that notices the *quiet signs*",
    lede: "Burnout rarely arrives in a day. It builds in the parts of life you stopped looking at. Elegix keeps all 6 in view, so you see the slide while it's still easy to turn around.",
    forYou: [
      { title: "Catch the early signs", text: "Sleep going first, friends you keep meaning to call, rest that turned into someday: each shows up as a dropping area." },
      { title: "See the trend, not one bad day", text: "Weekly check-ins show whether an area has been low for one week or for six." },
      { title: "Start small when you're tired", text: "One next step for the area that needs you most. No streaks to keep, no guilt for a missed day." },
      { title: "Protect sleep and health first", text: "Health sits next to work on the same radar, so it can't quietly lose every week." },
      { title: "Keep your reasons close", text: "Each goal carries your why, which helps when energy is low." },
      { title: "Look back honestly", text: "A 10-minute monthly review: what drained you, what helped, what to change next month." },
    ],
    steps: [
      { title: "Check in for one minute", text: "Rate your 6 life areas from 1 to 10 at the end of the week." },
      { title: "See what's been draining", text: "The radar shows which area has dropped, and for how long." },
      { title: "Add one thing back", text: "One small step for the lowest area, sized for a tired week." },
    ],
    week: [
      { when: "Monday", title: "One protected habit", text: "One habit outside work, like a set bedtime or a walk, on the plan next to everything else." },
      { when: "Midweek", title: "A small step, not a reset", text: "Recovery is built from small things done often. Elegix suggests one, not a new routine." },
      { when: "Sunday", title: "An early warning", text: "The check-in shows whether an area keeps falling, so you notice before your body tells you." },
    ],
    read: [
      { href: "/guides/signs-of-burnout", label: "12 signs of burnout in high achievers, and what to do first" },
      { href: "/tools/burnout-test", label: "Free burnout self-check" },
      { href: "/blog/how-i-recovered-from-burnout", label: "How I recovered from burnout" },
    ],
    faq: [
      { q: "Can an app prevent burnout?", a: "No app can promise that. What Elegix does is make the early signs visible: an area of life that keeps dropping week after week. Seeing it early gives you time to change one thing while it's still small." },
      { q: "Is Elegix a mental health or therapy app?", a: "No. Elegix is a life balance tracker, not a medical or therapy tool. If you feel exhausted most days, or the signs don't ease after rest, please talk to a doctor or a mental health professional." },
      { q: "What are the first signs of burnout?", a: "Common early signs are worse sleep, less patience, dropping things you used to enjoy and pulling away from people. We go through 12 of them, with sources, in [12 signs of burnout in high achievers](/guides/signs-of-burnout)." },
      { q: "Is it free?", a: FREE },
      { q: "When does it launch?", a: LAUNCH },
    ],
    cta: { title: "Notice it *early*.", text: "Join the early access list. First access, and 3 months of Premium free at launch." },
  },

  "goal-setting-app": {
    label: "Goal setting app",
    title: "Goal setting app for every area of your life",
    description: "Elegix is a goal setting app that links each goal to one of 6 life areas and to the daily habits and tasks that move it, so no part of your life gets left out.",
    h1: "A goal setting app for *every area* of your life",
    lede: "Most goal apps end up full of work goals. Elegix gives each goal a home in one of 6 life areas and connects it to the habits and tasks that move it, so you see which part of life has no goals at all.",
    forYou: [
      { title: "Set goals beyond work", text: "Health, Relationships, Spirituality, Leisure, Personal Growth and Finance & Career each get room for goals." },
      { title: "Break a goal into what you do daily", text: "Link each goal to habits and tasks, so it turns into something you do this week." },
      { title: "Remember why you set it", text: "Every goal keeps your why next to it, for the days the reason gets blurry." },
      { title: "See which areas have no goals", text: "The radar makes an empty area obvious, before it becomes an empty year." },
      { title: "Keep fewer goals, on purpose", text: "One next step for the area that needs you most, instead of a long list you'll abandon." },
      { title: "Review without a spreadsheet", text: "A 10-minute monthly review shows what moved and what didn't." },
    ],
    steps: [
      { title: "Pick an area", text: "Choose one of the 6 life areas and write one goal for it, with your why." },
      { title: "Link it to habits and tasks", text: "Add the small, repeatable things that move the goal. They show up in your weekly plan." },
      { title: "Check progress weekly", text: "A 1-minute check-in shows how the area is doing, not only whether boxes got ticked." },
    ],
    week: [
      { when: "Monday", title: "Goals become a plan", text: "The habits and tasks linked to your goals land in the week, tagged with their area." },
      { when: "During the week", title: "Small steps that count", text: "Each finished habit or task counts for its area, so progress is visible across life, not only at work." },
      { when: "End of the month", title: "Keep, change or drop", text: "In the monthly review you decide which goals still matter, with your why in front of you." },
    ],
    read: [
      { href: "/guides/goals-for-every-area-of-life", label: "How to set goals for every area of your life" },
      { href: "/guides/how-to-choose-priorities-in-life", label: "How to choose your priorities in life" },
      { href: "/guides/plan-next-year-by-area-of-life", label: "How to plan next year by area of life" },
    ],
    faq: [
      { q: "How is Elegix different from other goal apps?", a: "Most goal apps track progress on a list. Elegix ties every goal to one of 6 life areas and shows the balance between them, so you notice when all your goals sit in work and none in health or people." },
      { q: "How many goals should I set?", a: "Fewer than you think. One meaningful goal per area you want to work on is plenty, and it's fine to leave some areas without a goal for a while. Our guide [How to set goals for every area of your life](/guides/goals-for-every-area-of-life) walks through it." },
      { q: "Can I track habits and tasks too?", a: "Yes. Goals link to the daily habits and tasks that move them, and all of them count toward their life area." },
      { q: "Is it free?", a: FREE },
      { q: "When does it launch?", a: LAUNCH },
    ],
    cta: { title: "Goals for your *whole* life.", text: "Join the early access list. First access, and 3 months of Premium free at launch." },
  },

  "habit-tracker-app": {
    label: "Habit tracker app",
    title: "Habit tracker app that shows the bigger picture",
    description: "Elegix is a habit tracker that links every habit to one of 6 life areas, so you see not only your streaks but which part of your life your habits are building.",
    h1: "The habit tracker that shows which part of your life you're *building*",
    lede: "A streak tells you that you showed up. It doesn't tell you that all your habits are about work and none about sleep or friends. Elegix links each habit to a life area, so you see both.",
    forYou: [
      { title: "Link every habit to a life area", text: "A morning run counts for Health, a weekly call for Relationships, reading for Personal Growth." },
      { title: "See the balance of your habits", text: "The radar shows which areas your habits feed and which ones they skip." },
      { title: "Drop the streak guilt", text: "No fake streaks and no shame for a missed day. What counts is the trend over weeks." },
      { title: "Tie habits to goals", text: "Each habit can sit under a goal, with your why next to it." },
      { title: "Start with one habit", text: "Elegix suggests one small habit for the area that needs you most, not a new 10-step routine." },
      { title: "Plan the week in one place", text: "Habits and tasks share one weekly plan, each tagged with its area." },
    ],
    steps: [
      { title: "Add a habit", text: "Give it a life area and, if you like, a goal and a why." },
      { title: "Tick it off", text: "Habits show up on your daily plan. Done is done, missed is fine." },
      { title: "See what it builds", text: "Your weekly check-in shows how each area is doing, habits included." },
    ],
    week: [
      { when: "Every morning", title: "Today's habits", text: "A short list on the Plan screen, each tagged with its area." },
      { when: "Any day", title: "A missed day is just a day", text: "No guilt and no fake streaks. The weekly view shows whether the habit is still alive." },
      { when: "Sunday", title: "The bigger picture", text: "One minute to rate the 6 areas and see which habits are moving which part of life." },
    ],
    read: [
      { href: "/guides/how-to-choose-what-to-focus-on", label: "How to choose what to focus on this week" },
      { href: "/guides/goals-for-every-area-of-life", label: "How to set goals for every area of your life" },
      { href: "/guides/weekly-review", label: "The 10-minute weekly review" },
    ],
    faq: [
      { q: "Is Elegix just a habit tracker?", a: "Habits are one part. Elegix also holds goals and tasks, and puts all of them into 6 life areas with one Life Balance score and a weekly check-in." },
      { q: "What happens if I miss a day?", a: "Nothing dramatic. Elegix has no guilt and no fake streaks. The weekly and monthly views show the trend, which is what matters." },
      { q: "How many habits should I start with?", a: "One or two. Elegix suggests one small habit for the area that needs you most. You can add more once it sticks." },
      { q: "Is it free?", a: FREE },
      { q: "When does it launch?", a: LAUNCH },
    ],
    cta: { title: "Habits that build a *balanced* life.", text: "Join the early access list. First access, and 3 months of Premium free at launch." },
  },

  "life-planner-app": {
    label: "Life planner app",
    title: "Life planner app: plan your week by area of life",
    description: "Elegix is a life planner app that plans your week across 6 life areas, not only work: goals, habits and tasks in one place, with a weekly check-in and a monthly review.",
    h1: "A life planner app, not another *work planner*",
    lede: "Calendars and to-do apps plan your work beautifully. Elegix plans the rest of your life too: 6 areas, one weekly plan, and a check-in that shows whether the plan matched the life you want.",
    forYou: [
      { title: "Plan more than your job", text: "Health, Relationships, Spirituality, Leisure, Personal Growth and Finance & Career in one weekly plan." },
      { title: "Skip building a system", text: "No templates to design. The 6 areas are ready, and setup takes about 2 minutes." },
      { title: "Plan the week, see the month", text: "A weekly plan for doing, a monthly review for direction." },
      { title: "Connect plans to goals", text: "Tasks and habits link to goals, and goals to life areas, so small things add up." },
      { title: "Know what to plan next", text: "Elegix suggests one next step for the area that needs you most." },
      { title: "Make yearly plans real", text: "Big plans for the year break down into areas, then into weeks." },
    ],
    steps: [
      { title: "Set up in 2 minutes", text: "Start from the ready 6-area template. Add one goal if you have one in mind." },
      { title: "Plan the week", text: "Habits and tasks go on your weekly plan, each tagged with its area." },
      { title: "Check and adjust", text: "A 1-minute check-in on Sunday, a 10-minute review at the end of the month." },
    ],
    week: [
      { when: "Sunday", title: "Look back, then ahead", text: "Rate the 6 areas, see the score, and pick the area to look after next week." },
      { when: "Monday", title: "A balanced plan", text: "The week's habits and tasks, with at least one step for the area that needs you." },
      { when: "End of the month", title: "Direction check", text: "Ten minutes to see the month and adjust your goals." },
    ],
    read: [
      { href: "/guides/plan-next-year-by-area-of-life", label: "How to plan next year by area of life" },
      { href: "/guides/weekly-review", label: "The 10-minute weekly review" },
      { href: "/guides/goals-for-every-area-of-life", label: "How to set goals for every area of your life" },
    ],
    faq: [
      { q: "How is Elegix different from Notion or a paper planner?", a: "Notion and paper planners are blank: you build the system and keep it running. Elegix comes with 6 life areas, one Life Balance score, a weekly check-in and a monthly review ready to use, so there's nothing to maintain." },
      { q: "Does Elegix replace my calendar?", a: "No. Keep your calendar for meetings and appointments. Elegix holds your goals, habits and tasks by life area and shows the balance between them." },
      { q: "Can I plan a whole year?", a: "Yes. Set goals per area for the year and break them into habits and tasks. Our guide [How to plan next year by area of life](/guides/plan-next-year-by-area-of-life) shows how." },
      { q: "Is it free?", a: FREE },
      { q: "When does it launch?", a: LAUNCH },
    ],
    cta: { title: "Plan your *whole* life.", text: "Join the early access list. First access, and 3 months of Premium free at launch." },
  },

  "weekly-review-app": {
    label: "Weekly review app",
    title: "Weekly review app: a 1-minute check-in for your whole life",
    description: "Elegix is a weekly review app: rate 6 life areas in a 1-minute check-in, see what grew and what dropped since last week, and pick one next step. Plus a 10-minute monthly review.",
    h1: "The weekly review app that takes *one minute*",
    lede: "A weekly review is the habit that keeps everything else on track, and the first one to go when you're busy. Elegix makes it one minute long, and covers your whole life, not just your inbox.",
    forYou: [
      { title: "Actually do a weekly review", text: "One minute, six questions. Short enough to keep doing when the week was hard." },
      { title: "Review your life, not only your tasks", text: "Rate Health, Relationships, Spirituality, Leisure, Personal Growth and Finance & Career." },
      { title: "See what changed since last week", text: "Each area shows whether it went up or down, and the Life Balance score moves with it." },
      { title: "Leave with one next step", text: "The review ends with one small step for the area that needs you most." },
      { title: "Zoom out once a month", text: "A 10-minute monthly review puts your weeks side by side." },
      { title: "Skip the template", text: "No journal prompts to write or spreadsheet to keep. The questions are ready." },
    ],
    steps: [
      { title: "Answer 6 questions", text: "How satisfied are you with each area right now, from 1 to 10." },
      { title: "See the week", text: "Your radar, your score and what moved since last week." },
      { title: "Choose one thing", text: "One next step for the coming week. That's the whole review." },
    ],
    week: [
      { when: "Sunday evening", title: "One minute", text: "The weekly check-in: six ratings and a look at what changed." },
      { when: "Monday", title: "One step on the plan", text: "The step you chose sits on your weekly plan next to your habits and tasks." },
      { when: "End of the month", title: "Ten minutes", text: "The monthly review: four weeks side by side and one decision for next month." },
    ],
    read: [
      { href: "/guides/weekly-review", label: "The 10-minute weekly review that keeps your life in balance" },
      { href: "/guides/how-to-choose-what-to-focus-on", label: "How to choose what to focus on this week" },
      { href: "/tools/wheel-of-life-calculator", label: "Free Wheel of Life calculator" },
    ],
    faq: [
      { q: "What should a weekly review include?", a: "Look back at the week, notice what's slipping and choose what to focus on next. Elegix does this across 6 life areas in about a minute. For a longer paper version, see [The 10-minute weekly review](/guides/weekly-review)." },
      { q: "Is one minute really enough?", a: "For the weekly check-in, yes: it's six ratings and one choice. The deeper look happens once a month, in a 10-minute review." },
      { q: "How is it different from a journal?", a: "A journal asks you to write. The Elegix check-in asks you to rate 6 areas and choose one step, so it still happens on the weeks you have nothing left to write with." },
      { q: "Is it free?", a: FREE },
      { q: "When does it launch?", a: LAUNCH },
    ],
    cta: { title: "One minute a *week*.", text: "Join the early access list. First access, and 3 months of Premium free at launch." },
  },
};

import { APP_LANDINGS_UK } from "./uk/app-landings";
import type { Lang } from "./i18n";

export const appLanding = (lang: Lang, slug: AppLandingSlug): AppLanding => ({ slug, ...(lang === "uk" ? APP_LANDINGS_UK : APP_LANDINGS_EN)[slug] });

/** All pages in a language, in footer order. */
export const appLandingsOf = (lang: Lang): AppLanding[] => APP_LANDING_SLUGS.map((s) => appLanding(lang, s));
