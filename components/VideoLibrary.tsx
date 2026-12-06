"use client";

import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";

/** "Video Library" – the 9 homepage videos from the current site, in a scrollable row with a pop-up player. */

const VIDEOS = Array.from({ length: 9 }, (_, i) => `/videos/library/video-${i + 1}.mp4`);

export default function VideoLibrary() {
  const track = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState<string | null>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("button");
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const close = useCallback(() => setPlaying(null), []);
  useEffect(() => {
    if (!playing) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [playing, close]);

  return (
    <section className="bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-[1100px] px-4">
        <SectionHeading title="Video Library" subtitle="Explore our collection of informative videos and engaging podcasts" dark />

        <div className="relative mt-12">
          <div
            ref={track}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {VIDEOS.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setPlaying(src)}
                aria-label={`Play video ${i + 1}`}
                className="group relative aspect-video w-[85%] shrink-0 snap-start overflow-hidden rounded-xl bg-black ring-1 ring-white/10 sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]"
              >
                <video src={`${src}#t=3`} muted playsInline preload="metadata" className="pointer-events-none h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex size-16 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-black/30 transition group-hover:scale-110">
                    <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
                  </span>
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Previous videos"
            className="absolute top-1/2 -left-3 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg transition hover:bg-brand hover:text-white sm:flex lg:-left-6"
          >
            <ChevronLeft className="size-6" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Next videos"
            className="absolute top-1/2 -right-3 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg transition hover:bg-brand hover:text-white sm:flex lg:-right-6"
          >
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
