import type { AreaKey } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import type { AppLandingSlug } from "@/lib/app-landings";

/** Home page "Elegix for" cards: one photo and one line per app page, strongest searches first. */
export const APP_CARD_ORDER: AppLandingSlug[] = [
  "wheel-of-life-app",
  "work-life-balance-app",
  "burnout-prevention-app",
  "life-balance-app",
  "goal-setting-app",
  "habit-tracker-app",
  "weekly-review-app",
  "life-planner-app",
];

type CardPhoto = { area: AreaKey; src: string; alt: Record<Lang, string> };

export const APP_CARD_PHOTOS: Record<AppLandingSlug, CardPhoto> = {
  "wheel-of-life-app": { area: "growth", src: "/images/how-next.jpg", alt: { en: "A notebook, pen and laptop on a wooden desk", uk: "Блокнот, ручка і ноутбук на дерев'яному столі" } },
  "work-life-balance-app": { area: "career", src: "/images/area-career.jpg", alt: { en: "A woman working late on a laptop at a wooden table", uk: "Жінка допізна працює за ноутбуком" } },
  "burnout-prevention-app": { area: "health", src: "/images/area-meaning.jpg", alt: { en: "A woman standing at a tall window at dusk, thinking", uk: "Жінка стоїть біля високого вікна в сутінках" } },
  "life-balance-app": { area: "meaning", src: "/images/hero.jpg", alt: { en: "A woman in a grey sweater looking out at the sea", uk: "Жінка в сірому светрі дивиться на море" } },
  "goal-setting-app": { area: "growth", src: "/images/about-hero.jpg", alt: { en: "A man sitting on a cliff, looking out over the mountains", uk: "Чоловік сидить на скелі й дивиться на гори" } },
  "habit-tracker-app": { area: "health", src: "/images/area-health.jpg", alt: { en: "A man running on a track at sunrise", uk: "Чоловік біжить стадіоном на світанку" } },
  "weekly-review-app": { area: "meaning", src: "/images/how-score.jpg", alt: { en: "A person walking along a waterfront path at sunset", uk: "Людина йде набережною на заході сонця" } },
  "life-planner-app": { area: "hobby", src: "/images/area-home.jpg", alt: { en: "A bright, tidy living room with plants", uk: "Світла, охайна вітальня з рослинами" } },
};

export const APP_CARD_TEXT: Record<Lang, Record<AppLandingSlug, string>> = {
  en: {
    "wheel-of-life-app": "The classic coaching wheel, as a 1-minute weekly check-in instead of a one-off worksheet.",
    "work-life-balance-app": "For people who love their work and still want evenings, friends and sleep back.",
    "burnout-prevention-app": "Spot the slow slide in sleep, people and rest weeks before it turns into burnout.",
    "life-balance-app": "One Life Balance score for 6 areas, so you see the whole picture, not just work.",
    "goal-setting-app": "Goals that fit the rest of your life, with one small next step at a time.",
    "habit-tracker-app": "Habits tied to the life area they help, with no guilt for a missed day.",
    "weekly-review-app": "A short weekly check-in: what went well, what slipped, what to try next.",
    "life-planner-app": "Plan your week around all 6 life areas, not only your calendar and to-dos.",
  },
  uk: {
    "wheel-of-life-app": "Класичне колесо життя як щотижнева перевірка на 1 хвилину, а не разовий аркуш.",
    "work-life-balance-app": "Для тих, хто любить свою роботу, але хоче повернути вечори, друзів і сон.",
    "burnout-prevention-app": "Помічай, як просідають сон, люди й відпочинок, за тижні до вигорання.",
    "life-balance-app": "Одна оцінка балансу для 6 сфер, щоб бачити всю картину, а не лише роботу.",
    "goal-setting-app": "Цілі, які вписуються в решту життя, по одному маленькому кроку за раз.",
    "habit-tracker-app": "Звички, прив'язані до сфери, якій вони допомагають, без докорів за пропущений день.",
    "weekly-review-app": "Коротка щотижнева перевірка: що вдалося, що просіло, що спробувати далі.",
    "life-planner-app": "Плануй тиждень навколо всіх 6 сфер життя, а не лише календаря й задач.",
  },
};

