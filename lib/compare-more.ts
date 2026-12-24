/**
 * Ten more "Elegix vs …" pages, built from one short spec per app so they share a shape with /compare/notion and
 * /compare/todoist (table on top, the short answer, where each is better, using both). The page layout in
 * components/ui/SeoPage.tsx reads that shape.
 *
 * Facts about other apps (platforms, free plan) come from their own sites and store pages, checked on 2026-12-24. Prices are left out on purpose. Say what each app is good at, fairly.
 */
import type { Lang } from "@/lib/i18n";
import type { SeoPage } from "@/lib/seo-pages";

export const COMPARE_MORE_PATHS = [
  "/compare/griply",
  "/compare/ticktick",
  "/compare/things",
  "/compare/habitica",
  "/compare/habitify",
  "/compare/finch",
  "/compare/daylio",
  "/compare/fabulous",
  "/compare/sunsama",
  "/compare/obsidian",
] as const;
export type CompareMorePath = (typeof COMPARE_MORE_PATHS)[number];

type Rows = { what: string; best: string; areas: string; balance: string; checkin: string; platforms: string; price: string };
type Copy = {
  /** text after "Elegix vs Name: " in the title */
  tagline: string;
  description: string;
  /** text after "Elegix vs Name" in the h1 */
  h1: string;
  /** the first sentences of the lede; the honesty note is added after it */
  lede: string;
  rows: Rows;
  choose: [string, string];
  themBetter: string[];
  usBetter: string[];
  both: string;
  faq: { q: string; a: string };
};
type Spec = { name: string; en: Copy; uk: Copy };

const L = {
  en: {
    vs: "vs",
    label: "Compare",
    honest: "We make Elegix, so read this with that in mind. We've tried to be fair.",
    rows: { what: "What it is", best: "Best at", areas: "Life areas", balance: "Balance over time", checkin: "Check-in", platforms: "Platforms", price: "Price" } as Rows,
    us: {
      what: "A life balance tracker for 6 areas of life",
      best: "Showing which area of life is slipping",
      areas: "6, built in: every goal, habit and task belongs to one",
      balance: "One Life Balance score and a radar, week by week",
      checkin: "A 1-minute weekly check-in and a 10-minute monthly review",
      platforms: "iOS and Android",
      price: "Free; optional Premium",
    } as Rows,
    answer: "The short answer",
    themBetter: (n: string) => `Where ${n} is better`,
    usBetter: "Where Elegix is better",
    both: "Using both",
    wheel: "Not sure which area needs you most right now? The free [Wheel of Life calculator](/tools/wheel-of-life-calculator) takes 2 minutes and works with any app.",
    free: { q: "Is Elegix free?", a: "Yes. Elegix is free to use, with an optional Premium plan. Elegix is in early access for iOS and Android. People on the early access list get in first, in the order they joined, and get 3 months of Premium free at launch." },
  },
  uk: {
    vs: "чи",
    label: "Порівняння",
    honest: "Elegix робимо ми, тож читай із цим на увазі. Ми намагалися бути чесними.",
    rows: { what: "Що це", best: "Найкраще вміє", areas: "Сфери життя", balance: "Баланс у часі", checkin: "Перевірка", platforms: "Платформи", price: "Ціна" } as Rows,
    us: {
      what: "Трекер балансу життя для 6 сфер",
      best: "Показувати, яка сфера життя просідає",
      areas: "6, вбудовані: кожна ціль, звичка й задача належать до однієї",
      balance: "Одна оцінка балансу й радар, тиждень за тижнем",
      checkin: "Перевірка за 1 хвилину щотижня й 10-хвилинний підсумок місяця",
      platforms: "iOS і Android",
      price: "Безкоштовно; Premium за бажанням",
    } as Rows,
    answer: "Коротка відповідь",
    themBetter: (n: string) => `У чому ${n} кращий`,
    usBetter: "У чому Elegix кращий",
    both: "Як використовувати обидва",
    wheel: "Не знаєш, яка сфера зараз найважливіша? Безкоштовний [калькулятор колеса життя](/tools/wheel-of-life-calculator) займає 2 хвилини й підходить до будь-якого застосунку.",
    free: { q: "Elegix безкоштовний?", a: "Так. Elegix безкоштовний, із Premium за бажанням. Elegix зараз у ранньому доступі для iOS і Android. Люди зі списку раннього доступу отримують його першими, у порядку реєстрації, і 3 місяці Premium безкоштовно на старті." },
  },
};

