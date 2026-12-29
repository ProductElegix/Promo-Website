"use client";

import { useState, type FormEvent } from "react";
import Link, { useContent, useLang } from "@/components/ui/Lang";
import { AREA_ORDER } from "@/lib/content";
import { track } from "@/lib/track";
import { RollText } from "@/components/ui/RollText";
import styles from "./stories.module.css";

export type ShareLabels = {
  name: string; email: string; area: string; anyArea: string; story: string; storyHint: string;
  send: string; sending: string; ok: string; failed: string;
  /** the line under the button, around the Privacy Policy link */
  consentBefore: string; consentLink: string; consentAfter: string;
};

type Status = { kind: "idle" | "ok" | "err"; text: string };

/** "Share your story": name, email, the area that slipped and a few sentences. It goes to the team by email,
 *  and nothing is published until we've talked and the person has approved every word. */
export function ShareStoryForm({ labels: t }: { labels: ShareLabels }) {
  const { AREAS } = useContent();
  const lang = useLang();
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle", text: "" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setBusy(true);
    setStatus({ kind: "idle", text: "" });
    try {
      const res = await fetch("/api/story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang, page: window.location.pathname }),
      });
      const out = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(out.error || t.failed);
      track("story_submit", { area: data.area || "none" });
      setStatus({ kind: "ok", text: t.ok });
      form.reset();
    } catch (err) {
      setStatus({ kind: "err", text: err instanceof Error ? err.message : t.failed });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} data-clarity-mask="true">
      <div className={styles.formRow}>
        <label className={styles.field}><span>{t.name}</span><input name="name" autoComplete="name" required maxLength={120} /></label>
        <label className={styles.field}><span>{t.email}</span><input name="email" type="email" inputMode="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <label className={styles.field}>
        <span>{t.area}</span>
        <select name="area" defaultValue="">
          <option value="">{t.anyArea}</option>
          {AREA_ORDER.map((a) => <option key={a} value={a}>{AREAS[a].short}</option>)}
        </select>
      </label>
      <label className={styles.field}>
        <span>{t.story}</span>
        <textarea name="story" rows={6} required minLength={40} maxLength={5000} placeholder={t.storyHint} />
      </label>
      {/* honeypot for bots */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="visually-hidden" aria-hidden="true" />
      <div className={styles.formFoot}>
        <button type="submit" className="btn lime" disabled={busy}>{busy ? t.sending : <RollText>{t.send}</RollText>}</button>
        <p className={styles.consent}>{t.consentBefore} <Link href="/privacy">{t.consentLink}</Link>{t.consentAfter}</p>
      </div>
      <p className={`${styles.msg} ${styles[status.kind]}`} role="status" aria-live="polite">{status.text}</p>
    </form>
  );
}
