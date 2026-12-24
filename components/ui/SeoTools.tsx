"use client";

import { useEffect, useState } from "react";
import { useContent, useLang } from "./Lang";
import { AREA_ORDER, type AreaKey } from "@/lib/content";
import type { SeoToolName } from "@/lib/seo-pages";
import { GuideTool } from "./GuideTool";
import { WaitlistForm } from "./WaitlistForm";
import { RollText } from "./RollText";
import { track } from "@/lib/track";
import g from "./GuideTool.module.css";
import styles from "./SeoTools.module.css";

/** The interactive pieces of the tool pages (lib/seo-pages.ts). */
export function SeoTool({ name }: { name: SeoToolName }) {
  if (name === "wheel-calculator") return <GuideTool name="wheel-calculator" />;
  if (name === "wheel-template") return <GuideTool name="wheel-template" />;
  if (name === "burnout-test") return <BurnoutTest />;
  return <YearPlanner />;
}

const TEXT = {
  en: {
    year: "2027",
    planTitle: "Your plan for 2027",
    planHint: "One line per area is enough. Leave a field empty if an area stays as it is this year.",
    score: "2026 score",
    goal: "One goal for 2027",
    goalPh: "A result you could check in December",
    habit: "One weekly habit",
    habitPh: "Small enough for a bad week",
    start: "Start",
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    print: "Print or save as PDF",
    clear: "Clear the plan",
    saved: "Saved in this browser only. Nothing is sent to us.",
    lowest: (a: string) => `Your lowest area in 2026 was ${a}. Start your plan there.`,
    printTitle: "My plan for 2027 by area of life",
    printFoot: "Made with the free planner at elegix.net/tools/new-year-plan",
  },
  uk: {
    year: "2027",
    planTitle: "Твій план на 2027 рік",
    planHint: "Одного рядка на сферу достатньо. Залиш поле порожнім, якщо сфера цього року лишається як є.",
    score: "Оцінка 2026",
    goal: "Одна ціль на 2027",
    goalPh: "Результат, який можна перевірити в грудні",
    habit: "Одна щотижнева звичка",
    habitPh: "Така маленька, щоб вдавалася й у поганий тиждень",
    start: "Старт",
    months: ["Січень", "Лютий", "Березень", "Квітень", "Травень", "Червень", "Липень", "Серпень", "Вересень", "Жовтень", "Листопад", "Грудень"],
    print: "Роздрукувати або зберегти PDF",
    clear: "Очистити план",
    saved: "Зберігається лише в цьому браузері. Нам нічого не надсилається.",
    lowest: (a: string) => `Твоя найнижча сфера у 2026 — ${a}. Почни план із неї.`,
    printTitle: "Мій план на 2027 рік за сферами життя",
    printFoot: "Зроблено в безкоштовному планері на elegix.net/uk/tools/new-year-plan",
  },
};

export type BurnoutArea = "body" | "mind" | "life";
const GROUPS: BurnoutArea[] = ["body", "mind", "life"];