const SPECS: Record<CompareMorePath, Spec> = {
  "/compare/griply": {
    name: "Griply",
    en: {
      tagline: "goal planner or life balance tracker?",
      description: "Elegix vs Griply: Griply is a goal-first planner, Elegix a life balance tracker for 6 areas of life. What each does best, and who each one is for.",
      h1: ": goals first or balance first?",
      lede: "Griply puts your goals front and centre, with subgoals, habits and tasks under each one. Elegix starts from how each area of your life is going and shows which one is slipping.",
      rows: { what: "A goal planner with life areas, goals, habits and tasks", best: "Breaking big goals into subgoals with deadlines", areas: "Yes, as a way to group goals", balance: "Progress charts per goal; no single score across areas", checkin: "Up to you", platforms: "iPhone, Apple Silicon Macs and Vision; a web app for other devices", price: "Free plan with limits; Premium or Lifetime" },
      choose: [
        "Choose **Griply** if your life is organised around a few big goals that you want to break into subgoals, habits and tasks, with target values and deadlines.",
        "Choose **Elegix** if you want a calm weekly picture of all 6 areas and one score that tells you which one is slipping, without a goal hierarchy to maintain.",
      ],
      themBetter: [
        "**Goal depth.** Subgoals, target values, deadlines and a timeline for each goal.",
        "**One planner.** Goals, habits and tasks in the same app, with home screen widgets.",
        "**More devices.** A web app covers phones and computers without a native app.",
        "**Pay once.** A Lifetime option if you don't want a subscription.",
      ],
      usBetter: [
        "**Balance first.** Elegix starts from how each area feels, not only from the goals you set.",
        "**One score.** Your weekly ratings and what you actually did become one Life Balance score and a radar.",
        "**Less to maintain.** 6 fixed areas and one or two goals per area keep the setup small.",
        "**A weekly rhythm built in.** A 1-minute check-in, a 10-minute monthly review and one next step.",
      ],
      both: "If you already plan big goals in Griply, keep them there and use Elegix as the weekly check on whether the rest of your life keeps up.",
      faq: { q: "Is Elegix a Griply alternative?", a: "For people who care more about balance than about goal hierarchies, yes. If you need subgoals, target values and deadlines, Griply goes deeper on goals." },
    },
    uk: {
      tagline: "планер цілей чи трекер балансу життя?",
      description: "Elegix чи Griply: Griply — планер, де цілі на першому місці, Elegix — трекер балансу для 6 сфер життя. Що кожен робить найкраще і кому він підходить.",
      h1: ": спершу цілі чи спершу баланс?",
      lede: "Griply ставить у центр твої цілі: під кожною підцілі, звички й задачі. Elegix починає з того, як почувається кожна сфера життя, і показує, яка з них просідає.",
      rows: { what: "Планер цілей зі сферами життя, цілями, звичками й задачами", best: "Розбивати великі цілі на підцілі з дедлайнами", areas: "Так, як спосіб групувати цілі", balance: "Графіки прогресу для кожної цілі; єдиної оцінки для всіх сфер немає", checkin: "На твій розсуд", platforms: "iPhone, Mac на Apple Silicon і Vision; вебзастосунок для інших пристроїв", price: "Безкоштовний план з обмеженнями; Premium або Lifetime" },
      choose: [
        "Обирай **Griply**, якщо твоє життя крутиться навколо кількох великих цілей, які хочеш розкласти на підцілі, звички й задачі з цільовими значеннями й дедлайнами.",
        "Обирай **Elegix**, якщо хочеш спокійну щотижневу картину всіх 6 сфер і одну оцінку, яка показує, що просідає, без ієрархії цілей, яку треба підтримувати.",
      ],
      themBetter: [
        "**Глибина цілей.** Підцілі, цільові значення, дедлайни й таймлайн для кожної цілі.",
        "**Один планер.** Цілі, звички й задачі в одному застосунку, з віджетами на екрані.",
        "**Більше пристроїв.** Вебзастосунок працює там, де немає нативного.",
        "**Одноразова оплата.** Є варіант Lifetime, якщо не хочеш підписки.",
      ],
      usBetter: [
        "**Спершу баланс.** Elegix починає з того, як почувається кожна сфера, а не лише з цілей.",
        "**Одна оцінка.** Щотижневі оцінки й те, що ти справді зробив, стають однією оцінкою балансу й радаром.",
        "**Менше підтримки.** 6 сталих сфер і одна-дві цілі на сферу тримають систему простою.",
        "**Вбудований ритм.** Перевірка за 1 хвилину щотижня, 10-хвилинний підсумок місяця й один наступний крок.",
      ],
      both: "Якщо ти вже плануєш великі цілі в Griply, лиши їх там, а Elegix використовуй як щотижневу перевірку, чи встигає за ними решта життя.",
      faq: { q: "Elegix — це альтернатива Griply?", a: "Для тих, кому баланс важливіший за ієрархію цілей, так. Якщо тобі потрібні підцілі, цільові значення й дедлайни, Griply глибше працює з цілями." },
    },
  },

  "/compare/ticktick": {
    name: "TickTick",
    en: {
      tagline: "to-do list or the balance of your whole life?",
      description: "Elegix vs TickTick: TickTick combines tasks, a calendar, habits and a focus timer; Elegix shows the balance of 6 areas of life. When to use which, and both.",
      h1: ": your tasks or your whole life?",
      lede: "TickTick puts tasks, a calendar, a habit tracker and a focus timer in one app. Elegix doesn't try to manage your tasks better. It shows whether the rest of your life is keeping up.",
      rows: { what: "A to-do list and calendar with habits and a focus timer", best: "Tasks, reminders and time blocking in one app", areas: "No; you organise with lists and tags", balance: "Task and focus statistics", checkin: "Up to you", platforms: "Web, desktop and mobile", price: "Free plan; Premium" },
      choose: [
        "Use **TickTick** if you want tasks, a calendar, habits and a Pomodoro timer in a single app on every device.",
        "Use **Elegix** if your tasks are under control but you can't see whether health, relationships and rest are keeping up.",
      ],
      themBetter: [
        "**All in one.** Tasks, calendar, habit tracker and focus timer in one place.",
        "**Everywhere.** Apps for the web, desktop and phone.",
        "**Fast capture.** Type a task with a date in plain language and it's scheduled.",
        "**A generous free plan.** Many features work without paying.",
      ],
      usBetter: [
        "**Life areas, not lists.** Every goal, habit and task sits in one of 6 areas of life.",
        "**Balance, not volume.** A week full of completed tasks can still show 5 areas dropping.",
        "**One next step.** Elegix suggests one small step for the weakest area instead of more tasks.",
        "**Nothing to configure.** It's useful from the first check-in.",
      ],
      both: "Keep TickTick for tasks and your calendar. Once a week, check Elegix, pick one step for your weakest area and add it to TickTick with a date.",
      faq: { q: "Doesn't TickTick already have a habit tracker?", a: "It does, and a focus timer too. What it doesn't do is group your life into areas and show how balanced they are. That's the gap Elegix fills." },
    },
    uk: {
      tagline: "список справ чи баланс усього життя?",
      description: "Elegix чи TickTick: TickTick поєднує задачі, календар, звички й таймер фокусу; Elegix показує баланс 6 сфер життя. Коли що обрати і як поєднати.",
      h1: ": задачі чи все життя?",
      lede: "TickTick збирає задачі, календар, трекер звичок і таймер фокусу в одному застосунку. Elegix не намагається краще керувати задачами. Він показує, чи встигає за ними решта життя.",
      rows: { what: "Список справ і календар зі звичками й таймером фокусу", best: "Задачі, нагадування й планування часу в одному місці", areas: "Ні; ти організуєш усе списками й тегами", balance: "Статистика задач і фокусу", checkin: "На твій розсуд", platforms: "Веб, комп’ютер і телефон", price: "Безкоштовний план; Premium" },
      choose: [
        "Обирай **TickTick**, якщо хочеш задачі, календар, звички й таймер Pomodoro в одному застосунку на всіх пристроях.",
        "Обирай **Elegix**, якщо задачі під контролем, але ти не бачиш, чи встигають за ними здоров’я, стосунки й відпочинок.",
      ],
      themBetter: [
        "**Усе в одному.** Задачі, календар, трекер звичок і таймер фокусу разом.",
        "**Усюди.** Застосунки для вебу, комп’ютера й телефона.",
        "**Швидке додавання.** Пишеш задачу з датою звичайними словами, і вона вже в календарі.",
        "**Щедрий безкоштовний план.** Багато функцій працює без оплати.",
      ],
      usBetter: [
        "**Сфери життя, а не списки.** Кожна ціль, звичка й задача належить до однієї з 6 сфер.",
        "**Баланс, а не обсяг.** Тиждень, повний виконаних задач, усе одно може показати, що 5 сфер просідають.",
        "**Один наступний крок.** Elegix пропонує один маленький крок для найслабшої сфери замість нових задач.",
        "**Нічого налаштовувати.** Корисний із першої перевірки.",
      ],
      both: "Лиши TickTick для задач і календаря. Раз на тиждень зазирай в Elegix, обирай один крок для найслабшої сфери й додавай його в TickTick із датою.",
      faq: { q: "Хіба в TickTick немає трекера звичок?", a: "Є, і таймер фокусу теж. Але він не групує життя за сферами й не показує, наскільки вони збалансовані. Саме це робить Elegix." },
    },
  },

  "/compare/things": {
    name: "Things",
    en: {
      tagline: "a beautiful to-do list or a picture of your life?",
      description: "Elegix vs Things 3: Things is a polished task manager for Apple devices, Elegix a life balance tracker for iOS and Android. What each does best.",
      h1: " 3: tasks or balance?",
      lede: "Things is one of the best-loved task managers on the Mac and iPhone, with Areas, Projects and a calm design. Elegix tracks something different: how each area of your life is going.",
      rows: { what: "A task manager for Apple devices", best: "A calm, fast to-do list", areas: "Yes: Areas hold projects and tasks", balance: "No; it tracks tasks, not how areas feel", checkin: "Up to you", platforms: "Mac, iPhone, iPad, Apple Watch and Vision", price: "One-time purchase per platform" },
      choose: [
        "Choose **Things** if you live on Apple devices and want a beautiful, fast to-do list you pay for once.",
        "Choose **Elegix** if you want to see which part of your life needs attention, not only which tasks are due, or if you use Android.",
      ],
      themBetter: [
        "**Design.** Things is known for a clean, calm interface that's a pleasure to use.",
        "**Pay once.** No subscription: you buy the app for each platform.",
        "**Areas and projects.** A simple structure for work and home.",
        "**Across Apple devices.** Mac, iPad, iPhone, Apple Watch and Vision.",
      ],
      usBetter: [
        "**How life feels, not just what's done.** A weekly rating of each area shows how things are going.",
        "**One score and a radar.** The shape of your week at a glance.",
        "**Android too.** Elegix is built for iOS and Android.",
        "**A review built in.** A 1-minute weekly check-in and a monthly review.",
      ],
      both: "Things' Areas and Elegix's areas can mirror each other: use the same 6 names in Things for your tasks, and Elegix for the weekly check on balance.",
      faq: { q: "Does Things work on Android or Windows?", a: "No. Things runs on Apple devices only. Elegix is on iOS and Android." },
    },
    uk: {
      tagline: "гарний список справ чи картина твого життя?",
      description: "Elegix чи Things 3: Things — відшліфований менеджер задач для пристроїв Apple, Elegix — трекер балансу життя для iOS і Android. Що кожен робить найкраще.",
      h1: " 3: задачі чи баланс?",
      lede: "Things — один із найулюбленіших менеджерів задач на Mac і iPhone, з Areas, Projects і спокійним дизайном. Elegix відстежує інше: як почувається кожна сфера твого життя.",
      rows: { what: "Менеджер задач для пристроїв Apple", best: "Спокійний і швидкий список справ", areas: "Так: Areas містять проєкти й задачі", balance: "Ні; він рахує задачі, а не те, як почуваються сфери", checkin: "На твій розсуд", platforms: "Mac, iPhone, iPad, Apple Watch і Vision", price: "Разова покупка для кожної платформи" },
      choose: [
        "Обирай **Things**, якщо живеш на пристроях Apple і хочеш гарний, швидкий список справ, за який платиш один раз.",
        "Обирай **Elegix**, якщо хочеш бачити, якій частині життя потрібна увага, а не лише які задачі горять, або якщо в тебе Android.",
      ],
      themBetter: [
        "**Дизайн.** Things відомий чистим і спокійним інтерфейсом, яким приємно користуватися.",
        "**Платиш один раз.** Без підписки: купуєш застосунок для кожної платформи.",
        "**Сфери й проєкти.** Проста структура для роботи й дому.",
        "**На всіх пристроях Apple.** Mac, iPad, iPhone, Apple Watch і Vision.",
      ],
      usBetter: [
        "**Як почувається життя, а не лише що зроблено.** Щотижнева оцінка кожної сфери показує, як справи.",
        "**Одна оцінка й радар.** Форма твого тижня з першого погляду.",
        "**Є й Android.** Elegix зроблений для iOS і Android.",
        "**Вбудований підсумок.** Перевірка за 1 хвилину щотижня й підсумок місяця.",
      ],
      both: "Areas у Things і сфери в Elegix можуть збігатися: назви 6 сфер у Things для задач, а Elegix використовуй для щотижневої перевірки балансу.",
      faq: { q: "Things працює на Android чи Windows?", a: "Ні. Things працює лише на пристроях Apple. Elegix є для iOS і Android." },
    },
  },

  "/compare/habitica": {
    name: "Habitica",
    en: {
      tagline: "a habit game or a calm life balance tracker?",
      description: "Elegix vs Habitica: Habitica turns habits into a role-playing game, Elegix shows the balance of 6 areas of life. Who each one is for, honestly.",
      h1: ": a game or a calm check-in?",
      lede: "Habitica turns your habits and to-dos into a role-playing game with gold, gear and parties. Elegix has no points or avatars. It shows how 6 areas of your life are going and which one needs you.",
      rows: { what: "A habit tracker and to-do list played as a role-playing game", best: "Making habits fun with rewards and parties", areas: "No", balance: "Game stats: experience, gold and health", checkin: "Daily, through the game", platforms: "Web, iOS and Android", price: "Free; optional subscription" },
      choose: [
        "Choose **Habitica** if game rewards keep you going and you like checking off habits with friends in a party.",
        "Choose **Elegix** if you want a calm, grown-up view of your life areas without points, streak penalties or avatars.",
      ],
      themBetter: [
        "**Motivation through play.** Gold, gear and levels for real-life habits.",
        "**Accountability.** Parties and challenges with other players.",
        "**Open source.** Run by a small team with help from volunteers.",
        "**Free.** The core app costs nothing.",
      ],
      usBetter: [
        "**The whole picture.** 6 areas of life, not one list of habits.",
        "**Calm by design.** No damage or penalties for a missed day.",
        "**A balance score.** Weekly ratings and what you did combine into one Life Balance score.",
        "**Reflection built in.** The weekly check-in asks how each area feels.",
      ],
      both: "Some people keep Habitica for daily habits and use Elegix once a week to check that those habits move the areas that matter.",
      faq: { q: "Is Elegix gamified like Habitica?", a: "No. Elegix has no points, levels or avatars. It shows a score and a radar of your 6 areas and suggests one next step." },
    },
    uk: {
      tagline: "гра у звички чи спокійний трекер балансу?",
      description: "Elegix чи Habitica: Habitica перетворює звички на рольову гру, Elegix показує баланс 6 сфер життя. Кому що підходить, чесно.",
      h1: ": гра чи спокійна перевірка?",
      lede: "Habitica перетворює звички й справи на рольову гру із золотом, спорядженням і командами. В Elegix немає балів чи аватарів. Він показує, як почуваються 6 сфер твого життя і якій потрібна увага.",
      rows: { what: "Трекер звичок і список справ у формі рольової гри", best: "Робити звички цікавими через нагороди й команди", areas: "Ні", balance: "Ігрова статистика: досвід, золото й здоров’я", checkin: "Щодня, через гру", platforms: "Веб, iOS і Android", price: "Безкоштовно; підписка за бажанням" },
      choose: [
        "Обирай **Habitica**, якщо тебе мотивують ігрові нагороди й подобається відмічати звички з друзями в команді.",
        "Обирай **Elegix**, якщо хочеш спокійний, дорослий погляд на сфери життя без балів, штрафів за пропуски й аватарів.",
      ],
      themBetter: [
        "**Мотивація через гру.** Золото, спорядження й рівні за реальні звички.",
        "**Відповідальність.** Команди й челенджі з іншими гравцями.",
        "**Відкритий код.** Проєкт веде невелика команда з допомогою волонтерів.",
        "**Безкоштовно.** Основний застосунок нічого не коштує.",
      ],
      usBetter: [
        "**Уся картина.** 6 сфер життя, а не один список звичок.",
        "**Спокій за задумом.** Жодних штрафів чи шкоди за пропущений день.",
        "**Оцінка балансу.** Щотижневі оцінки й те, що ти зробив, складаються в одну оцінку балансу.",
        "**Вбудована рефлексія.** Щотижнева перевірка питає, як почувається кожна сфера.",
      ],
      both: "Дехто тримає щоденні звички в Habitica, а раз на тиждень заходить в Elegix перевірити, чи ці звички рухають важливі сфери.",
      faq: { q: "Elegix — гра, як Habitica?", a: "Ні. В Elegix немає балів, рівнів чи аватарів. Він показує оцінку й радар 6 сфер і пропонує один наступний крок." },
    },
  },

  "/compare/habitify": {
    name: "Habitify",
    en: {
      tagline: "habit tracker or life balance tracker?",
      description: "Elegix vs Habitify: Habitify is a focused habit tracker with stats, Elegix tracks goals, habits and tasks across 6 areas of life. Which one fits you.",
      h1: ": habits or the whole picture?",
      lede: "Habitify is a clean, focused habit tracker with reminders, streaks and stats. Elegix treats habits as one part of the picture, next to goals and tasks in 6 areas of life.",
      rows: { what: "A habit tracker with stats, reminders and areas", best: "Tracking many habits with clear statistics", areas: "Yes, as a way to group habits", balance: "Habit completion stats", checkin: "Up to you", platforms: "iOS, Android, web and desktop", price: "Free for up to 3 habits; Plus and Pro" },
      choose: [
        "Choose **Habitify** if habits are your main tool and you want detailed stats, reminders and health integrations.",
        "Choose **Elegix** if habits are one part of it and you want to see goals, habits and tasks across 6 areas of life.",
      ],
      themBetter: [
        "**Habit depth.** Reminders, streaks and completion stats for each habit.",
        "**Integrations.** The Pro plan adds automation and health integrations.",
        "**Many platforms.** iOS, Android, web and desktop.",
        "**Focused.** If you only need habits, there's nothing extra.",
      ],
      usBetter: [
        "**More than habits.** Goals, habits and tasks live together in each area.",
        "**A balance view.** A radar of 6 areas instead of a list of streaks.",
        "**How it feels, not only ticks.** You rate each area, so a habit that doesn't help still shows.",
        "**One next step.** Suggested for the weakest area.",
      ],
      both: "Track daily habits in Habitify if you love its stats, and use Elegix weekly to see whether those habits lift the areas you care about.",
      faq: { q: "How many habits can I track for free in Habitify?", a: "Up to 3 habits on the free plan, according to Habitify's own changelog from April 2026. Elegix is free to use, with an optional Premium plan." },
    },
    uk: {
      tagline: "трекер звичок чи трекер балансу життя?",
      description: "Elegix чи Habitify: Habitify — сфокусований трекер звичок зі статистикою, Elegix відстежує цілі, звички й задачі в 6 сферах життя. Що тобі підходить.",
      h1: ": звички чи вся картина?",
      lede: "Habitify — чистий, сфокусований трекер звичок із нагадуваннями, серіями й статистикою. Для Elegix звички — лише частина картини, поруч із цілями й задачами в 6 сферах життя.",
      rows: { what: "Трекер звичок зі статистикою, нагадуваннями й сферами", best: "Відстежувати багато звичок із чіткою статистикою", areas: "Так, як спосіб групувати звички", balance: "Статистика виконання звичок", checkin: "На твій розсуд", platforms: "iOS, Android, веб і комп’ютер", price: "Безкоштовно до 3 звичок; Plus і Pro" },
      choose: [
        "Обирай **Habitify**, якщо звички — твій головний інструмент і тобі потрібні детальна статистика, нагадування й інтеграції зі здоров’ям.",
        "Обирай **Elegix**, якщо звички — лише частина, і ти хочеш бачити цілі, звички й задачі в 6 сферах життя.",
      ],
      themBetter: [
        "**Глибина звичок.** Нагадування, серії й статистика для кожної звички.",
        "**Інтеграції.** План Pro додає автоматизацію й інтеграції зі здоров’ям.",
        "**Багато платформ.** iOS, Android, веб і комп’ютер.",
        "**Фокус.** Якщо потрібні лише звички, нічого зайвого.",
      ],
      usBetter: [
        "**Більше, ніж звички.** Цілі, звички й задачі разом у кожній сфері.",
        "**Погляд на баланс.** Радар 6 сфер замість списку серій.",
        "**Як почуваєшся, а не лише галочки.** Ти оцінюєш кожну сферу, тож звичка, яка не допомагає, теж видно.",
        "**Один наступний крок.** Для найслабшої сфери.",
      ],
      both: "Відстежуй щоденні звички в Habitify, якщо любиш його статистику, а Elegix використовуй щотижня, щоб бачити, чи ці звички піднімають важливі для тебе сфери.",
      faq: { q: "Скільки звичок можна безкоштовно відстежувати в Habitify?", a: "До 3 звичок на безкоштовному плані, згідно зі змінами Habitify від квітня 2026. Elegix безкоштовний, із Premium за бажанням." },
    },
  },

  "/compare/finch": {
    name: "Finch",
    en: {
      tagline: "self-care pet or life balance tracker?",
      description: "Elegix vs Finch: Finch makes daily self-care gentle with a virtual pet, Elegix shows the balance of 6 areas of life. Who each one is for.",
      h1: ": daily self-care or the whole picture?",
      lede: "Finch makes daily self-care gentle: you look after yourself and a small pet grows with you. Elegix looks wider, at all 6 areas of your life, once a week.",
      rows: { what: "A self-care app where you look after a virtual pet", best: "Gentle daily self-care when motivation is low", areas: "No", balance: "Mood trends and insights", checkin: "Daily, with your pet", platforms: "iOS and Android", price: "Free; optional Finch Plus" },
      choose: [
        "Choose **Finch** if you need a kind, low-pressure way to take small self-care steps every day.",
        "Choose **Elegix** if you're getting through the days but want to see which part of your life has been quietly slipping.",
      ],
      themBetter: [
        "**Warmth.** A pet that grows as you look after yourself makes small steps feel rewarding.",
        "**Self-care tools.** Breathing exercises, journaling prompts and a mood tracker.",
        "**Low pressure.** Made for the hard days.",
        "**A free core.** The main features are free.",
      ],
      usBetter: [
        "**The whole life, not only self-care.** Career, relationships, growth and leisure next to health.",
        "**Goals with a reason.** Each goal keeps the why you wrote.",
        "**A balance score.** One number and a radar each week.",
        "**For planning, not only coping.** Turn the weakest area into one concrete step.",
      ],
      both: "Finch can carry the daily self-care, and Elegix the weekly look at the whole picture.",
      faq: { q: "Is Elegix a mental health app?", a: "No. Elegix is a life balance tracker. If you're struggling, please talk to a doctor or a mental health professional." },
    },
    uk: {
      tagline: "вихованець для самопіклування чи трекер балансу?",
      description: "Elegix чи Finch: Finch робить щоденне самопіклування м’яким завдяки віртуальному вихованцю, Elegix показує баланс 6 сфер життя. Кому що підходить.",
      h1: ": щоденне самопіклування чи вся картина?",
      lede: "Finch робить щоденне самопіклування м’яким: ти дбаєш про себе, а разом із тобою росте маленький вихованець. Elegix дивиться ширше, на всі 6 сфер життя, раз на тиждень.",
      rows: { what: "Застосунок для самопіклування, де ти доглядаєш віртуального вихованця", best: "М’яке щоденне самопіклування, коли бракує мотивації", areas: "Ні", balance: "Тренди настрою й підказки", checkin: "Щодня, з вихованцем", platforms: "iOS і Android", price: "Безкоштовно; Finch Plus за бажанням" },
      choose: [
        "Обирай **Finch**, якщо тобі потрібен добрий, ненапружний спосіб робити маленькі кроки самопіклування щодня.",
        "Обирай **Elegix**, якщо дні ти витримуєш, але хочеш бачити, яка частина життя тихо просідає.",
      ],
      themBetter: [
        "**Тепло.** Вихованець, який росте, коли ти дбаєш про себе, робить маленькі кроки приємними.",
        "**Інструменти самопіклування.** Дихальні вправи, підказки для щоденника й трекер настрою.",
        "**Без тиску.** Зроблений для важких днів.",
        "**Безкоштовна основа.** Головні функції безкоштовні.",
      ],
      usBetter: [
        "**Усе життя, а не лише самопіклування.** Кар’єра, стосунки, розвиток і дозвілля поруч зі здоров’ям.",
        "**Цілі з причиною.** Кожна ціль зберігає твоє «навіщо».",
        "**Оцінка балансу.** Одне число й радар щотижня.",
        "**Для планування, а не лише щоб триматися.** Найслабша сфера перетворюється на один конкретний крок.",
      ],
      both: "Finch може тримати щоденне самопіклування, а Elegix — щотижневий погляд на всю картину.",
      faq: { q: "Elegix — це застосунок для ментального здоров’я?", a: "Ні. Elegix — трекер балансу життя. Якщо тобі важко, будь ласка, поговори з лікарем чи фахівцем із ментального здоров’я." },
    },
  },

  "/compare/daylio": {
    name: "Daylio",
    en: {
      tagline: "mood diary or life balance tracker?",
      description: "Elegix vs Daylio: Daylio is a quick daily mood diary, Elegix a weekly life balance tracker for 6 areas of life. How they differ and how to use both.",
      h1: ": how your days feel or what to change?",
      lede: "Daylio is a quick mood diary: rate your day, tap the activities you did and see patterns over time. Elegix works weekly and turns what you notice into goals, habits and one next step.",
      rows: { what: "A mood diary: rate your day and log activities", best: "Seeing how activities link to your mood", areas: "No; activities you choose", balance: "Mood graphs and a Year in Pixels", checkin: "Daily mood entries", platforms: "iOS and Android", price: "Free; optional Premium" },
      choose: [
        "Choose **Daylio** if you want a quick daily mood log and to see which activities make your days better.",
        "Choose **Elegix** if you want to act on it: goals, habits and tasks in 6 areas, with a weekly score.",
      ],
      themBetter: [
        "**Fast daily logging.** A mood and a few activities, no writing needed.",
        "**Patterns.** Stats show which activities go with better days.",
        "**Year in Pixels.** A colourful view of your whole year.",
        "**A journal.** Optional notes and photos.",
      ],
      usBetter: [
        "**From insight to action.** Goals, habits and tasks linked to areas of life.",
        "**Weekly, not daily.** One minute a week instead of every day.",
        "**Areas, not moods.** See which area of life is behind a bad stretch.",
        "**One next step.** Suggested for the weakest area.",
      ],
      both: "Daylio tells you how your days feel, and Elegix helps you decide what to change. Many people log mood daily and do the Elegix check-in on Sunday.",
      faq: { q: "Does Elegix track mood?", a: "Not daily. Each week you rate how satisfied you are with 6 areas of life. That's closer to a weekly reflection than a mood diary." },
    },
    uk: {
      tagline: "щоденник настрою чи трекер балансу життя?",
      description: "Elegix чи Daylio: Daylio — швидкий щоденник настрою, Elegix — щотижневий трекер балансу для 6 сфер життя. Чим вони різняться і як поєднати.",
      h1: ": як почуваються дні чи що змінити?",
      lede: "Daylio — швидкий щоденник настрою: оцінюєш день, позначаєш, що робив, і бачиш закономірності. Elegix працює щотижня й перетворює помічене на цілі, звички й один наступний крок.",
      rows: { what: "Щоденник настрою: оцінюєш день і позначаєш заняття", best: "Бачити, як заняття пов’язані з настроєм", areas: "Ні; заняття, які обираєш ти", balance: "Графіки настрою й Year in Pixels", checkin: "Щоденні записи настрою", platforms: "iOS і Android", price: "Безкоштовно; Premium за бажанням" },
      choose: [
        "Обирай **Daylio**, якщо хочеш швидко записувати настрій щодня й бачити, які заняття роблять дні кращими.",
        "Обирай **Elegix**, якщо хочеш діяти: цілі, звички й задачі в 6 сферах і щотижнева оцінка.",
      ],
      themBetter: [
        "**Швидкі щоденні записи.** Настрій і кілька занять, писати не треба.",
        "**Закономірності.** Статистика показує, які заняття супроводжують кращі дні.",
        "**Year in Pixels.** Кольоровий погляд на весь рік.",
        "**Щоденник.** Нотатки й фото за бажанням.",
      ],
      usBetter: [
        "**Від висновку до дії.** Цілі, звички й задачі прив’язані до сфер життя.",
        "**Щотижня, а не щодня.** Одна хвилина на тиждень замість щоденних записів.",
        "**Сфери, а не настрій.** Видно, яка сфера стоїть за поганою смугою.",
        "**Один наступний крок.** Для найслабшої сфери.",
      ],
      both: "Daylio показує, як почуваються твої дні, а Elegix допомагає вирішити, що змінити. Багато хто записує настрій щодня, а перевірку в Elegix робить у неділю.",
      faq: { q: "Elegix відстежує настрій?", a: "Не щодня. Раз на тиждень ти оцінюєш, наскільки задоволений 6 сферами життя. Це ближче до щотижневої рефлексії, ніж до щоденника настрою." },
    },
  },

  "/compare/fabulous": {
    name: "Fabulous",
    en: {
      tagline: "guided routines or your own life balance?",
      description: "Elegix vs Fabulous: Fabulous coaches you through routines step by step, Elegix shows the balance of 6 areas of life. When each one fits.",
      h1: ": a coach or a compass?",
      lede: "Fabulous coaches you through routines, one small habit at a time, with multi-week journeys. Elegix doesn't give you a programme. It shows how your 6 areas of life are going and lets you choose the next step.",
      rows: { what: "A habit coaching app with guided routines", best: "Building morning and evening routines step by step", areas: "No; journeys around goals like energy or focus", balance: "Progress through journeys", checkin: "Daily routines", platforms: "iOS and Android", price: "Free journeys; Premium subscription" },
      choose: [
        "Choose **Fabulous** if you want guided, step-by-step coaching to build a routine, one small habit at a time.",
        "Choose **Elegix** if you already know what you want to work on and need a simple weekly picture of all your areas.",
      ],
      themBetter: [
        "**Guidance.** Journeys walk you through habits over several weeks.",
        "**Habit stacking.** Start with one small habit and add more after a few days.",
        "**More inside.** Challenges, journaling and a mood tracker.",
        "**Optional coaching.** Personal coaching for an extra fee.",
      ],
      usBetter: [
        "**Your goals, not a programme.** You set goals and habits in your own words.",
        "**A whole-life view.** 6 areas on one radar.",
        "**Light.** About one minute a week.",
        "**Balance over time.** A weekly score shows the trend month by month.",
      ],
      both: "Use a Fabulous journey for a routine you want to build, and Elegix to see whether that routine is helping the rest of your life.",
      faq: { q: "Is Fabulous free?", a: "Fabulous has free journeys and a Premium subscription with a free trial. Elegix is free to use, with an optional Premium plan." },
    },
    uk: {
      tagline: "керовані рутини чи власний баланс життя?",
      description: "Elegix чи Fabulous: Fabulous крок за кроком веде тебе через рутини, Elegix показує баланс 6 сфер життя. Коли що підходить.",
      h1: ": коуч чи компас?",
      lede: "Fabulous веде тебе через рутини, по одній маленькій звичці, з багатотижневими «подорожами». Elegix не дає програми. Він показує, як почуваються 6 сфер твого життя, а наступний крок обираєш ти.",
      rows: { what: "Застосунок-коуч зі звичками й керованими рутинами", best: "Будувати ранкові й вечірні рутини крок за кроком", areas: "Ні; подорожі навколо цілей на кшталт енергії чи фокусу", balance: "Прогрес у подорожах", checkin: "Щоденні рутини", platforms: "iOS і Android", price: "Безкоштовні подорожі; підписка Premium" },
      choose: [
        "Обирай **Fabulous**, якщо хочеш покроковий супровід, щоб побудувати рутину, по одній маленькій звичці.",
        "Обирай **Elegix**, якщо вже знаєш, над чим хочеш працювати, і тобі потрібна проста щотижнева картина всіх сфер.",
      ],
      themBetter: [
        "**Супровід.** Подорожі ведуть тебе через звички кілька тижнів.",
        "**Нанизування звичок.** Почни з однієї маленької звички й додавай нові за кілька днів.",
        "**Більше всередині.** Челенджі, щоденник і трекер настрою.",
        "**Коучинг за бажанням.** Особистий коуч за окрему плату.",
      ],
      usBetter: [
        "**Твої цілі, а не програма.** Ти формулюєш цілі й звички своїми словами.",
        "**Погляд на все життя.** 6 сфер на одному радарі.",
        "**Легко.** Приблизно хвилина на тиждень.",
        "**Баланс у часі.** Щотижнева оцінка показує тренд місяць за місяцем.",
      ],
      both: "Використовуй подорож у Fabulous для рутини, яку хочеш побудувати, а Elegix — щоб бачити, чи ця рутина допомагає решті життя.",
      faq: { q: "Fabulous безкоштовний?", a: "У Fabulous є безкоштовні подорожі й підписка Premium із пробним періодом. Elegix безкоштовний, із Premium за бажанням." },
    },
  },

  "/compare/sunsama": {
    name: "Sunsama",
    en: {
      tagline: "daily work planner or life balance tracker?",
      description: "Elegix vs Sunsama: Sunsama plans a calm, realistic workday, Elegix shows the balance of your whole life across 6 areas. How they differ and fit together.",
      h1: ": your workday or your whole week?",
      lede: "Sunsama pulls tasks, email and calendars into one calm daily plan, with a clear shutdown at the end of the day. Elegix looks past the workday, at the 5 other areas of your life.",
      rows: { what: "A daily planner that pulls in tasks, email and calendars", best: "Planning a realistic workday and ending it on time", areas: "No; work channels and integrations", balance: "A daily plan and shutdown", checkin: "A daily planning and shutdown ritual", platforms: "Web, Mac, Windows, Linux, iOS and Android", price: "Paid; 14-day free trial" },
      choose: [
        "Choose **Sunsama** if your workday is spread across email, Slack and several task tools and you want one calm daily plan.",
        "Choose **Elegix** if work is planned but life outside it keeps slipping.",
      ],
      themBetter: [
        "**Integrations.** Tasks from Asana, Todoist, Notion, Jira and more, plus Gmail, Slack and calendars.",
        "**A daily ritual.** Plan in the morning, shut down clearly in the evening.",
        "**Realistic days.** It helps you plan only what fits.",
        "**Every platform.** Web, desktop and mobile.",
      ],
      usBetter: [
        "**Beyond work.** Health, relationships, spirituality, leisure and growth get equal space.",
        "**Weekly, not daily.** About one minute a week.",
        "**Free to use.** With an optional Premium plan.",
        "**A balance score.** A radar of 6 areas instead of a work plan.",
      ],
      both: "A good pair for knowledge workers: plan your workday in Sunsama and use Elegix on Sunday to check the rest of your life.",
      faq: { q: "Does Sunsama have a free plan?", a: "No. Sunsama offers a 14-day free trial, then a paid plan. Elegix is free to use, with an optional Premium plan." },
    },
    uk: {
      tagline: "планер робочого дня чи трекер балансу життя?",
      description: "Elegix чи Sunsama: Sunsama планує спокійний і реалістичний робочий день, Elegix показує баланс усього життя в 6 сферах. Чим вони різняться і як поєднуються.",
      h1: ": робочий день чи весь тиждень?",
      lede: "Sunsama збирає задачі, пошту й календарі в один спокійний план дня, з чітким завершенням увечері. Elegix дивиться далі за робочий день, на інші 5 сфер твого життя.",
      rows: { what: "Планер дня, що збирає задачі, пошту й календарі", best: "Планувати реалістичний робочий день і вчасно його завершувати", areas: "Ні; робочі канали й інтеграції", balance: "План дня й завершення", checkin: "Щоденний ритуал планування й завершення", platforms: "Веб, Mac, Windows, Linux, iOS і Android", price: "Платний; 14 днів безкоштовно" },
      choose: [
        "Обирай **Sunsama**, якщо твій робочий день розкиданий між поштою, Slack і кількома менеджерами задач, а ти хочеш один спокійний план дня.",
        "Обирай **Elegix**, якщо робота спланована, а життя поза нею просідає.",
      ],
      themBetter: [
        "**Інтеграції.** Задачі з Asana, Todoist, Notion, Jira та інших, плюс Gmail, Slack і календарі.",
        "**Щоденний ритуал.** Плануєш уранці, чітко завершуєш увечері.",
        "**Реалістичні дні.** Допомагає планувати лише те, що влазить.",
        "**Усі платформи.** Веб, комп’ютер і телефон.",
      ],
      usBetter: [
        "**Не лише робота.** Здоров’я, стосунки, духовність, дозвілля й розвиток мають рівне місце.",
        "**Щотижня, а не щодня.** Приблизно хвилина на тиждень.",
        "**Безкоштовний.** Із Premium за бажанням.",
        "**Оцінка балансу.** Радар 6 сфер замість робочого плану.",
      ],
      both: "Добра пара для людей розумової праці: плануй робочий день у Sunsama, а в неділю перевіряй решту життя в Elegix.",
      faq: { q: "У Sunsama є безкоштовний план?", a: "Ні. Sunsama дає 14 днів безкоштовно, далі платний план. Elegix безкоштовний, із Premium за бажанням." },
    },
  },

  "/compare/obsidian": {
    name: "Obsidian",
    en: {
      tagline: "build your own life system or use a ready one?",
      description: "Elegix vs Obsidian: Obsidian lets you build any life dashboard from local notes, Elegix gives you 6 areas of life and a balance score ready to use.",
      h1: ": build it or use it?",
      lede: "Obsidian is a note-taking app that keeps your notes as files on your device, and with templates and plugins you can build almost any life system. Elegix is the ready-made version of one of them: 6 areas, goals, habits and a weekly score.",
      rows: { what: "A note-taking app that keeps notes on your device", best: "Building a personal knowledge base", areas: "If you build them with folders, tags or templates", balance: "Only with plugins and your own setup", checkin: "A daily or weekly note, if you set one up", platforms: "Windows, Mac, Linux, iOS and Android", price: "Free; optional Sync and Publish" },
      choose: [
        "Choose **Obsidian** if you like writing, want to own your files and enjoy building your own system with plugins.",
        "Choose **Elegix** if you've tried life dashboards in Obsidian before and want something that works without setup.",
      ],
      themBetter: [
        "**Your files.** Notes are stored locally on your device.",
        "**Flexibility.** Plugins and templates for almost any system.",
        "**Writing and linking.** Great for journals and connected notes.",
        "**Free.** Free for personal and work use, with paid add-ons.",
      ],
      usBetter: [
        "**Ready on day one.** 6 areas, goals and habits without plugins.",
        "**Made for the phone.** A 1-minute check-in between meetings.",
        "**A score and a radar.** No queries or charts to build.",
        "**One next step.** Suggested for the weakest area.",
      ],
      both: "Keep your journal and notes in Obsidian, and let Elegix hold your current goals and the weekly score.",
      faq: { q: "Can I build a life dashboard in Obsidian?", a: "Yes, with templates and community plugins. It takes setup and upkeep. Elegix gives you the same idea, 6 areas with a score, ready to use." },
    },
    uk: {
      tagline: "збудувати власну систему життя чи взяти готову?",
      description: "Elegix чи Obsidian: в Obsidian можна збудувати будь-який дашборд життя з локальних нотаток, Elegix дає 6 сфер життя й оцінку балансу одразу.",
      h1: ": збудувати чи користуватися?",
      lede: "Obsidian — застосунок для нотаток, який зберігає їх файлами на твоєму пристрої, а з шаблонами й плагінами з нього можна зібрати майже будь-яку систему життя. Elegix — готова версія однієї з них: 6 сфер, цілі, звички й щотижнева оцінка.",
      rows: { what: "Застосунок для нотаток, що зберігає їх на твоєму пристрої", best: "Будувати власну базу знань", areas: "Якщо збудуєш їх папками, тегами чи шаблонами", balance: "Лише з плагінами й власним налаштуванням", checkin: "Щоденна чи щотижнева нотатка, якщо налаштуєш", platforms: "Windows, Mac, Linux, iOS і Android", price: "Безкоштовно; Sync і Publish за бажанням" },
      choose: [
        "Обирай **Obsidian**, якщо любиш писати, хочеш володіти своїми файлами й тобі подобається будувати власну систему з плагінами.",
        "Обирай **Elegix**, якщо вже пробував дашборди життя в Obsidian і хочеш те, що працює без налаштувань.",
      ],
      themBetter: [
        "**Твої файли.** Нотатки зберігаються локально на пристрої.",
        "**Гнучкість.** Плагіни й шаблони майже для будь-якої системи.",
        "**Писати й зв’язувати.** Чудово для щоденників і пов’язаних нотаток.",
        "**Безкоштовно.** І для особистого, і для робочого використання, з платними доповненнями.",
      ],
      usBetter: [
        "**Готовий із першого дня.** 6 сфер, цілі й звички без плагінів.",
        "**Зроблений для телефона.** Перевірка за 1 хвилину між зустрічами.",
        "**Оцінка й радар.** Не треба будувати запити чи графіки.",
        "**Один наступний крок.** Для найслабшої сфери.",
      ],
      both: "Тримай щоденник і нотатки в Obsidian, а поточні цілі й щотижневу оцінку — в Elegix.",
      faq: { q: "Чи можна зробити дашборд життя в Obsidian?", a: "Так, із шаблонами й плагінами спільноти. Це потребує налаштування й підтримки. Elegix дає ту саму ідею, 6 сфер з оцінкою, одразу готовою." },
    },
  },
};

