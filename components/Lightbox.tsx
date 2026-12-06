"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect } from "react";

export type LightboxItem = { src: string; alt: string; caption?: string };

/** Full-screen image viewer with keyboard navigation. */
export default function Lightbox({ items, index, onChange }: { items: LightboxItem[]; index: number | null; onChange: (i: number | null) => void }) {
  const close = useCallback(() => onChange(null), [onChange]);
  const go = useCallback((d: number) => index !== null && onChange((index + d + items.length) % items.length), [index, items.length, onChange]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, go]);

  if (index === null) return null;
  const it = items[index];
  return (
    <div role="dialog" aria-modal="true" aria-label="Image viewer" className="fixed inset-0 z-[60] flex flex-col bg-black/90 p-4" onClick={close}>
      <div className="flex items-center justify-between text-sm text-white/70">
        <span>
          {index + 1} / {items.length}
        </span>
        <button type="button" onClick={close} aria-label="Close" className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand">
          <X className="size-6" />
        </button>
      </div>
      <div className="relative my-4 flex-1" onClick={(e) => e.stopPropagation()}>
        <Image src={it.src} alt={it.alt} fill sizes="100vw" className="object-contain" />
      </div>
      {it.caption && (
        <p className="mx-auto max-w-3xl text-center text-[14px] leading-relaxed text-white/85" onClick={(e) => e.stopPropagation()}>
          {it.caption}
        </p>
      )}
      <button type="button" onClick={(e) => (e.stopPropagation(), go(-1))} aria-label="Previous" className="absolute top-1/2 left-3 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand">
        <ChevronLeft className="size-7" />
      </button>
      <button type="button" onClick={(e) => (e.stopPropagation(), go(1))} aria-label="Next" className="absolute top-1/2 right-3 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand">
        <ChevronRight className="size-7" />
      </button>
    </div>
  );
}
