import Image from "next/image";
import SectionHeading from "./SectionHeading";

/**
 * "Conditions We Treat" – photo tile grid modelled on the
 * elitespinespecialists.com "Featured Services" section.
 * Each tile shows only the condition name over its photo.
 */

export type Condition = {
  title: string;
  href: string;
  image: string;
};

const CONDITIONS: Condition[] = [
  { title: "Brain Tumor", href: "/Brain%20Tumor.HTML", image: "/images/conditions/brain-tumor.png" },
  { title: "Backache", href: "/Backache.HTML", image: "/images/conditions/backache.png" },
  { title: "Sciatica", href: "/sciatica-treatment-lahore/", image: "/images/conditions/sciatica-leg-pain.jpg" },
  { title: "Neck Pain", href: "/Neck%20Pain.HTML", image: "/images/conditions/neck-pain.png" },
  { title: "Headache", href: "/Headache.HTML", image: "/images/conditions/headache.png" },
  { title: "Stroke", href: "/Stroke.HTML", image: "/images/conditions/stroke.png" },
  { title: "Spinal Disk Herniation", href: "/Spinal%20Disk.HTML", image: "/images/conditions/spinal-disk-herniation.png" },
];

const NAVY = "bg-ink";
const TILE = "aspect-[4/3] sm:aspect-[5/4]";

export function Tile({ c }: { c: Condition }) {
  return (
    <a
      href={c.href}
      className={`group relative flex ${TILE} items-center justify-center overflow-hidden px-5 text-center text-white focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand`}
    >
      <Image
        src={c.image}
        alt={c.title}
        fill
        sizes="(min-width: 1024px) 250px, (min-width: 640px) 50vw, 100vw"
        className="object-cover saturate-[0.8] transition-transform duration-700 group-hover:scale-105"
      />
      {/* navy overlay, turns solid on hover */}
      <div className={`absolute inset-0 ${NAVY} opacity-60 transition-opacity duration-300 group-hover:opacity-95 group-focus-visible:opacity-95`} />

      <div className="relative flex flex-col items-center">
        <h3 className="text-lg font-semibold tracking-wide uppercase drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)]">
          {c.title}
        </h3>
        <span className="mt-0 inline-block max-h-0 overflow-hidden rounded-full bg-brand px-4 text-[11px] font-semibold tracking-[0.1em] text-white uppercase opacity-0 transition-all duration-300 group-hover:mt-3 group-hover:max-h-10 group-hover:py-1.5 group-hover:opacity-100 group-focus-visible:mt-3 group-focus-visible:max-h-10 group-focus-visible:py-1.5 group-focus-visible:opacity-100">
          Learn More
        </span>
      </div>
    </a>
  );
}

export default function ConditionsWeTreat() {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-[1000px] px-4">
        <SectionHeading title="Conditions We Treat" />

        <div className="mt-10 grid grid-cols-1 gap-[3px] bg-white p-[3px] shadow-xl shadow-black/10 sm:grid-cols-2 lg:grid-cols-4">
          {CONDITIONS.map((c) => (
            <Tile key={c.title} c={c} />
          ))}

          {/* highlighted tile – existing "Book Your Appointment" block */}
          <a
            href="https://wa.me/923337574732"
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex ${TILE} flex-col items-center justify-center px-5 text-center text-white ${NAVY}`}
          >
            <h3 className="text-lg font-semibold tracking-wide uppercase">Book Your Appointment</h3>
            <span className="mt-3 inline-block rounded-full bg-brand px-5 py-2 text-[11px] font-semibold tracking-[0.1em] text-white uppercase transition-colors group-hover:bg-brand-dark">
              Book Appointment
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
