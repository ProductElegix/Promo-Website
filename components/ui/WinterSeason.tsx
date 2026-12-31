"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Winter holiday theme: on from 23 December to 12 January (both days included, the visitor's own date).
 * While it is on, <html> gets data-season="winter" (the snowflake by the logo, see globals.css) and light
 * snow falls over the page. The snow is a single canvas that never takes clicks, pauses when the tab is
 * hidden, and is not drawn at all with prefers-reduced-motion. Preview any day with ?season=winter.
 */
export function isWinterSeason(d: Date) {
  const m = d.getMonth() + 1, day = d.getDate();
  return (m === 12 && day >= 23) || (m === 1 && day <= 12);
}

export function WinterSeason() {
  const [on, setOn] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const preview = new URLSearchParams(window.location.search).get("season") === "winter";
    if (!preview && !isWinterSeason(new Date())) return;
    document.documentElement.dataset.season = "winter";
    setOn(true);
    return () => { delete document.documentElement.dataset.season; };
  }, []);

  useEffect(() => {
    const el = canvas.current;
    if (!on || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;

    type Flake = { x: number; y: number; r: number; vy: number; sway: number; phase: number; a: number };
    let w = 0, h = 0, flakes: Flake[] = [], frame = 0, last = 0;
    const make = (anywhere: boolean): Flake => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -6,
      r: 1 + Math.random() * 2.2,
      vy: 18 + Math.random() * 34,
      sway: 8 + Math.random() * 18,
      phase: Math.random() * Math.PI * 2,
      a: 0.45 + Math.random() * 0.45,
    });
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      el.width = w * dpr; el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // fewer flakes on phones: about one per 14,000 px², at most 110
      const count = Math.min(110, Math.round((w * h) / 14000));
      flakes = Array.from({ length: count }, (_, i) => flakes[i] ?? make(true));
    };
    const draw = (t: number) => {
      const dt = Math.min((t - (last || t)) / 1000, 0.05);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.phase += dt * 0.8;
        if (f.y > h + 6) Object.assign(f, make(false));
        const x = f.x + Math.sin(f.phase) * f.sway;
        // a cool blue-grey that reads on the light page and on the black sections alike
        ctx.fillStyle = `rgba(170, 186, 204, ${f.a})`;
        ctx.beginPath();
        ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };
    const onVisibility = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (!document.hidden) frame = requestAnimationFrame(draw);
    };
    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [on]);

  if (!on) return null;
  return <canvas ref={canvas} className="winter-snow" aria-hidden="true" />;
}
