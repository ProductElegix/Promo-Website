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
