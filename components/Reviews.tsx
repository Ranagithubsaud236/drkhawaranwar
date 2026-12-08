"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";

/**
 * Patient reviews – slider of slanted cards: auto-advances, with arrows,
 * dots and touch swipe.
 * Reviews are real: four from the current website, the rest verified-patient
 * reviews from Dr. Khawar Anwar's oladoc.com profile, quoted word for word.
 * A photo is shown only where the reviewer has one; others get a default avatar.
 */

type Review = { text: string; name: string; photo?: string; date?: string; source?: "oladoc" };

const REVIEWS: Review[] = [
  {
    text: "Allahmdulilah Dr Khawar is the best Neuro Surgeon in Lahore. I was diagnosed with Pituitary Adenoma — sir did my surgery and removed the tumor. Today my eyesight is back to normal. He also gave us free consultation on WhatsApp. May Allah bless Dr. Khawar with lots of happiness and success! Love you sir! Faisal Ali from Skardu.",
    name: "Faisal Ali",
    photo: "/images/reviews/faisal-ali.png",
  },
  {
    text: "Amazing experience. Extremely patient, knowledgeable, and compassionate. Took the time to answer every question clearly and made sure I understood next steps properly. I felt genuinely cared for and supported. Highly recommend. 5/5 stars.",
    name: "Mohsin",
    date: "7 months ago",
    source: "oladoc",
  },
  {
    text: "Sound knowledge, truly honest and dedicated neurosurgeon with tons of experience. MashaAllah, Dr. Khawar treats patients with the best ethical practices. May Allah bless him with good health and success. Ameen.",
    name: "Shams Ul Haq",
  },
  {
    text: "He was very polite in profession and by character. He listens, observes and studies patient history very carefully. I am absolutely satisfied. Strongly recommend and five stars.",
    name: "Muhammad",
    date: "4 years ago",
    source: "oladoc",
  },
  {
    text: "Dr. Khawar Anwar is an outstanding neurosurgeon with exceptional surgical skills, deep medical knowledge, and a compassionate approach toward his patients. His professionalism and dedication make him one of the best in his field. Highly recommended!",
    name: "Umar",
    photo: "/images/reviews/umar.png",
  },
  {
    text: "Friendly and caring doctor — very supportive in helping patients and providing accurate information about their condition. I recommended him to others, and they shared the same positive feedback. Truly a dedicated and trustworthy professional.",
    name: "Bilal Ahmed",
  },
  {
    text: "Alhamdulillah I am very much satisfied with the appointment and with the Dr. and even after the appointment Dr sahib's response was nice",
    name: "Asif",
    date: "1 year ago",
    source: "oladoc",
  },
  {
    text: "Good experience doctor was polite cooperative as well.",
    name: "Ijaz",
    date: "4 years ago",
    source: "oladoc",
  },
];

const OLADOC_URL = "https://oladoc.com/pakistan/lahore/dr/neurosurgeon/khawar-anwar/938222";
const INTERVAL = 6000;

function Stars() {
  return (
    <div className="flex justify-center gap-1" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="size-[18px]" aria-hidden="true">
          <path
            d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z"
            fill="#f5c518"
            stroke="#b8860b"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </div>
  );
}