const SCALE = {
  en: {
    title: "Burnout test: 12 statements",
    hint: "How often has each statement been true for you over the last month?",
    options: ["Never", "Rarely", "Sometimes", "Often", "Always"],
    groups: {
      body: { name: "Body and energy", items: ["I'm tired even after a full night's sleep", "Sleep is the first thing I cut when I'm busy", "I tend to get sick at the start of holidays", "Exercise has quietly disappeared from my weeks"] },
      mind: { name: "Mind and work", items: ["Everything feels urgent and nothing feels important", "Small tasks feel heavy and sit for days", "I feel cynical about work I used to care about", "I can't switch off from work in the evening"] },
      life: { name: "Life and people", items: ["Friends have stopped asking me to things", "Hobbies have turned into “someday”", "I'm short with the people closest to me", "I numb out instead of resting (scrolling, snacking, series)"] },
    },
    answered: (n: number) => `${n} of 12 answered`,
    resultTitle: "Your result",
    of60: "out of 60",
    bands: {
      few: "Low. Few signs of burnout right now. Keep an eye on them with a short weekly check-in.",
      several: "Moderate. Several signs show up regularly. This week, protect your sleep and rate your 6 areas of life to see where the strain comes from.",
      many: "High. Many signs show up often. Please take this seriously: protect your sleep, ask for one change at work and talk to a doctor or a mental health professional.",
    },
    strongest: (a: string) => `Strongest signals: ${a}.`,
    note: "A self-check for reflection, not a diagnosis. Your answers stay in your browser.",
    emailTitle: "Get your result and a 3-step plan by email",
    emailNote: "Optional. We'll send your result and three steps for this week, and add you to the Elegix early access list. Unsubscribe any time.",
    emailButton: "Send my result",
  },
  uk: {
    title: "Тест на вигорання: 12 тверджень",
    hint: "Як часто кожне твердження було правдою для тебе за останній місяць?",
    options: ["Ніколи", "Рідко", "Іноді", "Часто", "Завжди"],
    groups: {
      body: { name: "Тіло й енергія", items: ["Я втомлений навіть після повноцінного сну", "Коли я зайнятий, першим скорочую сон", "Я часто хворію на початку відпустки", "Спорт непомітно зник із моїх тижнів"] },
      mind: { name: "Голова й робота", items: ["Усе здається терміновим і нічого важливим", "Дрібні задачі здаються важкими й лежать днями", "Я цинічно ставлюся до роботи, яка колись була мені важлива", "Увечері я не можу відключитися від роботи"] },
      life: { name: "Життя й люди", items: ["Друзі перестали кликати мене кудись", "Хобі перетворилися на «колись»", "Я різкий із найближчими людьми", "Замість відпочинку я «вимикаюся» (стрічка, перекуси, серіали)"] },
    },
    answered: (n: number) => `Відповідей: ${n} з 12`,
    resultTitle: "Твій результат",
    of60: "з 60",
    bands: {
      few: "Низький. Зараз мало ознак вигорання. Стеж за ними за допомогою короткої щотижневої перевірки.",
      several: "Помірний. Кілька ознак з’являються регулярно. Цього тижня захисти сон і оціни 6 сфер життя, щоб побачити, звідки йде напруга.",
      many: "Високий. Багато ознак з’являються часто. Будь ласка, постався до цього серйозно: захисти сон, попроси про одну зміну на роботі й поговори з лікарем чи фахівцем із ментального здоров’я.",
    },
    strongest: (a: string) => `Найсильніші сигнали: ${a}.`,
    note: "Самоперевірка для рефлексії, а не діагноз. Твої відповіді лишаються в браузері.",
    emailTitle: "Отримай результат і план із 3 кроків на пошту",
    emailNote: "За бажанням. Ми надішлемо твій результат і три кроки на цей тиждень та додамо тебе до списку раннього доступу Elegix. Відписатися можна будь-коли.",
    emailButton: "Надіслати результат",
  },
};

/** 12–24 low, 25–36 moderate, 37–60 high: an average answer up to "rarely", up to "sometimes", or above it. */
export const burnoutBand = (score: number) => (score <= 24 ? "few" : score <= 36 ? "several" : "many") as "few" | "several" | "many";

/**
 * The burnout test: 12 statements in 3 groups, each rated from 1 (never) to 5 (always). Once all are answered it shows
 * the total out of 60, a band, a bar per group, and the optional email form that sends the result.
 */
