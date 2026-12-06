"use client";

import { Play, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

/** Patient testimonial videos: cards with preview frame, opens a pop-up player. */
export default function VideoGridView({ items }: { items: { src: string; title?: string; text?: string }[] }) {
  const [playing, setPlaying] = useState<string | null>(null);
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
    <section className="bg-surface py-14 sm:py-20">
      <div className="mx-auto grid max-w-[1150px] gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((v, i) => (
          <button
            key={v.src}
            type="button"
            onClick={() => setPlaying(v.src)}
            className="group overflow-hidden rounded-2xl bg-white text-left shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10"
            aria-label={`Play ${v.title || "video"} ${i + 1}`}
          >
            <span className="relative block aspect-video bg-ink">
              <video src={`${v.src}#t=2`} muted playsInline preload="metadata" className="pointer-events-none h-full w-full object-cover opacity-85 transition group-hover:opacity-100" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-16 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-black/30 transition group-hover:scale-110">
                  <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
                </span>
              </span>
            </span>
            <span className="block p-5">
              <span className="block text-[16px] font-semibold text-ink">{v.title}</span>
              {v.text && <span className="mt-1.5 block text-[13.5px] leading-relaxed text-muted">{v.text}</span>}
            </span>
          </button>
        ))}
      </div>

      {playing && (
        <div role="dialog" aria-modal="true" aria-label="Video player" className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4" onClick={close}>
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={close} aria-label="Close video" className="absolute -top-12 right-0 flex size-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand">
              <X className="size-6" />
            </button>
            <video src={playing} controls autoPlay playsInline className="max-h-[80vh] w-full rounded-xl bg-black" />
          </div>
        </div>
      )}
    </section>
  );
}
