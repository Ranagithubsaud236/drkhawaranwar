"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";

/** "Our Gallery" – text and photos exactly as on the current homepage, with an auto-playing slider. */

const PHOTOS = [
  "/images/gallery/p1.png",
  "/images/gallery/p2.png",
  "/images/gallery/p3.png",
  "/images/gallery/p4.png",
  "/images/gallery/p5.png",
  "/images/gallery/p6.png",
  "/images/gallery/g4.jpg",
  "/images/gallery/p7.png",
  "/images/gallery/p8.png",
];

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const paused = useRef(false);
  const go = (n: number) => setIndex((n + PHOTOS.length) % PHOTOS.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => {
      if (!paused.current) setIndex((i) => (i + 1) % PHOTOS.length);
    }, 4500);
    return () => clearTimeout(id);
  }, [index]);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1100px] items-center gap-10 px-4 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionHeading title="Our Gallery" align="left" />
          <p className="mt-6 text-[15px] leading-relaxed text-body">
            Our gallery is a reflection of the journey we share with our patients, visitors, and dedicated medical team.
            Each photograph captures not just a moment in time but also the emotions, achievements, and milestones that
            define our hospital’s story. From the warmth of patient care to the professionalism of our doctors and staff,
            every image speaks about the trust and confidence placed in us. You will find glimpses of our hospital events,
            awareness campaigns, training sessions, and celebrations that highlight our commitment to both healthcare and
            community service.
          </p>
        </div>

        <div
          className="relative"
          onMouseEnter={() => (paused.current = true)}
          onMouseLeave={() => (paused.current = false)}
          aria-roledescription="carousel"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface shadow-xl shadow-ink/10">
            {PHOTOS.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt={`Gallery Image ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 530px, 100vw"
                className={`object-cover transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
                aria-hidden={i !== index}
              />
            ))}
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow transition hover:bg-brand hover:text-white"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next photo"
              className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow transition hover:bg-brand hover:text-white"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
          <div className="mt-5 flex justify-center gap-2">
            {PHOTOS.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-brand" : "w-2 bg-ink/20 hover:bg-ink/40"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
