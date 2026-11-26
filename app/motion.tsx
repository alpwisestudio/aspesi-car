"use client";

import { useEffect } from "react";

// Strato di movimento della pagina:
// - entrata allo scroll (fade + salita + blur) con ritardo a cascata tra fratelli
// - foto che si aprono dal basso
// - header che si compatta e barra di avanzamento dello scroll
// - luce che segue il puntatore sulle card
// Con "riduci movimento" attivo non nasconde né anima nulla.
const REVEAL = [
  "main > section:not(.hero):not([data-no-reveal]) .eyebrow",
  "main > section:not(.hero):not([data-no-reveal]) h2",
  "main > section:not(.hero):not([data-no-reveal]) h2 ~ p",
  "main > section:not(.hero):not([data-no-reveal]) address",
  "main > section:not(.hero):not([data-no-reveal]) .card",
  "main > section:not(.hero):not([data-no-reveal]) dl",
  "main > section:not(.hero):not([data-no-reveal]) ul > li",
  "main > section:not(.hero):not([data-no-reveal]) .photo-zoom",
  "main > section:not(.hero):not([data-no-reveal]) .btn",
].join(",");

export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    // ── Header e barra di avanzamento ──
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        root.toggleAttribute("data-scrolled", y > 24);
        root.style.setProperty("--progress", max > 0 ? (y / max).toFixed(4) : "0");
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    // ── Entrate allo scroll ──
    if (!reduced && "IntersectionObserver" in window) {
      const all = Array.from(document.querySelectorAll<HTMLElement>(REVEAL));
      // niente animazioni annidate: se un antenato si anima già, il figlio no
      const items = all.filter((el) => !all.some((o) => o !== el && o.contains(el)));
      const groups = new Map<Element | null, number>();
      for (const el of items) {
        const i = groups.get(el.parentElement) ?? 0;
        groups.set(el.parentElement, i + 1);
        el.style.setProperty("--i", String(Math.min(i, 6)));
        const photo = el.classList.contains("photo-zoom") && !el.classList.contains("card");
        el.dataset.reveal = photo ? "photo" : "";
      }
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
      );
      items.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    // ── Luce sulle card ──
    const onPointer = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest<HTMLElement>(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    if (window.matchMedia("(hover: hover)").matches) {
      document.addEventListener("pointermove", onPointer, { passive: true });
      cleanups.push(() => document.removeEventListener("pointermove", onPointer));
    }

    return () => {
      cancelAnimationFrame(frame);
      cleanups.forEach((fn) => fn());
    };
  }, []);
  return null;
}
