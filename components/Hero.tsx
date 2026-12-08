import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Home hero – one fixed design (no slider): light band, text on the left,
 * Dr. Khawar Anwar cut out on a blue circle on the right (layout from the client's reference).
 * On load the text rises in line by line and the photo slides in from the right.
 */

const LINES = ["Consultant Neurosurgeon & Spine Surgeon", "PINS / Lahore General Hospital, Lahore", "Visiting Consultant, Farooq Hospital DHA"];

const d = (ms: number) => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f7f9fc] via-[#eef3f9] to-[#e3ebf5]">
      {/* soft decorative shapes */}
      <div className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-brand/5" aria-hidden="true" />
      <div
        className="pointer-events-none absolute right-[30%] bottom-12 hidden size-40 opacity-40 [background-image:radial-gradient(var(--color-brand)_1.5px,transparent_1.5px)] [background-size:14px_14px] md:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1150px] items-end gap-6 px-6 pt-12 md:min-h-[560px] md:grid-cols-[1.1fr_0.9fr] md:px-14 md:pt-0">
        {/* text */}
        <div className="self-center text-center md:py-16 md:text-left">
          <p className="animate-fade-up text-[12px] font-bold tracking-[0.16em] text-brand uppercase" style={d(100)}>
            Neurosurgeon &amp; Spine Surgeon in Lahore
          </p>
          <h1 className="mt-3 overflow-hidden pb-1">
            <span className="block animate-line-up text-[36px] leading-[1.08] font-extrabold tracking-tight text-ink sm:text-[46px] lg:text-[54px]" style={d(200)}>
              Dr. Khawar Anwar
            </span>
          </h1>
          <div className="mt-4 space-y-1">
            {LINES.map((l, n) => (
              <span key={l} className="block overflow-hidden">
                <span className="block animate-line-up text-[15px] font-bold text-brand sm:text-[17px]" style={d(380 + n * 110)}>
                  {l}
                </span>
              </span>
            ))}
            <span className="block overflow-hidden">
              <span className="block animate-line-up text-[15px] font-extrabold text-ink sm:text-[17px]" style={d(380 + LINES.length * 110)}>
                MBBS, MS Neurosurgery, FACS (USA), FISR
              </span>
            </span>
          </div>
          <p className="mt-5 animate-fade-up text-[15px] font-extrabold text-ink sm:text-[16px]" style={d(800)}>
            Satisfied &middot; Highly Skilled Neurosurgeon &middot; Internationally Recognized
          </p>
          <p className="mx-auto mt-2 max-w-[480px] animate-fade-up text-[14.5px] leading-relaxed text-muted md:mx-0" style={d(900)}>
            Over 14 years of advanced brain and complex spine surgery. Fellowships with AO Spine (Switzerland), EANS (Belgium) and
            CNS (USA).
          </p>
          <div className="mt-7 flex animate-fade-up flex-wrap justify-center gap-3 md:justify-start" style={d(1050)}>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink/15 bg-white px-6 py-[10px] text-[13px] font-bold text-ink transition hover:border-brand hover:text-brand"
            >
              About Dr. Khawar <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* doctor on a blue circle */}
        <div className="relative mx-auto flex h-[400px] w-full max-w-[420px] items-end justify-center sm:h-[480px] md:h-[540px] md:max-w-none">
          <div
            className="absolute bottom-[-6%] left-1/2 aspect-square w-[92%] max-w-[470px] -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-light via-brand to-ink shadow-[0_30px_60px_-20px_rgba(6,57,112,0.55)]"
            aria-hidden="true"
          />
          <div className="absolute bottom-[-6%] left-1/2 aspect-square w-[104%] max-w-[530px] -translate-x-1/2 rounded-full border-2 border-dashed border-brand/25" aria-hidden="true" />
          <div className="relative h-full w-full animate-hero-media">
            <Image
              src="/images/doctor/dr-khawar-suit-cutout.webp"
              alt="Dr. Khawar Anwar, Consultant Neurosurgeon & Spine Surgeon"
              fill
              priority
              sizes="(min-width: 768px) 460px, 90vw"
              className="object-contain object-bottom drop-shadow-[0_18px_30px_rgba(6,57,112,0.35)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
