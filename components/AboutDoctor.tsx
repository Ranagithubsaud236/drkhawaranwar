import Image from "next/image";
import { ArrowRight, Award, Eye, Target } from "lucide-react";

/**
 * About section – layout inspired by the supplied sample (photo left; tag, heading,
 * text, two feature cards and a button right), with a two-photo collage.
 * Photos and text come from the current About Us page.
 */

const CARDS = [
  {
    href: "#mission",
    icon: Target,
    title: "Our Mission",
    text: "With years of specialized experience, he combines advanced surgical techniques with modern technology to ensure safer procedures, faster recovery, and better outcomes.",
  },
  {
    href: "#vision",
    icon: Eye,
    title: "Our Vision",
    text: "Our vision is to become a center of excellence in neurosurgery, recognized for innovation, precision, and compassionate care.",
  },
];

export default function AboutDoctor() {
  return (
    <section className="overflow-hidden bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1150px] items-center gap-14 px-4 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* ---------- photo collage ---------- */}
        <div className="relative mx-auto w-full max-w-[480px] pb-16 sm:pb-20 lg:mx-0">
          {/* decorative dots */}
          <div
            className="absolute -top-6 -left-6 h-32 w-32 opacity-60 [background-image:radial-gradient(var(--color-brand)_1.5px,transparent_1.5px)] [background-size:14px_14px]"
            aria-hidden="true"
          />
          <div className="absolute top-10 -right-4 bottom-24 left-10 rounded-3xl bg-brand-soft" aria-hidden="true" />

          {/* main photo */}
          <div className="relative aspect-[4/5] w-[78%] overflow-hidden rounded-3xl shadow-xl shadow-ink/15">
            <Image
              src="/images/about-eans.png"
              alt="Dr. Khawar Anwar at the EANS 2024 congress in Sofia"
              fill
              sizes="(min-width: 1024px) 380px, 78vw"
              className="object-cover object-[18%_center]"
            />
          </div>

          {/* second photo, overlapping */}
          <div className="absolute right-0 bottom-0 aspect-[4/3] w-[58%] overflow-hidden rounded-2xl border-[6px] border-white shadow-xl shadow-ink/20">
            <Image
              src="/images/about-presenting.png"
              alt="Dr. Khawar Anwar presenting at the EANS 2024 congress"
              fill
              sizes="(min-width: 1024px) 280px, 58vw"
              className="object-cover object-left"
            />
          </div>

          {/* experience badge */}
          <div className="absolute top-8 right-2 flex max-w-[170px] items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-white shadow-lg shadow-ink/30 sm:right-6">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand">
              <Award className="size-5" aria-hidden="true" />
            </span>
            <span className="text-[13px] leading-tight font-medium">14+ Years of Experience</span>
          </div>
        </div>

        {/* ---------- text ---------- */}
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-1.5 text-sm font-semibold text-brand">About Us</p>
          <h2 className="mt-4 text-3xl leading-tight font-bold tracking-tight text-ink sm:text-[40px]">
            Dr. Khawar Anwar
            <span className="mt-1 block text-[22px] font-semibold text-brand sm:text-[26px]">MBBS, MS Neurosurgery, FACS (USA), FISR</span>
          </h2>
          <span className="mt-5 block h-1 w-14 rounded-full bg-brand" aria-hidden="true" />

          <p className="mt-6 text-[15px] leading-relaxed text-body">
            Meet Dr. Khawar Anwar, a highly skilled neurosurgeon in Lahore with over 14 years of experience. Renowned for his
            expertise and approachable nature, he has earned recognition as one of the leading specialists in his field.
            Holding degrees in MBBS and MS (Neuro Surgery), Dr. Khawar Anwar is adept at managing complex neurological
            conditions with precision and care. With ten years of hands-on experience, he has built a strong reputation for
            delivering trusted medical solutions that inspire patient confidence.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {CARDS.map(({ href, icon: Icon, title, text }) => (
              <a
                key={title}
                href={href}
                className="group flex flex-col rounded-2xl border border-ink/10 bg-surface p-4 transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg hover:shadow-ink/5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-white text-brand shadow-sm">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-[16px] font-semibold text-ink">{title}</h3>
                </div>
                <p className="mt-3 flex-1 rounded-xl bg-white p-3.5 text-[13px] leading-relaxed text-muted">{text}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-brand">
                  Read more
                  <ArrowRight className="size-3.5 rotate-90 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>

          <a
            href="https://wa.me/923337574732"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark"
          >
            Book Appointment
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
