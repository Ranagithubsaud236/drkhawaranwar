import Image from "next/image";
import SectionHeading from "./SectionHeading";

/**
 * Certifications – auto-scrolling horizontal strip.
 * Names, sub-text and logos are exactly as on the current homepage.
 */

type Cert = { name: string; sub?: string; logo: string; alt: string };

const CERTS: Cert[] = [
  { name: "European Association of Neurosurgery", logo: "/images/certifications/l1.jpg", alt: "EANS" },
  { name: "World Spinal Column Society", logo: "/images/certifications/l2.jpg", alt: "WSCS" },
  { name: "Good Clinical Practices", sub: "London School of hygiene & Tropical Medicine", logo: "/images/certifications/l7.jpg", alt: "LSHTM" },
  { name: "Pakistan Medical & Dental Council", logo: "/images/certifications/l10.jpg", alt: "PMDC" },
  { name: "Congress of Neurological Surgeons USA", logo: "/images/certifications/l4.jpg", alt: "CNS" },
  { name: "EACCME Certification Europe", logo: "/images/certifications/l9.jpg", alt: "EACCME" },
  { name: "AO Spine Switzerland", logo: "/images/certifications/l3.jpg", alt: "AO Spine" },
  { name: "Society of Neuro-Oncology", logo: "/images/certifications/l5.jpg", alt: "PASNO" },
  { name: "Pakistan Society of Neurosurgeons", logo: "/images/certifications/l6.jpg", alt: "PSN" },
];

function CertCard({ c, hidden }: { c: Cert; hidden?: boolean }) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className="flex w-[230px] shrink-0 flex-col items-center rounded-2xl bg-white px-5 py-6 text-center shadow-sm ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-[250px]"
    >
      <div className="relative h-24 w-full">
        <Image src={c.logo} alt={hidden ? "" : c.alt} fill sizes="250px" className="object-contain" />
      </div>
      <h3 className="mt-4 text-[15px] leading-snug font-semibold text-ink">{c.name}</h3>
      {c.sub && <p className="mt-1 text-xs text-muted">{c.sub}</p>}
    </li>
  );
}

export default function Certifications() {
  return (
    <section className="overflow-hidden bg-surface py-16 sm:py-20">
      <div className="px-4">
        <SectionHeading title="Certifications" />
      </div>

      <div className="group relative mt-12 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:overflow-x-auto">
        {/* list is rendered twice so the loop is seamless */}
        <ul className="flex w-max gap-6 py-3 animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {CERTS.map((c) => (
            <CertCard key={c.name} c={c} />
          ))}
          {CERTS.map((c) => (
            <CertCard key={`${c.name}-dup`} c={c} hidden />
          ))}
        </ul>
      </div>
    </section>
  );
}