function Avatar({ r }: { r: Review }) {
  return (
    <div className="mx-auto w-fit -rotate-6">
      <div className="relative size-[76px] -skew-x-6 overflow-hidden border-2 border-dotted border-brand bg-brand-soft p-1 shadow-md">
        {r.photo ? (
          <Image src={r.photo} alt={r.name} width={64} height={64} unoptimized className="size-full skew-x-6 rotate-6 object-cover" />
        ) : (
          <svg viewBox="0 0 64 64" className="absolute inset-0 m-auto size-11 skew-x-6 rotate-6 text-ink/70" aria-hidden="true">
            <circle cx="32" cy="22" r="11" fill="currentColor" />
            <path d="M10 56c0-12 10-19 22-19s22 7 22 19z" fill="currentColor" />
          </svg>
        )}
      </div>
    </div>
  );
}

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const paused = useRef(false);
  const touchX = useRef<number | null>(null);
  const go = (step: number) => setIndex((i) => (i + step + REVIEWS.length) % REVIEWS.length);

  // advance automatically; the timer restarts whenever the review changes
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id: ReturnType<typeof setTimeout>;
    const schedule = () => {
      id = setTimeout(() => {
        if (paused.current) schedule();
        else setIndex((i) => (i + 1) % REVIEWS.length);
      }, INTERVAL);
    };
    schedule();
    return () => clearTimeout(id);
  }, [index]);

  return (
    <section className="relative overflow-hidden bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-[920px] px-4 text-center">
        <SectionHeading title="Patient Reviews" />
        <p className="mt-4 text-sm text-muted">
          <a href={OLADOC_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">
            4.8 rating · 98% of 6,899 verified patients satisfied on oladoc
          </a>
        </p>

        {/* slider: slanted cards on a sliding track, with arrows + swipe */}
        <div
          className="relative mt-10"
          onMouseEnter={() => (paused.current = true)}
          onMouseLeave={() => (paused.current = false)}
          onTouchStart={(e) => {
            paused.current = true;
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            paused.current = false;
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          }}
          aria-roledescription="carousel"
          aria-label="Patient reviews"
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out motion-reduce:transition-none"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {REVIEWS.map((rv, i) => (
                <div
                  key={rv.name + i}
                  className="w-full shrink-0 px-6 py-4 sm:px-16"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${REVIEWS.length}`}
                  aria-hidden={i !== index}
                >
                  <div className="h-full -skew-x-2 border border-ink/15 border-l-4 border-l-brand bg-white shadow-[6px_10px_24px_rgba(6,57,112,0.12)] sm:-skew-x-[14deg]">
                    <div className="skew-x-2 px-6 pt-6 pb-8 sm:skew-x-[14deg] sm:px-20 sm:pt-8 sm:pb-10">
                      <div className="text-left text-[90px] leading-[0.6] font-bold text-brand sm:text-[110px]" aria-hidden="true">
                        &ldquo;
                      </div>
                      <blockquote className="mx-auto mt-4 max-w-[560px] text-left text-[15px] leading-relaxed text-body sm:text-[16px]">
                        {rv.text}
                      </blockquote>

                      <div className="mt-8">
                        <Avatar r={rv} />
                        <p className="mt-4 text-base font-semibold tracking-wide text-ink uppercase sm:text-lg">
                          {rv.name}
                        </p>
                        <div className="mt-2">
                          <Stars />
                        </div>
                        {(rv.date || rv.source) && (
                          <p className="mt-2 text-[13px] font-medium text-muted">
                            {rv.date}
                            {rv.source === "oladoc" && <span> · Verified patient, oladoc</span>}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* arrows */}
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous review"
            className="absolute top-1/2 left-0 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-md ring-1 ring-ink/10 transition hover:bg-brand hover:text-white sm:-left-2 sm:size-11"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next review"
            className="absolute top-1/2 right-0 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-md ring-1 ring-ink/10 transition hover:bg-brand hover:text-white sm:-right-2 sm:size-11"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* progress dots */}
        <div className="mt-8 flex justify-center gap-2">
          {REVIEWS.map((rv, i) => (
            <button
              key={rv.name + i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show review ${i + 1}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-brand" : "w-2 bg-ink/20 hover:bg-ink/40"}`}
            />
          ))}
        </div>

        <a
          href="/patient-testimonials.html"
          className="mt-8 inline-block rounded-full bg-brand px-7 py-3 text-xs font-semibold tracking-[0.1em] text-white uppercase transition hover:bg-brand-dark"
        >
          View Testimonials
        </a>
      </div>
    </section>
  );
}
