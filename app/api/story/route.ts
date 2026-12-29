import { NextResponse } from "next/server";
import { mailgunConfig, notifyStory, type StorySubmission } from "@/lib/mailgun";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// the 6 life areas, as in lib/content.ts AREA_ORDER
const AREAS = new Set(["health", "people", "meaning", "hobby", "growth", "career"]);

type Body = { name?: unknown; email?: unknown; area?: unknown; story?: unknown; lang?: unknown; page?: unknown; company?: unknown };

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** "Share your story" on /stories: emails the story to the team, who reply to ask for permission before anything is published. */
export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Send the form as JSON." }, { status: 400 });
  }
  const uk = body.lang === "uk";

  // honeypot: real people never fill this hidden field
  if (typeof body.company === "string" && body.company.trim() !== "") return NextResponse.json({ ok: true });

  const name = text(body.name, 120);
  const email = text(body.email, 254).toLowerCase();
  const story = text(body.story, 5000);
  if (!name) return NextResponse.json({ error: uk ? "Напиши, як тебе звати." : "Tell us your name." }, { status: 400 });
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: uk ? "Введи правильний email, наприклад name@example.com." : "Enter a valid email, like name@example.com." }, { status: 400 });
  if (story.length < 40) return NextResponse.json({ error: uk ? "Розкажи трохи більше: хоча б кілька речень." : "Tell us a little more: a few sentences at least." }, { status: 400 });

  if (rateLimited(request)) {
    return NextResponse.json({ error: uk ? "Забагато спроб. Зачекай хвилину й спробуй ще раз." : "Too many tries. Please wait a minute and try again." }, { status: 429 });
  }

  const submission: StorySubmission = {
    name, email, story,
    area: typeof body.area === "string" && AREAS.has(body.area) ? body.area : null,
    lang: uk ? "uk" : "en",
    page: text(body.page, 200) || undefined,
    at: new Date().toISOString(),
  };

  const mailgun = mailgunConfig();
  const webhook = process.env.STORIES_WEBHOOK_URL;
  if (!mailgun && !webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[story] neither Mailgun nor STORIES_WEBHOOK_URL is set; story not sent (dev only)");
      return NextResponse.json({ ok: true, sent: false });
    }
    return NextResponse.json({ error: uk ? "Форма ще не працює. Напиши нам на hello@elegix.net." : "The form isn't working yet. Email us at hello@elegix.net." }, { status: 503 });
  }

  let sent = false;
  if (mailgun) {
    try {
      sent = await notifyStory(mailgun, submission, process.env.MAILGUN_TEST_MODE === "yes");
    } catch (err) {
      console.error("[story] mailgun failed", err);
    }
  }
  if (webhook) {
    try {
      const res = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(submission) });
      if (!res.ok) throw new Error(`webhook responded ${res.status}`);
      sent = true;
    } catch (err) {
      console.error("[story] forwarding failed", err);
    }
  }
  if (!sent) return NextResponse.json({ error: uk ? "Не вдалося надіслати. Спробуй ще раз або напиши на hello@elegix.net." : "We couldn't send it just now. Try again or email hello@elegix.net." }, { status: 502 });
  return NextResponse.json({ ok: true, sent: true });
}

/** Basic per-IP limit: 3 stories a minute per server instance. */
const hits = new Map<string, number[]>();
function rateLimited(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 3;
}
