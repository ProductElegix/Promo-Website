"use client";

import Link, { useContent } from "@/components/ui/Lang";
import { useEffect, useState } from "react";
import { AREA_ORDER, type AreaKey } from "@/lib/content";
import { AreaIcon } from "@/components/ui/AreaIcon";
import { AreaTags } from "@/components/ui/AreaTags";
import { Avatar } from "@/components/ui/Avatar";
import { areaVars } from "@/components/ui/areaVars";
import { track } from "@/lib/track";
import hub from "@/app/[lang]/guides/hub.module.css";
import styles from "./stories.module.css";

export type StoryCard = { href: string; title: string; text: string; areas: AreaKey[]; name: string; role: string; photo?: string; result?: { value: string; label: string }; draft?: boolean };

type Labels = { draft: string; all: string; filter: string; /** "{area}" is replaced with the picked area */
  empty: string; share: string };

/** Every story as a card (area tags, title, summary, the person, their result), filtered by life area.
 *  The picked area lives in ?area= so a filtered view can be shared; without JS every story shows. */
export function StoryGrid({ stories, labels }: { stories: StoryCard[]; labels: Labels }) {
  const { AREAS } = useContent();
  const [filter, setFilter] = useState<"all" | AreaKey>("all");

  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("area");
    if (v && (AREA_ORDER as string[]).includes(v)) setFilter(v as AreaKey);
  }, []);

  function pick(f: "all" | AreaKey) {
    setFilter(f);
    track("story_filter", { area: f });
    const url = new URL(window.location.href);
    if (f === "all") url.searchParams.delete("area"); else url.searchParams.set("area", f);
    window.history.replaceState(null, "", url);
  }

  const count = (f: "all" | AreaKey) => (f === "all" ? stories.length : stories.filter((s) => s.areas.includes(f)).length);
  const shown = filter === "all" ? stories : stories.filter((s) => s.areas.includes(filter));

  return (
    <>
      <div className={`${hub.chips} ${styles.chips}`} role="group" aria-label={labels.filter}>
        {(["all", ...AREA_ORDER] as const).map((f) => {
          const area = f === "all" ? null : f;
          return (
            <button key={f} type="button" className={hub.chip} aria-pressed={filter === f} onClick={() => pick(f)} style={area ? areaVars(area) : undefined}>
              {area && <AreaIcon area={area} />}
              {area ? AREAS[area].short : labels.all}
              <span className={hub.chipCount}>{count(f)}</span>
            </button>
          );
        })}
      </div>
      {shown.length ? (
        <ul className={styles.grid}>
          {shown.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className={styles.card}>
                <span className={styles.cardTop}>
                  <span className={styles.cardTags}>{s.draft && <span className={styles.draft}>{labels.draft}</span>}<AreaTags areas={s.areas} /></span>
                  {s.result && <span className={styles.cardResult}><strong>{s.result.value}</strong>{s.result.label}</span>}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className={styles.cardWho}>
                  <Avatar name={s.name} photo={s.photo} size={44} className={styles.cardAvatar} />
                  <span><b>{s.name}</b><span>{s.role}</span></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>{labels.empty.replace("{area}", AREAS[filter as AreaKey].short)} <a href="#share">{labels.share}</a></p>
      )}
    </>
  );
}
