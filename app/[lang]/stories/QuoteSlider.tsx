"use client";

import Image from "next/image";
import Link from "@/components/ui/Lang";
import { useEffect, useState } from "react";
import styles from "./stories.module.css";

export type Slide = { quote: string; name: string; role: string; photo?: string; alt: string; position?: string; linkedin?: string; href: string; draft?: boolean };

const DURATION = 8000;

/** One quote at a time, big: the person's photo, their words, name, role and a link to the full story.
 *  The bars under it switch slides and show the time left on the current one; it pauses on hover and focus,
 *  and stays put for people who turned motion off. */
export function QuoteSlider({ slides, readLabel, showLabel, draftLabel }: { slides: Slide[]; readLabel: string; showLabel: string; draftLabel: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    if (paused || still || slides.length < 2) return;
    const id = window.setTimeout(() => setI((n) => (n + 1) % slides.length), DURATION);
    return () => window.clearTimeout(id);
  }, [i, paused, still, slides.length]);

  const s = slides[i];
  return (
    <div className={styles.slider} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <figure className={styles.slide} key={s.href}>
        <div className={styles.slidePhoto}>
          {s.photo
            ? <Image src={s.photo} alt={s.alt} fill sizes="(max-width: 860px) 100vw, 40vw" style={{ objectPosition: s.position ?? "50% 30%" }} />
            : <span className={styles.initials} role="img" aria-label={s.name}>{s.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>}
        </div>
        <div className={styles.slideText}>
          {s.draft && <span className={styles.draft}>{draftLabel}</span>}
          <blockquote className={styles.slideQuote}>“{s.quote}”</blockquote>
          <figcaption className={styles.slideWho}>
            <span className={styles.slideName}>
              {s.name}
              {s.linkedin && (
                <a href={s.linkedin} target="_blank" rel="noopener" className={styles.linkedin} aria-label={`${s.name} on LinkedIn`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" /></svg>
                </a>
              )}
            </span>
            <span className={styles.slideRole}>{s.role}</span>
          </figcaption>
          <Link href={s.href} className={styles.slideLink}>{readLabel}<span className="visually-hidden"> ({s.name})</span></Link>
        </div>
      </figure>
      {slides.length > 1 && (
        <div className={styles.bars} role="group">
          {slides.map((x, n) => (
            <button key={x.href} type="button" className={styles.bar} aria-label={`${showLabel} ${x.name}`} aria-current={n === i}
              onClick={() => setI(n)}>
              <span className={styles.barFill} data-on={n === i} data-run={n === i && !paused && !still} style={{ animationDuration: `${DURATION}ms` }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