function BurnoutTest() {
  const t = SCALE[useLang()];
  const [answers, setAnswers] = useState<(number | null)[]>(() => Array(12).fill(null));
  const done = answers.filter((v) => v !== null).length;
  const complete = done === 12;
  const total = answers.reduce<number>((sum, v) => sum + (v ?? 0), 0);
  const groupScore = (gi: number) => answers.slice(gi * 4, gi * 4 + 4).reduce<number>((sum, v) => sum + (v ?? 0), 0);
  const top = GROUPS.reduce((best, g, gi) => (groupScore(gi) > groupScore(GROUPS.indexOf(best)) ? g : best), GROUPS[0]);
  const set = (i: number, v: number) => {
    const next = answers.map((x, j) => (j === i ? v : x));
    if (!complete && next.every((x) => x !== null)) track("burnout_test_complete");
    setAnswers(next);
  };

  return (
    <figure className={`${g.tool} ${styles.test}`} aria-labelledby="burnout-test-title">
      <p id="burnout-test-title" className={g.title}>{t.title}</p>
      <p className={g.hint}>{t.hint}</p>
      <div className={styles.head}>
        <ol className={styles.legend} aria-hidden="true">{t.options.map((o, i) => <li key={o}><b>{i + 1}</b> {o}</li>)}</ol>
        <div className={styles.meter}>
          <span className={styles.meterBar}><span style={{ width: `${(done / 12) * 100}%` }} /></span>
          <span className={styles.meterText} role="status" aria-live="polite">{t.answered(done)}</span>
        </div>
      </div>
      {GROUPS.map((group, gi) => (
        <fieldset key={group} className={styles.group}>
          <legend className={styles.groupName}><span className={styles.groupNum}>{String(gi + 1).padStart(2, "0")}</span>{t.groups[group].name}</legend>
          {t.groups[group].items.map((item, k) => {
            const i = gi * 4 + k;
            return (
              <div key={item} className={styles.item} role="radiogroup" aria-label={item}>
                <span className={styles.itemText}>{item}</span>
                <span className={styles.scale}>
                  {t.options.map((o, v) => (
                    <label key={o} className={styles.dot} title={o}>
                      <input type="radio" name={`burnout-${i}`} value={v + 1} checked={answers[i] === v + 1} onChange={() => set(i, v + 1)} />
                      <span aria-hidden="true">{v + 1}</span>
                      <span className="visually-hidden">{o}</span>
                    </label>
                  ))}
                </span>
              </div>
            );
          })}
        </fieldset>
      ))}
      {complete && (
        <div className={styles.result} role="status" aria-live="polite">
          <p className={styles.resultTitle}>{t.resultTitle}</p>
          <p className={styles.total}><b>{total}</b> {t.of60}</p>
          <p className={styles.band}>{t.bands[burnoutBand(total)]}</p>
          <ul className={styles.bars}>
            {GROUPS.map((group, gi) => (
              <li key={group} className={group === top ? styles.barTop : undefined}>
                <span>{t.groups[group].name}</span>
                <span className={styles.bar}><span style={{ width: `${((groupScore(gi) - 4) / 16) * 100}%` }} /></span>
                <span className={styles.barNum}>{groupScore(gi)}/20</span>
              </li>
            ))}
          </ul>
          <p className={styles.band}>{t.strongest(t.groups[top].name.toLowerCase())}</p>
        </div>
      )}
      {complete && (
        <div className={styles.email}>
          <p className={styles.emailTitle}>{t.emailTitle}</p>
          <p className={g.note}>{t.emailNote}</p>
          <WaitlistForm source="burnout-test" extra={{ burnout: total, burnoutArea: top }} buttonLabel={t.emailButton} />
        </div>
      )}
      <figcaption className={g.note}>{t.note}</figcaption>
    </figure>
  );
}