/** Photos for the big breaks between sections on the app pages, picked per page so neighbours differ from the hero. */
const POOL: { src: string; alt: Record<Lang, string> }[] = [
  { src: "/images/how-areas.jpg", alt: { en: "Friends laughing while making pizza together in a kitchen", uk: "Друзі сміються, готуючи піцу на кухні" } },
  { src: "/images/area-people.jpg", alt: { en: "Friends clinking glasses of red wine over dinner", uk: "Друзі цокаються келихами за вечерею" } },
  { src: "/images/area-hobby.jpg", alt: { en: "Close-up of hands playing a guitar", uk: "Руки грають на гітарі" } },
  { src: "/images/area-growth.jpg", alt: { en: "A stack of books on a green armchair next to plants", uk: "Стос книжок на зеленому кріслі поруч із рослинами" } },
  { src: "/images/join.jpg", alt: { en: "Morning sun casting leaf shadows on a warm wall", uk: "Ранкове сонце й тіні від листя на теплій стіні" } },
  { src: "/images/ready/people.jpg", alt: { en: "Two cups of coffee on a wooden tray", uk: "Дві чашки кави на дерев'яній таці" } },
  { src: "/images/ready/health.jpg", alt: { en: "A glass water bottle on a table by an open window", uk: "Скляна пляшка води на столі біля відчиненого вікна" } },
  { src: "/images/ready/growth.jpg", alt: { en: "A handwritten notebook page with a pen", uk: "Сторінка блокнота з ручкою" } },
  { src: "/images/ready/meaning.jpg", alt: { en: "Two candles in glass holders", uk: "Дві свічки у скляних свічниках" } },
  { src: "/images/ready/hobby.jpg", alt: { en: "Over-ear headphones on a wooden table", uk: "Навушники на дерев'яному столі" } },
  { src: "/images/ready/career.jpg", alt: { en: "A laptop on a desk", uk: "Ноутбук на столі" } },
];

/** Photos only the "In short" grid uses, so they never repeat further down the page. */
const EXTRA = {
  calendar: { src: "/images/blog/fourday-calendar.jpg", alt: { en: "A hand-drawn monthly calendar in a notebook with a marker", uk: "Намальований від руки календар місяця в блокноті з маркером" } },
  reading: { src: "/images/blog/security-cover.jpg", alt: { en: "A woman reading on a window seat", uk: "Жінка читає на підвіконні" } },
  forest: { src: "/images/blog/burnout-forest-walk.jpg", alt: { en: "A person walking a forest path in morning light", uk: "Людина йде лісовою стежкою в ранковому світлі" } },
  lateNight: { src: "/images/blog/fourday-late-night.jpg", alt: { en: "A laptop under a desk lamp late in the evening", uk: "Ноутбук під настільною лампою пізно ввечері" } },
  pullUp: { src: "/images/blog/burnout-pull-up.jpg", alt: { en: "A man doing pull-ups outdoors", uk: "Чоловік підтягується на турніку надворі" } },
  evening: { src: "/images/blog/security-evening.jpg", alt: { en: "A quiet room at sunset with a warm lamp", uk: "Тиха кімната на заході сонця з теплою лампою" } },
};
const EXPLAINER_PHOTOS: Record<AppLandingSlug, [keyof typeof EXTRA, keyof typeof EXTRA]> = {
  "wheel-of-life-app": ["reading", "calendar"],
  "work-life-balance-app": ["lateNight", "forest"],
  "burnout-prevention-app": ["forest", "evening"],
  "life-balance-app": ["forest", "reading"],
  "goal-setting-app": ["pullUp", "calendar"],
  "habit-tracker-app": ["pullUp", "forest"],
  "weekly-review-app": ["evening", "calendar"],
  "life-planner-app": ["reading", "calendar"],
};

/** Every photo an app page can use outside its hero: the pool above plus the card photos of the other pages. */
const ALL = [...POOL, ...Object.values(APP_CARD_PHOTOS).map(({ src, alt }) => ({ src, alt }))];

/** Photos for one app page, all different and none the same as its hero: a wide break, 6 for "who it's for",
 *  3 for the examples, 1 beside the tips, 5 for the strip and 2 in the "In short" grid. Each page starts at a different place in the list. */
export function pagePhotos(slug: AppLandingSlug) {
  const hero = APP_CARD_PHOTOS[slug].src;
  const start = APP_CARD_ORDER.indexOf(slug) * 5;
  // the wide break fills the screen, so it only takes the large photos (the small "ready" ones would look soft)
  const big = ALL.filter((p) => p.src !== hero && !p.src.includes("/ready/"));
  const wide = big[(start + 3) % big.length];
  const list = ALL.filter((p) => p.src !== hero && p.src !== wide.src);
  const take = (n: number, from: number) => Array.from({ length: n }, (_, k) => list[(start + from + k) % list.length]);
  const forYou = take(6, 0), scenarios = take(3, 6), tips = take(1, 9)[0], strip = take(5, 10);
  const explainer = EXPLAINER_PHOTOS[slug].map((k) => EXTRA[k]);
  return { wide, forYou, scenarios, tips, strip, explainer };
}
