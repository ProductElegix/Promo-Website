import type { Story } from "@/lib/stories";
import type { UI } from "@/lib/ui";
import { Wheel } from "./Wheel";
import styles from "./StoryFacts.module.css";

/** The story template's strip under the header, the same on every story: the result on a lime card, then
 *  3 facts in a fixed order (what they do, the area that slipped, what helped), and, when the person gave us
 *  their scores, their Wheel of Life before and after on a row of its own. */
export function StoryFacts({ story: s, t }: { story: Story; t: Pick<UI, "storyProfile" | "wheelBeforeAfter"> }) {
  const facts = (["does", "slipped", "helped"] as const).map((k) => ({ label: t.storyProfile[k], value: s.profile[k] }));
  return (
    <div className={`container ${styles.strip}`}>
      <p className={styles.result}>
        <strong>{s.result.value}</strong>
        <span>{s.result.label}</span>
      </p>
      <dl className={styles.facts}>
        {facts.map((f) => (
          <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
        ))}
      </dl>
      {s.wheel && (
        <figure className={styles.wheels}>
          <figcaption>{t.wheelBeforeAfter}</figcaption>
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