function build(lang: Lang, path: CompareMorePath): SeoPage {
  const spec = SPECS[path];
  const c = spec[lang];
  const l = L[lang];
  const name = spec.name;
  const short = `Elegix ${l.vs} ${name}`;
  const keys = Object.keys(l.rows) as (keyof Rows)[];
  return {
    short,
    title: `${short}: ${c.tagline}`,
    description: c.description,
    crumb: short,
    label: l.label,
    h1: `${short}${c.h1}`,
    lede: `${c.lede} ${l.honest}`,
    top: [{ table: { head: ["", name, "Elegix"], rows: keys.map((k) => [l.rows[k], c.rows[k], l.us[k]]) } }],
    sections: [
      { h2: l.answer, blocks: [{ p: c.choose[0] }, { p: c.choose[1] }] },
      { h2: l.themBetter(name), blocks: [{ list: c.themBetter }] },
      { h2: l.usBetter, blocks: [{ list: c.usBetter }] },
      { h2: l.both, blocks: [{ p: c.both }, { p: l.wheel }] },
    ],
    faq: [c.faq, l.free],
  };
}

export const comparePagesOf = (lang: Lang) =>
  Object.fromEntries(COMPARE_MORE_PATHS.map((p) => [p, build(lang, p)])) as Record<CompareMorePath, SeoPage>;
