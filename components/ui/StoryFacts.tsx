import type { Story } from "@/lib/stories";
import { Wheel } from "./Wheel";
import styles from "./StoryFacts.module.css";

/** The strip under a story's header, like the facts panel of a case study: the result in personal terms,
 *  short facts about the person and, when they gave us their scores, their Wheel of Life before and after. */
export function StoryFacts({ story: s, wheelTitle }: { story: Story; wheelTitle: string }) {
  if (!s.result && !s.facts?.length && !s.wheel) return null;
  return (
    <div className={`container ${styles.strip}`}>
      {s.result && (
        <p className={styles.result}>
          <strong>{s.result.value}</strong>
          <span>{s.result.label}</span>
        </p>
      )}
      {s.facts?.length ? (
        <dl className={styles.facts}>
          {s.facts.map((f) => (
            <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
      ) : null}
      {s.wheel && (
        <figure className={styles.wheels}>
          <figcaption>{wheelTitle}</figcaption>
          <div className={styles.pair}>
            {[s.wheel.before, s.wheel.after].map((w) => (
              <div key={w.label} className={styles.wheel}>
                <Wheel scores={w.scores} size={120} label={`${w.label}: ${w.scores.join(", ")}`} />
                <span>{w.label}</span>
              </div>
            ))}
          </div>
        </figure>
      )}
    </div>
  );
}
