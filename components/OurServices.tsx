import Image from "next/image";
import { Bone, Bot, Brain, CalendarCheck, Crosshair, Eye, Zap, type LucideIcon } from "lucide-react";
import SectionHeading from "./SectionHeading";

/**
 * "Our Services" – card layout modelled on the supplied sample
 * (icon badge, title, text, photo with a notched "Learn More" pill).
 * Titles, text, images and links are exactly as on the current homepage.
 */

export type Service = {
  title: string;
  text: string;
  href: string;
  image: string;
  alt: string;
  icon: LucideIcon;
};

export const SERVICES: Service[] = [
  {
    title: "Endoscopic / Laser Spine Surgery",
    text: "Minimally invasive spinal surgery using laser and endoscopic tools. Less pain, smaller cuts, faster recovery, and early return to normal life.",
    href: "/Laser.html",
    image: "/images/services/laser-spine-surgery.png",
    alt: "Endoscopic / Laser Spine Surgery",
    icon: Zap,
  },
  {
    title: "Endoscopic Brain Tumor Surgery",
    text: "Safe removal of brain tumors via small openings with endoscopic tools. Reduced trauma and quicker patient recovery.",
    href: "/Brain.html",
    image: "/images/services/endoscopic-brain-tumor-surgery.png",
    alt: "Endoscopic Brain Tumor Surgery",
    icon: Brain,
  },
  {
    title: "Minimal Invasive Spinal Fixation",
    text: "Stabilizes spine through tiny incisions with rods or screws, reducing muscle damage and speeding up healing.",
    href: "/Miniman%20Invasive.html",
    image: "/images/services/minimal-invasive-spinal-fixation.png",
    alt: "Minimal Invasive Spinal Fixation",
    icon: Bone,
  },
  {
    title: "Neuronavigation",
    text: "Computer-assisted navigation for precise brain and spine surgery, improving accuracy and patient safety.",
    href: "/Neuronavigation.html",
    image: "/images/services/neuronavigation.png",
    alt: "Neuronavigation",
    icon: Crosshair,
  },
  {
    title: "Awake Brain Surgery",
    text: "Patient remains awake to monitor vital functions, allowing safe tumor removal near critical brain areas.",
    href: "/Awake.html",
    image: "/images/services/awake-brain-surgery.png",
    alt: "Awake Brain Surgery",
    icon: Eye,
  },
  {
    title: "AI & Robotics",
    text: "AI and robotic systems enhance precision, safety, and decision-making in complex neurosurgeries.",
    href: "/AI.html",
    image: "/images/services/ai-robotics.png",
    alt: "AI & Robotics",
    icon: Bot,
  },
];

const DARK = "#063970"; // ink – matches --color-ink
const ACCENT = "#0078d4"; // brand – matches --color-brand

export function ServiceCard({ s }: { s: Service }) {
  const Icon = s.icon;
  return (
    <a
      href={s.href}
      className="group relative flex flex-col rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10"
    >
      {/* icon sitting in a notch cut into the top edge of the card (as in the sample) */}
      <div className="absolute -top-px left-1/2 -translate-x-1/2" aria-hidden="true">
        <div className="relative flex h-[66px] w-[76px] items-end justify-center rounded-b-full bg-surface pb-[5px]">
          {/* rounded card corners either side of the notch */}
          <span className="absolute top-0 -left-[14px] size-[14px] bg-[radial-gradient(circle_at_0_100%,transparent_14px,var(--color-surface)_14.5px)]" />
          <span className="absolute top-0 -right-[14px] size-[14px] bg-[radial-gradient(circle_at_100%_100%,transparent_14px,var(--color-surface)_14.5px)]" />
          <span className="flex size-14 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:scale-105" style={{ backgroundColor: DARK }}>
            <Icon className="size-6" strokeWidth={1.6} />
          </span>
        </div>
      </div>

      <div className="px-3 pt-[70px] pb-5 text-center">
        <h3 className="text-[17px] font-semibold text-ink">
          {s.title}
        </h3>
        <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{s.text}</p>
      </div>

      {/* photo with notched "Learn More" pill */}
      <div className="relative mt-auto aspect-[4/3] overflow-hidden rounded-xl">
        <Image
          src={s.image}
          alt={s.alt}
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2">
          <div className="relative rounded-b-2xl bg-white px-2 pb-2">
            {/* inverted corners so the notch blends into the card */}
            <span className="absolute top-0 -left-4 size-4 bg-[radial-gradient(circle_at_0_100%,transparent_16px,white_16.5px)]" />
            <span className="absolute top-0 -right-4 size-4 bg-[radial-gradient(circle_at_100%_100%,transparent_16px,white_16.5px)]" />
            <span
              className="block rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap text-white transition-colors group-hover:brightness-110"
              style={{ backgroundColor: ACCENT }}
            >
              Learn More
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}

export default function OurServices() {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-[1100px] px-4">
        <SectionHeading
          eyebrow="Our Services"
          title="Advanced Brain & Spine Care For Every Patient"
          subtitle="Minimally invasive and technology-guided neurosurgery, from endoscopic spine and brain tumor surgery to neuronavigation and awake brain surgery, focused on safer procedures and faster recovery."
        />

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <ServiceCard key={s.title} s={s} />
          ))}
        </div>

        {/* bottom call-to-action – existing "Book Your Appointment" text */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm">
          <span className="flex size-8 items-center justify-center rounded-full text-white" style={{ backgroundColor: ACCENT }} aria-hidden="true">
            <CalendarCheck className="size-4" />
          </span>
          <span className="font-medium" style={{ color: DARK }}>
            Contact your preferred location for booking
          </span>
          <a
            href="https://wa.me/923337574732"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-4 hover:no-underline"
            style={{ color: ACCENT }}
          >
            Book Appointment
          </a>
        </div>
      </div>
    </section>
  );
}
