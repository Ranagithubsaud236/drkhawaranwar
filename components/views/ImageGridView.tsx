"use client";

import Image from "next/image";
import { Expand } from "lucide-react";
import { useState } from "react";
import Lightbox, { type LightboxItem } from "@/components/Lightbox";

/** Gallery (photos) and Certifications (certificate + description) grids with a lightbox. */
export default function ImageGridView({ items, variant }: { items: LightboxItem[]; variant: "gallery" | "certificates" }) {
  const [open, setOpen] = useState<number | null>(null);
  const cert = variant === "certificates";
  return (
    <section className="bg-surface py-14 sm:py-20">
      <div className={`mx-auto grid max-w-[1150px] gap-6 px-4 sm:grid-cols-2 ${cert ? "lg:grid-cols-3" : "lg:grid-cols-3"}`}>
        {items.map((it, i) => (
          <figure key={it.src} className={`group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10 ${!cert && i % 5 === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`View ${it.alt || "image"} larger`} className={`relative block w-full overflow-hidden ${cert ? "aspect-[4/3] bg-surface" : "aspect-[4/3]"}`}>
              <Image
                src={it.src}
                alt={it.alt}
                fill
                sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                className={`${cert ? "object-contain p-3" : "object-cover"} transition duration-500 group-hover:scale-105`}
              />
              <span className="absolute right-3 bottom-3 flex size-9 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 shadow transition group-hover:opacity-100">
                <Expand className="size-4" aria-hidden="true" />
              </span>
            </button>
            {it.caption && <figcaption className="border-t-2 border-brand/80 p-5 text-[14px] leading-relaxed text-body">{it.caption}</figcaption>}
          </figure>
        ))}
      </div>
      <Lightbox items={items} index={open} onChange={setOpen} />
    </section>
  );
}
