/**
 * The longer, page-specific parts of the "Elegix for…" pages (lib/app-landings.ts): an explainer, a comparison,
 * three example situations and five tips. English here, Ukrainian in lib/uk/app-landings-extra.ts.
 * The situations are illustrations of how the app fits a life, not testimonials: never give them names.
 */

import type { AppLandingSlug } from "./app-landings";

export type AppLandingExtra = {
  /** a short plain-language answer to "what is a … app", for readers and search */
  explainer: { h2: string; paragraphs: string[] };
  /** the usual way of doing it vs Elegix; *word* in title and line is the accent */
  compare: { title: string; lede: string; them: string; rows: { label: string; them: string; us: string }[]; line: string };
  /** three example situations */
  scenarios: { who: string; text: string }[];
  /** five practical tips, useful with or without the app */
  tips: { h2: string; items: { title: string; text: string }[] };
};

export const APP_LANDING_EXTRAS_EN: Record<AppLandingSlug, AppLandingExtra> = {
  "wheel-of-life-app": {
    explainer: {
      h2: "What is a Wheel of Life app?",
      paragraphs: [
        "The Wheel of Life is a coaching exercise: you split life into a few big areas, rate each one from 1 to 10, and draw the scores as slices of a circle. A lopsided wheel shows at a glance where life feels thin.",
        "On paper it's a one-off snapshot. You fill it in at a workshop or on New Year's Eve, feel a little uncomfortable, and put it in a drawer. A Wheel of Life app keeps the wheel alive: you rate the same areas every week and watch the shape change.",
        "Elegix uses 6 areas: Health, Relationships, Spirituality, Leisure, Personal Growth and Finance & Career. It adds the part paper can't: your goals, habits and tasks sit inside those areas, so the wheel reflects what you do, and each week ends with one next step for the lowest slice.",
      ],
    },
    compare: {
      title: "A paper wheel shows a moment. Elegix shows the *trend*.",
      lede: "The exercise is the same. What changes is what happens after you fill it in.",
      them: "A paper wheel",
      rows: [
        { label: "How often", them: "Once, maybe twice a year", us: "Every week, in about a minute" },
        { label: "What it shows", them: "One snapshot", us: "Week-over-week changes per area" },
        { label: "What happens next", them: "It goes in a drawer", us: "One next step for the lowest area" },
        { label: "Link to your goals", them: "None", us: "Goals, habits and tasks live inside each area" },
      ],
      line: "The same wheel, *every week*.",
    },
    scenarios: [
      { who: "After a coaching session", text: "Your coach drew the wheel with you once. Elegix keeps the same 6 areas in front of you between sessions, so you arrive with a month of data instead of a guess." },
      { who: "In a busy season", text: "Work is at 9, health has slid to 4. The radar makes the gap obvious, and the next step is small enough to fit: a 20-minute walk, not a new gym plan." },
      { who: "At the start of a year", text: "You fill in the wheel in January like everyone else. The difference is that in March you can still see it, and see whether it moved." },
    ],
    tips: {
      h2: "5 tips for using the Wheel of Life every week",
      items: [
        { title: "Score fast", text: "Give each area the first number that comes to mind. Overthinking a 6 versus a 7 adds nothing." },
        { title: "Ask the same question every time", text: "\"How satisfied am I with this area right now?\" keeps scores comparable from week to week." },
        { title: "Pick one area, not three", text: "Working on the lowest slice moves the whole wheel more than spreading effort thin." },
        { title: "Make the step tiny", text: "A step you can do on your worst day this week beats a plan you'll start on Monday." },
        { title: "Look at the month, not the week", text: "One bad week is noise. Four weeks in the same direction is a pattern worth acting on." },
      ],
    },
  },

  "life-balance-app": {
    explainer: {
      h2: "What is a life balance app?",
      paragraphs: [
        "A life balance app shows how your time and energy are spread across the parts of life that matter to you, not just how many tasks you finished. It answers a different question from a to-do list: not \"did I get it done?\" but \"am I living the way I want?\"",
        "Balance doesn't mean equal hours for everything. A launch month or a newborn will tilt any life. Balance means no area quietly sits at zero for months, and that the trade-offs you make are ones you chose.",
        "Elegix measures this with 6 life areas, a 1-minute weekly check-in and one Life Balance score out of 10. It combines how you rate each area with what you actually do there, and when there's too little data it says so instead of guessing.",
      ],
    },
    compare: {
      title: "Planners count tasks. Elegix counts your *life*.",
      lede: "To-do apps and planners are great at getting things done. They just don't tell you what got left out.",
      them: "To-do and planner apps",
      rows: [
        { label: "What it tracks", them: "Tasks completed", us: "Balance across 6 life areas" },
        { label: "The question it asks", them: "Did you get it done?", us: "Are you living the way you want?" },
        { label: "Setup", them: "Build your own system", us: "Ready framework, 2-minute start" },
        { label: "What it tells you", them: "How many boxes you checked", us: "Which area is slipping, and for how long" },
      ],
      line: "Not another to-do app. One view of your *whole* life.",
    },
    scenarios: [
      { who: "The high achiever", text: "Every task closed, inbox at zero, and somehow life feels off. The radar shows why: Leisure and Relationships haven't moved in six weeks." },
      { who: "The parent of small kids", text: "There is no balance this year, and that's fine. Elegix still shows which area is at zero, so one small thing for yourself doesn't vanish completely." },
      { who: "The person starting over", text: "New city, new job. Rating 6 areas each week shows which parts of the new life are taking root and which still need a first step." },
    ],
    tips: {
      h2: "5 tips for a more balanced life, starting this week",
      items: [
        { title: "Name your areas", text: "You can't balance what you haven't named. Six areas are enough to see the whole picture without overlap." },
        { title: "Find the zero", text: "Look for the area that has had nothing for a month. That's usually where the next step pays off most." },
        { title: "Choose your trade-offs", text: "A heavy work month is fine if you decide it. Write down what you're pausing and until when." },
        { title: "Keep one anchor habit", text: "One habit outside work, like a walk or a weekly call, keeps a busy month from taking everything." },
        { title: "Check in, don't audit", text: "A 1-minute weekly look beats a 2-hour quarterly review you never get around to." },
      ],
    },
  },

  "work-life-balance-app": {
    explainer: {
      h2: "What is a work-life balance app?",
      paragraphs: [
        "A work-life balance app helps you see how work is affecting the rest of your life. Some apps do it by tracking hours. Elegix does it by tracking the other areas: health, relationships, rest, growth and meaning, right next to work.",
        "That matters most for people who like their work. When work is interesting, it's easy to give it one more evening, then another, without noticing that sleep, friends and hobbies have been paying for it.",
        "In Elegix, Finance & Career is one of 6 areas on the same radar. A 1-minute weekly check-in shows when work has pushed the others down, and one next step helps you take one thing back without quitting anything.",
      ],
    },
    compare: {
      title: "Time trackers count hours. Elegix shows the *cost*.",
      lede: "Knowing you worked 52 hours is useful. Knowing it cost you sleep and friends for six weeks is what makes you change something.",
      them: "Time trackers",
      rows: [
        { label: "What it measures", them: "Hours at work", us: "How all 6 areas of life are doing" },
        { label: "Effort", them: "Log every block of time", us: "A 1-minute check-in once a week" },
        { label: "What it shows", them: "Where your hours went", us: "What work is taking from the rest" },
        { label: "What to do next", them: "Up to you", us: "One step for the area that lost the most" },
      ],
      line: "Love your work. *Keep* the rest.",
    },
    scenarios: [
      { who: "The founder in launch month", text: "Work at 10, everything else sliding. Elegix doesn't tell you to stop. It shows the bill, so you can plan the week after launch on purpose." },
      { who: "The remote worker", text: "No commute means no clear end to the day. A set end time as a habit, and Leisure on the radar, make the line visible again." },
      { who: "The manager with a team", text: "You protect your team's evenings but not your own. The weekly check-in is a minute to notice that, before the team does." },
    ],
    tips: {
      h2: "5 tips for work-life balance when you love your work",
      items: [
        { title: "Set one end time", text: "Pick an end time for most days and keep it more often than not. Perfection isn't the goal; a default is." },
        { title: "Protect sleep first", text: "Sleep is usually the first thing work takes. Guard it and most other areas get easier." },
        { title: "Put one non-work thing in the calendar", text: "If it's not scheduled, work will fill the space. One dinner, one class, one walk." },
        { title: "Watch the trend, not the week", text: "A hard week is normal. Six hard weeks in a row is the signal to change something." },
        { title: "Decide the trade-off out loud", text: "\"This month is a work month, next month I'm back to evenings off\" is balance. Drifting there by accident isn't." },
      ],
    },
  },

  "burnout-prevention-app": {
    explainer: {
      h2: "How can an app help prevent burnout?",
      paragraphs: [
        "The World Health Organization describes burnout as the result of chronic workplace stress that hasn't been managed well. The key word is chronic: it builds over weeks and months, often while you're too busy to notice.",
        "No app can promise to prevent burnout. What an app can do is make the slow slide visible early: sleep getting worse, people you stopped seeing, rest that keeps moving to next week. Those changes are easy to miss day to day and hard to miss on a weekly chart.",
        "Elegix does this with a 1-minute weekly check-in across 6 life areas. When an area keeps dropping, you see it, and you get one small step for it. If you already feel exhausted most days, please talk to a doctor or a mental health professional: Elegix is a balance tracker, not a treatment.",
      ],
    },
    compare: {
      title: "You usually notice burnout *late*. Elegix helps you notice it early.",
      lede: "On your own, the first clear sign is often the day you can't get out of bed. A weekly look makes the earlier signs visible.",
      them: "Noticing it on your own",
      rows: [
        { label: "When you notice", them: "When something breaks", us: "When an area starts dropping" },
        { label: "What you see", them: "A vague sense that life is off", us: "Which area fell, and for how many weeks" },
        { label: "What you do", them: "A big reset, or nothing", us: "One small step for the lowest area" },
        { label: "How much effort", them: "None, until it's a lot", us: "One minute a week" },
      ],
      line: "Notice it *early*.",
    },
    scenarios: [
      { who: "The person who never stops", text: "Sleep has been at 4 for five weeks and Leisure at 2. Seeing it as a line, not a feeling, makes it harder to tell yourself it's just a busy patch." },
      { who: "The one coming back from burnout", text: "You know the signs now and don't want to miss them again. The weekly check-in is a quiet early warning that doesn't need willpower." },
      { who: "The carer", text: "Looking after someone else leaves little for you. One protected habit, tracked in Health, keeps something for yourself on the plan." },
    ],
    tips: {
      h2: "5 tips to catch burnout early",
      items: [
        { title: "Watch your sleep", text: "Worse sleep is one of the earliest and most common signs. Treat a few bad weeks as information, not weakness." },
        { title: "Notice what you stopped doing", text: "Dropping things you used to enjoy is a signal. Write down one you'd like back." },
        { title: "Check in weekly, not when it hurts", text: "A regular, short check-in catches the slide while it's still small." },
        { title: "Make recovery small and frequent", text: "A daily walk does more than a single long holiday you have to wait for." },
        { title: "Know when to get help", text: "If exhaustion doesn't lift after rest, talk to a doctor or a mental health professional. Read the [12 signs of burnout](/guides/signs-of-burnout) for more." },
      ],
    },
  },

  "goal-setting-app": {
    explainer: {
      h2: "What makes a good goal setting app?",
      paragraphs: [
        "A good goal setting app does three things: helps you choose goals that matter, turns them into something you do this week, and shows whether they're moving. Most apps are good at the middle part and leave the first and last to you.",
        "The other common gap is scope. Goals lists tend to fill up with work goals because those come with deadlines. Health, relationships and rest rarely do, so they quietly drop off the list.",
        "Elegix gives every goal a home in one of 6 life areas, links it to the habits and tasks that move it, and keeps your why next to it. The radar shows which areas have goals and which have none, so a whole part of life doesn't go a year without one.",
      ],
    },
    compare: {
      title: "Most goal apps track the list. Elegix tracks the *life* around it.",
      lede: "Ticking off milestones is useful. Seeing which parts of your life have no goals at all is what most apps miss.",
      them: "Typical goal apps",
      rows: [
        { label: "Where goals live", them: "One long list", us: "In 6 life areas" },
        { label: "Day to day", them: "Milestones and deadlines", us: "Habits and tasks linked to each goal" },
        { label: "Why it matters", them: "Easy to forget", us: "Your why stays next to the goal" },
        { label: "Blind spots", them: "Invisible", us: "Areas with no goals stand out on the radar" },
      ],
      line: "Goals for your *whole* life.",
    },
    scenarios: [
      { who: "The ambitious professional", text: "Five career goals, zero for health. Putting goals into areas made the gap obvious, and one health goal with a small weekly habit fixed it." },
      { who: "The New Year planner", text: "Big list in January, forgotten by March. Linking each goal to one habit kept two of them alive all year." },
      { who: "The person with too many goals", text: "Twelve goals felt like progress. Choosing one per area that matters right now made it possible to actually move them." },
    ],
    tips: {
      h2: "5 tips for setting goals that last",
      items: [
        { title: "Go area by area", text: "Ask what you want in each part of life, not just at work. Some areas can stay without a goal for now." },
        { title: "Write your why", text: "One sentence on why it matters. It's what keeps you going when motivation is low." },
        { title: "Attach a habit", text: "A goal without a weekly action is a wish. Link it to one small, repeatable habit." },
        { title: "Keep fewer goals", text: "One meaningful goal per area you're working on is plenty." },
        { title: "Review monthly", text: "Keep, change or drop. A goal that no longer fits is worth letting go of. See [how to set goals for every area of life](/guides/goals-for-every-area-of-life)." },
      ],
    },
  },

  "habit-tracker-app": {
    explainer: {
      h2: "What should a habit tracker show you?",
      paragraphs: [
        "Most habit trackers show one thing well: whether you did the habit today, and how long your streak is. That's motivating for a while, and painful the day the streak breaks.",
        "What a streak can't show is direction. Ten strong habits can all point at work and productivity while sleep, friends and rest get nothing. You can be very consistent and still out of balance.",
        "Elegix links every habit to one of 6 life areas, so you see both: whether you showed up, and which part of your life your habits are building. No guilt and no fake streaks: the weekly and monthly views show the trend that matters.",
      ],
    },
    compare: {
      title: "Streaks show *consistency*. Elegix shows direction too.",
      lede: "A streak says you showed up. It doesn't say what for.",
      them: "Streak-based habit trackers",
      rows: [
        { label: "What it shows", them: "Days in a row", us: "Which life areas your habits feed" },
        { label: "A missed day", them: "The streak breaks", us: "Just a day; the trend is what counts" },
        { label: "Why the habit", them: "Not part of the app", us: "Linked to a goal and your why" },
        { label: "The bigger picture", them: "A list of checkmarks", us: "A radar of 6 areas and one score" },
      ],
      line: "Habits that build a *balanced* life.",
    },
    scenarios: [
      { who: "The streak collector", text: "Fourteen habits, 200-day streaks, and burned out anyway. All fourteen were about work. Two new ones in Relationships and Leisure changed more than any streak." },
      { who: "The restarter", text: "Every broken streak used to mean quitting. Without a counter to lose, a missed Tuesday is just Tuesday." },
      { who: "The minimalist", text: "One habit per weak area, nothing more. The radar shows whether that's enough, week by week." },
    ],
    tips: {
      h2: "5 tips for habits that stick",
      items: [
        { title: "Start smaller than you think", text: "Two minutes counts. A tiny habit you keep beats a big one you drop." },
        { title: "Tie it to an existing routine", text: "After coffee, after the commute, before bed. A fixed moment does half the work." },
        { title: "Give it a reason", text: "Link each habit to a goal and a why. Habits without a reason are the first to go." },
        { title: "Check the spread", text: "Look at which areas your habits serve. If they all point one way, add one elsewhere." },
        { title: "Don't chase perfect weeks", text: "Most weeks beats every week. Judge a habit by the month, not the day." },
      ],
    },
  },

  "life-planner-app": {
    explainer: {
      h2: "What is a life planner app?",
      paragraphs: [
        "A life planner app helps you plan more than your workday. Instead of only meetings and deadlines, it holds the things that make a whole life: health, people, rest, learning and meaning.",
        "The problem with most planners is that they're blank. Notion, a bullet journal or a paper planner can hold anything, which means you have to design the system, keep it running and remember to look at it.",
        "Elegix comes ready: 6 life areas, a weekly plan of habits and tasks tagged by area, a 1-minute weekly check-in and a 10-minute monthly review. Setup takes about 2 minutes, and there's no system to maintain.",
      ],
    },
    compare: {
      title: "Blank planners need a system. Elegix *is* one.",
      lede: "Notion and paper planners can hold anything. That's exactly why they're hard to keep going.",
      them: "Notion or a paper planner",
      rows: [
        { label: "Setup", them: "Design your own templates", us: "Ready 6-area framework, 2 minutes" },
        { label: "What gets planned", them: "Whatever you remember to add", us: "Every life area, every week" },
        { label: "Keeping it going", them: "Your willpower", us: "A 1-minute weekly check-in" },
        { label: "Seeing progress", them: "Build your own dashboard", us: "One Life Balance score and a radar" },
      ],
      line: "Plan your *whole* life.",
    },
    scenarios: [
      { who: "The Notion builder", text: "Three weekends building the perfect life dashboard, two weeks using it. Elegix replaced the system with a ready one." },
      { who: "The paper planner fan", text: "Keep the paper for the day. Use Elegix for the week and the month: which areas got attention and which didn't." },
      { who: "The yearly planner", text: "Goals per area for the year, broken into habits and tasks, checked monthly. The year plan stops being a January document." },
    ],
    tips: {
      h2: "5 tips for planning your life, not just your week",
      items: [
        { title: "Plan by area", text: "Start with the areas of life, then the tasks. It keeps work from filling the whole plan." },
        { title: "Plan the week on Sunday", text: "Ten quiet minutes before the week starts beats planning on Monday morning in a rush." },
        { title: "Leave room", text: "A plan with no empty space breaks on the first surprise. Plan for about two thirds of your time." },
        { title: "Review monthly", text: "Weekly plans keep you moving; a monthly look keeps you pointed the right way." },
        { title: "Plan the year in areas", text: "One direction per area for the year is enough. See [how to plan the next year by area of life](/guides/plan-next-year-by-area-of-life)." },
      ],
    },
  },

  "weekly-review-app": {
    explainer: {
      h2: "What is a weekly review, and why use an app for it?",
      paragraphs: [
        "A weekly review is a short, regular look back at your week and ahead to the next: what went well, what slipped, and what to focus on. It's one of the most recommended habits in productivity and one of the most often skipped.",
        "It gets skipped because it's long. Classic weekly reviews take 30 to 60 minutes of journaling, inbox clearing and list updating. The first busy week, it's the first thing to go.",
        "Elegix keeps the weekly review to about a minute: rate 6 life areas, see what changed, pick one step. The deeper look moves to a 10-minute monthly review. Short enough to keep doing, and it covers your whole life, not just your tasks.",
      ],
    },
    compare: {
      title: "A long review gets *skipped*. A one-minute one gets done.",
      lede: "The best weekly review is the one you still do in a hard week.",
      them: "A classic journal review",
      rows: [
        { label: "Time", them: "30 to 60 minutes", us: "About 1 minute" },
        { label: "What you review", them: "Tasks, inbox and projects", us: "All 6 areas of life" },
        { label: "Format", them: "Blank page and prompts", us: "6 ratings and one choice" },
        { label: "Looking back", them: "Re-read old pages", us: "Week-over-week changes and a monthly review" },
      ],
      line: "One minute a *week*.",
    },
    scenarios: [
      { who: "The lapsed journaler", text: "Loved the Sunday review, until it took an hour. One minute in the app keeps the habit alive; the journal is for when there's time." },
      { who: "The team lead", text: "Work gets a weekly review at the office. The life version takes a minute on Sunday night and covers everything else." },
      { who: "The busy parent", text: "No quiet hour exists. A minute between bedtime and dishes does, and it's enough to notice what slipped." },
    ],
    tips: {
      h2: "5 tips for a weekly review you'll actually keep",
      items: [
        { title: "Same time, every week", text: "Sunday evening or Monday morning; what matters is that it's fixed." },
        { title: "Keep it short", text: "A minute you keep beats an hour you skip. Save depth for the monthly review." },
        { title: "Look at all of life", text: "Review health, people and rest, not just tasks and projects." },
        { title: "End with one choice", text: "One focus for the coming week is enough. More turns the review into a to-do list." },
        { title: "Zoom out monthly", text: "Once a month, look at four weeks side by side. Read [the 10-minute weekly review](/guides/weekly-review) for a longer version." },
      ],
    },
  },
};

import { APP_LANDING_EXTRAS_UK } from "./uk/app-landings-extra";
import type { Lang } from "./i18n";

export const appLandingExtra = (lang: Lang, slug: AppLandingSlug): AppLandingExtra => (lang === "uk" ? APP_LANDING_EXTRAS_UK : APP_LANDING_EXTRAS_EN)[slug];
