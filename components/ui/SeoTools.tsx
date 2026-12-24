"use client";

import { useEffect, useState } from "react";
import { useContent, useLang } from "./Lang";
import { AREA_ORDER, type AreaKey } from "@/lib/content";
import type { SeoToolName } from "@/lib/seo-pages";
import { BurnoutCheck, GuideTool } from "./GuideTool";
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
    emailTitle: "Get your result and a 3-step plan by email",
    emailNote: "Optional. We'll send your result and three steps for this week, and add you to the Elegix early access list. Unsubscribe any time.",
    emailButton: "Send my result",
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
    emailTitle: "Отримай результат і план із 3 кроків на пошту",
    emailNote: "За бажанням. Ми надішлемо твій результат і три кроки на цей тиждень та додамо тебе до списку раннього доступу Elegix. Відписатися можна будь-коли.",
    emailButton: "Надіслати результат",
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

function BurnoutTest() {
  const t = TEXT[useLang()];
  return (
    <BurnoutCheck after={(count) => (
      <div className={styles.email}>
        <p className={styles.emailTitle}>{t.emailTitle}</p>
        <p className={g.note}>{t.emailNote}</p>
        <WaitlistForm source="burnout-test" extra={{ burnout: count }} buttonLabel={t.emailButton} />
      </div>
    )} />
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
