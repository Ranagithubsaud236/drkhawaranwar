"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Site-wide scroll animations, applied automatically to the page content:
 * - section headings rise in line by line (word by word in SectionHeading)
 * - cards slide in from alternating sides with a slight tilt, staggered
 * - photos open like curtains from alternating sides
 * - paragraphs and other blocks fade up
 * - buttons and cards get a sweep of light on hover
 * Only elements below the fold are hidden, so nothing visible ever flickers.
 * Sliders, marquees and scroll rows are left alone. Nothing runs for reduced-motion users.
 */

const SKIP = '[aria-roledescription="carousel"], .animate-marquee, .overflow-x-auto, [data-no-reveal], header, footer, [role="dialog"]';

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.querySelector("main");
    if (!main) return;

    const timers: number[] = [];
    // clipped elements (headings, curtains) count as invisible to the observer, so their parent is watched instead
    const watched = new Map<Element, HTMLElement[]>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          for (const el of watched.get(e.target) ?? []) {
            el.dataset.shown = "";
            // once it has arrived, drop the reveal styles so hover effects behave normally
            const wait = 1900 + (parseInt(el.style.getPropertyValue("--reveal-delay")) || 0);
            timers.push(
              window.setTimeout(() => {
                delete el.dataset.reveal;
                delete el.dataset.dir;
                delete el.dataset.shown;
                el.style.removeProperty("--reveal-delay");
              }, wait),
            );
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const fold = window.innerHeight;
    const ok = (el: Element) => !el.closest(SKIP) && !el.closest("[data-reveal]") && !(el as HTMLElement).dataset.reveal;
    const tag = (el: HTMLElement, kind: string, dir?: "l" | "r", delay = 0) => {
      const r = el.getBoundingClientRect();
      if (r.top < fold) return; // already on screen: leave it as it is
      if (r.height > fold * 0.8) return; // page columns and other tall blocks: animate their contents instead
      el.dataset.reveal = kind;
      if (dir) el.dataset.dir = dir;
      if (delay) el.style.setProperty("--reveal-delay", `${delay}ms`);
      const target = kind === "heading" || kind === "curtain" ? (el.parentElement ?? el) : el;
      const list = watched.get(target);
      if (list) list.push(el);
      else {
        watched.set(target, [el]);
        io.observe(target);
      }
    };

    const run = () => {
      // 1. headings
      main.querySelectorAll<HTMLElement>("h2").forEach((h) => ok(h) && tag(h, "heading"));

      // 2. cards in grids: alternate sides, stagger per row
      main.querySelectorAll<HTMLElement>(".grid").forEach((grid) => {
        if (grid.closest(SKIP)) return;
        Array.from(grid.children).forEach((child, i) => {
          const el = child as HTMLElement;
          if (!ok(el) || el.tagName === "SCRIPT") return;
          tag(el, "card", i % 2 ? "r" : "l", (i % 4) * 110);
        });
      });

      // 3. photos (outside cards): curtain reveal from alternating sides
      let n = 0;
      main.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
        const box = img.parentElement;
        if (!box || box.tagName === "MAIN" || !ok(box)) return;
        if (img.getBoundingClientRect().width < 160) return; // skip logos and avatars
        tag(box, "curtain", n++ % 2 ? "r" : "l");
      });

      // 4. remaining text blocks
      main.querySelectorAll<HTMLElement>("section p, article p, article ul, article ol, details, blockquote, figure").forEach((el) => ok(el) && tag(el, "up"));

      // 5. hover light sweep on buttons and cards (only where it cannot disturb the layout)
      main.querySelectorAll<HTMLElement>('a[class*="rounded"][class*="bg-brand"], button[class*="bg-brand"], .grid > a, .grid > article, .grid > figure').forEach((el) => {
        const pos = getComputedStyle(el).position;
        if (pos === "static" || pos === "relative") el.dataset.shine = "";
      });
    };

    // tag only after the page has loaded and React has finished hydrating (browser idle),
    // otherwise React sees the added attributes as a server/client mismatch
    let idle = 0;
    const start = () => {
      idle = typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(run, { timeout: 1500 }) : window.setTimeout(run, 300);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
      window.clearTimeout(idle);
      timers.forEach((id) => window.clearTimeout(id));
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