type Row = { score: number | null; goal: string; habit: string; start: number };
type Plan = Record<AreaKey, Row>;
const KEY = "elegix-year-plan-2027";
const empty = (): Plan => Object.fromEntries(AREA_ORDER.map((a) => [a, { score: null, goal: "", habit: "", start: 0 }])) as Plan;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** One goal and one habit for each of the 6 areas, kept in localStorage and printed as a one-page table. */
function YearPlanner() {
  const lang = useLang();
  const t = TEXT[lang];
  const { AREAS } = useContent();
  const [plan, setPlan] = useState<Plan>(empty);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setPlan({ ...empty(), ...(JSON.parse(raw) as Partial<Plan>) });
    } catch { /* a broken or blocked store just starts empty */ }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(KEY, JSON.stringify(plan)); } catch { /* private mode: nothing to keep */ }
  }, [plan, loaded]);

  const set = (a: AreaKey, patch: Partial<Row>) => setPlan((p) => ({ ...p, [a]: { ...p[a], ...patch } }));
  const scored = AREA_ORDER.filter((a) => plan[a].score !== null);
  const lowest = scored.length === AREA_ORDER.length ? scored.reduce((low, a) => (plan[a].score! < plan[low].score! ? a : low)) : null;

  function print() {
    track("year_plan_print");
    const rows = AREA_ORDER.map((a) => {
      const r = plan[a];
      return `<tr><th>${esc(AREAS[a].name)}</th><td>${r.score ?? ""}</td><td>${esc(r.goal)}</td><td>${esc(r.habit)}</td><td>${esc(t.months[r.start])}</td></tr>`;
    }).join("");
    const w = window.open("", "_blank");
    if (!w) return;
    w.document.write(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(t.printTitle)}</title><style>
      body{font-family:Inter,-apple-system,"Segoe UI",Helvetica,Arial,sans-serif;color:#031c08;margin:32px}
      h1{font-size:22px;font-weight:600;color:#009a44;margin:0 0 20px}
      table{width:100%;border-collapse:collapse;font-size:13px}
      th,td{border:1px solid #cfd6cf;padding:10px;text-align:left;vertical-align:top}
      thead th{background:#f1f5f1;font-weight:600}
      tbody th{width:16%;font-weight:600}
      td:nth-child(2){width:8%;text-align:center}
      p{margin-top:20px;font-size:11px;color:#8a8a8e}
      @page{size:A4 landscape;margin:12mm}
    </style></head><body><h1>${esc(t.printTitle)}</h1><table><thead><tr><th></th><th>${esc(t.score)}</th><th>${esc(t.goal)}</th><th>${esc(t.habit)}</th><th>${esc(t.start)}</th></tr></thead><tbody>${rows}</tbody></table><p>${esc(t.printFoot)}</p></body></html>`);
    w.document.close();
    w.focus();
    w.print();
  }

  return (
    <figure className={`${g.tool} ${styles.planner}`} aria-labelledby="year-plan-title">
      <p id="year-plan-title" className={g.title}>{t.planTitle}</p>
      <p className={g.hint}>{t.planHint}</p>
      <ol className={styles.areas}>
        {AREA_ORDER.map((a) => {
          const r = plan[a];
          const id = `plan-${a}`;
          return (
            <li key={a} className={styles.area} style={{ ["--area" as string]: `var(--${a}-s)` }}>
              <p className={styles.areaName}>{AREAS[a].name}</p>
              <div className={styles.row}>
                <label className={styles.field}>
                  <span>{t.score}</span>
                  <select value={r.score ?? ""} onChange={(e) => set(a, { score: e.target.value ? Number(e.target.value) : null })}>
                    <option value="">–</option>
                    {Array.from({ length: 10 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
                  </select>
                </label>
                <label className={`${styles.field} ${styles.wide}`} htmlFor={`${id}-goal`}>
                  <span>{t.goal}</span>
                  <input id={`${id}-goal`} type="text" maxLength={140} placeholder={t.goalPh} value={r.goal} onChange={(e) => set(a, { goal: e.target.value })} />
                </label>
                <label className={`${styles.field} ${styles.wide}`} htmlFor={`${id}-habit`}>
                  <span>{t.habit}</span>
                  <input id={`${id}-habit`} type="text" maxLength={140} placeholder={t.habitPh} value={r.habit} onChange={(e) => set(a, { habit: e.target.value })} />
                </label>
                <label className={styles.field}>
                  <span>{t.start}</span>
                  <select value={r.start} onChange={(e) => set(a, { start: Number(e.target.value) })}>
                    {t.months.map((m, i) => <option key={m} value={i}>{m}</option>)}
                  </select>
                </label>
              </div>
            </li>
          );
        })}
      </ol>
      {lowest && <p className={g.score} role="status" aria-live="polite">{t.lowest(AREAS[lowest].name)}</p>}
      <div className={styles.actions}>
        <button type="button" className="btn" onClick={print}><RollText>{t.print}</RollText></button>
        <button type="button" className="btn ghost" onClick={() => setPlan(empty())}><RollText>{t.clear}</RollText></button>
      </div>
      <figcaption className={g.note}>{t.saved}</figcaption>
    </figure>
  );
}
