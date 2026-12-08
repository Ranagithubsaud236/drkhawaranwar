import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import CountUp from "@/components/CountUp";

/**
 * "Meet the Doctor" – photo card with name tag on the left, a hook headline, bio,
 * specialties checklist and buttons on the right, then a navy stats bar
 * (layout from the client's reference). Every fact matches the rest of the site.
 */

const SPECIALTIES = [
  { label: "Brain tumour surgery (incl. pituitary & skull base)", href: "/brain-tumor-surgery-lahore" },
  { label: "Endoscopic (keyhole) spine surgery", href: "/endoscopic-spine-surgery-lahore" },
  { label: "Slip disc & sciatica treatment", href: "/slip-disc-treatment-lahore" },
  { label: "Endoscopic brain surgery", href: "/endoscopic-brain-surgery-lahore" },
  { label: "Minimally invasive spinal fixation", href: "/Miniman%20Invasive.html" },
  { label: "Brain aneurysm & haemorrhage", href: "/vascular-neurosurgery-lahore" },
  { label: "Spinal stenosis & spondylolisthesis", href: "/spinal-stenosis-surgery-lahore" },
  { label: "Spinal fractures & trauma", href: "/spinal-fracture-surgery-lahore" },
];

const STATS = [
  { value: 14, suffix: "+", label: "Years of Experience" },
  { value: 3, label: "Clinic Locations" },
  { value: 3, label: "International Fellowships" },
  { value: 7, label: "International Courses" },
];

export default function MeetTheDoctor() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1150px] items-center gap-12 px-4 md:grid-cols-[minmax(0,400px)_1fr] md:gap-16">
        {/* photo card with accent bar and name tag */}
        <div className="relative mx-auto w-full max-w-[400px] pb-8">
          <span className="absolute top-6 -left-3 h-[55%] w-1.5 rounded-full bg-brand" aria-hidden="true" />
          <span className="absolute -top-4 -right-4 size-28 rounded-3xl bg-brand-soft" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-ink/20">
            <Image
              src="/images/heroes/dr-khawar-g3.jpg"
              alt="Dr. Khawar Anwar at work in the neurosurgery department"
              fill
              sizes="(min-width: 768px) 400px, 90vw"
              className="object-cover object-[45%_40%]"
            />
          </div>
          <div className="absolute inset-x-8 bottom-0 rounded-2xl bg-ink px-5 py-3.5 text-center text-white shadow-xl shadow-ink/30">
            <p className="text-[15px] font-extrabold">Dr. Khawar Anwar</p>
            <p className="mt-0.5 text-[12px] text-white/75">MBBS, MS Neurosurgery, FACS (USA), FISR</p>
          </div>
        </div>

        {/* text */}
        <div>
          <p className="text-[12px] font-bold tracking-[0.16em] text-brand uppercase">Consultant Neurosurgeon &amp; Spine Surgeon</p>
          <h2 className="mt-3 text-[30px] leading-[1.15] font-extrabold tracking-tight text-ink sm:text-[38px]">
            When it&rsquo;s your brain or spine, <span className="text-brand">the surgeon you choose changes everything.</span>
          </h2>

          <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-body">
            <p>
              <strong className="text-ink">Dr. Khawar Anwar</strong> has spent over <strong className="text-ink">14 years</strong> operating on
              the brain and spine, from delicate tumours at the base of the skull to slipped discs that make every step painful.
              Trained internationally through <strong className="text-ink">AO Spine (Switzerland), EANS (Belgium) and CNS (USA)</strong>, and a
              Fellow of the American College of Surgeons, he brings world-class techniques to patients in Lahore and Gujranwala.
            </p>
            <p>
              His promise is simple: <strong className="text-ink">surgery only when it is truly needed</strong>, done through the smallest possible
              opening, with time taken to explain every option. That is why patients travel to him from across Pakistan and abroad.
            </p>
          </div>

          <p className="mt-7 text-[14px] font-bold text-ink">Dr. Khawar specialises in:</p>
          <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {SPECIALTIES.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="group flex items-start gap-2.5 text-[14px] leading-snug text-body transition hover:text-brand">
                  <span className="mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white">
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://wa.me/923337574732"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ripple btn-book inline-flex items-center gap-2 rounded-full px-7 py-3 text-[13px] font-bold tracking-[0.08em] uppercase shadow-lg shadow-[#ffd700]/40 transition"
            >
              Book a Consultation
            </a>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink/15 px-6 py-[10px] text-[13px] font-bold text-ink transition hover:border-brand hover:text-brand"
            >
              Learn More <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* stats bar */}
      <div className="mx-auto mt-16 max-w-[1150px] px-4">
        <dl className="grid grid-cols-2 gap-3 rounded-3xl bg-gradient-to-br from-ink via-[#074384] to-ink-soft p-3 shadow-xl shadow-ink/20 sm:p-4 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="rounded-2xl bg-white/[0.07] px-4 py-6 text-center ring-1 ring-white/10">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-[34px] leading-none font-extrabold text-white sm:text-[40px]">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
              <dd className="mt-2 text-[11.5px] font-bold tracking-[0.12em] text-brand-light uppercase">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
