"use client";

import { ChevronLeft, ChevronRight, Volume2, VolumeX, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";

/**
 * "Video Library" – tall video cards in a white frame (client's reference design): each clip plays silently
 * while it is on screen, has a mute/unmute button in the corner and a name tag at the bottom.
 * The row slides by itself every few seconds, pauses while the visitor hovers, touches or listens,
 * and has arrows. Clicking a card opens the full video with controls.
 */

const VIDEOS = Array.from({ length: 9 }, (_, i) => ({
  src: `/videos/library/video-${i + 1}.mp4`,
  label: `Podcast, Episode ${i + 1}`,
}));

const AUTO_MS = 4000;

export default function VideoLibrary({ bg = "bg-surface" }: { bg?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const [unmuted, setUnmuted] = useState<number | null>(null);
  const [hold, setHold] = useState(false); // hover / touch / keyboard focus pauses the auto-slide

  const cards = () => [...(track.current?.querySelectorAll<HTMLElement>("[data-card]") ?? [])];

  const scroll = useCallback((dir: 1 | -1) => {
    const el = track.current;
    const first = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !first) return;
    const step = first.offsetWidth + 20;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    const atStart = el.scrollLeft <= 8;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  }, []);

  // auto-slide (off for reduced motion, while paused, while a clip has sound, or while the pop-up is open)
  useEffect(() => {
    if (hold || unmuted !== null || playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => scroll(1), AUTO_MS);
    return () => clearInterval(id);
  }, [hold, unmuted, playing, scroll]);

  // play only the clips that are on screen, to save data and battery
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target.querySelector("video");
          if (!v) continue;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }
      },
      { threshold: 0.6 },
    );
    cards().forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  // only one clip may have sound at a time
  useEffect(() => {
    cards().forEach((c, i) => {
      const v = c.querySelector("video");
      if (v) v.muted = i !== unmuted;
    });
  }, [unmuted]);

  const close = useCallback(() => setPlaying(null), []);
  useEffect(() => {
    if (!playing) return;
    setUnmuted(null); // eslint-disable-line react-hooks/set-state-in-effect -- silence the cards while the full video plays
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [playing, close]);

  const arrow =
    "absolute top-[42%] z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg ring-1 ring-ink/10 transition hover:bg-brand hover:text-white";

  return (
    <section className={`${bg} py-16 sm:py-20`}>
      <div className="mx-auto max-w-[1200px] px-4">
        <SectionHeading title="Video Library" subtitle="Dr. Khawar Anwar explains brain and spine conditions, surgery and recovery in plain words." />

        <div
          className="relative mt-12"
          onMouseEnter={() => setHold(true)}
          onMouseLeave={() => setHold(false)}
          onTouchStart={() => setHold(true)}
          onTouchEnd={() => setTimeout(() => setHold(false), 3000)}
          onFocus={() => setHold(true)}
          onBlur={() => setHold(false)}
        >
          <div ref={track} className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {VIDEOS.map(({ src, label }, i) => (
              <div
                key={src}
                data-card=""
                className="w-[78%] shrink-0 snap-start rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-ink/5 sm:w-[calc((100%-20px)/2)] md:w-[calc((100%-40px)/3)] lg:w-[calc((100%-60px)/4)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-ink">
                  <button type="button" onClick={() => setPlaying(src)} aria-label={`Watch ${label} with sound`} className="absolute inset-0 cursor-pointer">
                    <video src={src} muted loop playsInline preload="metadata" className="pointer-events-none h-full w-full object-cover" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setUnmuted((u) => (u === i ? null : i))}
                    aria-label={unmuted === i ? "Mute video" : "Turn sound on"}
                    aria-pressed={unmuted === i}
                    className="absolute top-3 left-3 flex size-9 items-center justify-center rounded-full bg-white/90 text-ink shadow transition hover:bg-white"
                  >
                    {unmuted === i ? <Volume2 className="size-4" aria-hidden="true" /> : <VolumeX className="size-4" aria-hidden="true" />}
                  </button>

                  <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-lg bg-white/95 p-2.5 shadow-md">
                    <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-brand-soft">
                      <Image src="/images/doctor/dr-khawar-suit-cutout.webp" alt="" fill sizes="40px" className="scale-[1.9] object-cover object-[50%_12%] [transform-origin:50%_0%]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[13.5px] font-bold text-ink">Dr. Khawar Anwar</span>
                      <span className="block truncate text-[12px] text-muted">{label}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button type="button" onClick={() => scroll(-1)} aria-label="Previous videos" className={`${arrow} -left-2 lg:-left-5`}>
            <ChevronLeft className="size-6" />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next videos" className={`${arrow} -right-2 lg:-right-5`}>
            <ChevronRight className="size-6" />
          </button>
        </div>
      </div>

      {playing && (
        <div role="dialog" aria-modal="true" aria-label="Video player" className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4" onClick={close}>
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={close}
              aria-label="Close video"
              className="absolute -top-12 right-0 flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand"
            >
              <X className="size-6" />
            </button>
            <video src={playing} controls autoPlay playsInline className="aspect-video w-full rounded-xl bg-black" />
          </div>
        </div>
      )}
    </section>
  );
}
