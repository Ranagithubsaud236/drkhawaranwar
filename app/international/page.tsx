import type { Metadata } from "next";
import Image from "next/image";
import { Award, BookOpen, Globe, GraduationCap, Mic, Plane } from "lucide-react";
import LiquidCircle from "@/components/LiquidCircle";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import VideoLibrary from "@/components/VideoLibrary";
import ImageGridView from "@/components/views/ImageGridView";
import { pages, stripTags } from "@/lib/content";

export const metadata: Metadata = {
  title: "International Recognition, Certificates & Work | Dr. Khawar Anwar, Neurosurgeon Lahore",
  description:
    "Dr. Khawar Anwar's international fellowships (AO Spine Switzerland, EANS Belgium, CNS USA), FACS (USA), international certificates, conference presentations and videos.",
};

/** Certificates from international bodies (CNS, WFNS, WSCS, ESNR, IANA, AO Spine, SPIN, Maldives conference). */
const INTERNATIONAL_CERTS = ["c2", "c3", "c4", "c5", "c7", "c8", "c9", "c10", "c11", "c13", "c14"];

const HIGHLIGHTS = [
  { icon: GraduationCap, title: "FACS (USA)", text: "Fellow of the American College of Surgeons." },
  { icon: Globe, title: "3 International Fellowships", text: "AO Spine (Switzerland), EANS (Belgium) and CNS (USA)." },
  { icon: BookOpen, title: "7 International Courses", text: "Advanced training attended with international neurosurgical bodies." },
  { icon: Award, title: "International Awards", text: "Recognised for research and academic contributions abroad." },
];

const MEMBERSHIPS = [
  { name: "European Association of Neurosurgical Societies (EANS)", logo: "/images/certifications/l1.jpg" },
  { name: "Congress of Neurological Surgeons (CNS), USA", logo: "/images/certifications/l4.jpg" },
  { name: "AO Spine, Switzerland", logo: "/images/certifications/l3.jpg" },
  { name: "World Spinal Column Society (WSCS)", logo: "/images/certifications/l2.jpg" },
  { name: "EACCME Certification, Europe", logo: "/images/certifications/l9.jpg" },
  { name: "Good Clinical Practice, London School of Hygiene & Tropical Medicine", logo: "/images/certifications/l7.jpg" },
];

const WORK = [
  {
    icon: Mic,
    title: "EANS Congress 2024, Sofia (Bulgaria)",
    text: "Attended and presented at the annual congress of the European Association of Neurosurgical Societies.",
    image: "/images/about-presenting.png",
    alt: "Dr. Khawar Anwar presenting at the EANS 2024 congress",
  },
  {
    icon: Award,
    title: "Maldives Brain and Spine Conference 2019",
    text: "Presented a research paper and was awarded a Certificate of Appreciation.",
    image: "/images/certificates/c14.png",
    alt: "Certificate of Appreciation, Maldives Brain and Spine Conference 2019",
  },
  {
    icon: GraduationCap,
    title: "CNS Neurosurgical Emergencies Course 2025 (USA)",
    text: "Completed the Congress of Neurological Surgeons course, earning 11.25 AMA PRA Category 1 Credits™.",
    image: "/images/certificates/c2.png",
    alt: "CNS Neurosurgical Emergencies Course 2025 certificate",
  },
  {
    icon: Plane,
    title: "International Patients",
    text: "Patients travel from abroad for brain and spine surgery in Lahore, with help on reports, visas and stay.",
    image: "/images/about-eans.png",
    alt: "Dr. Khawar Anwar at the EANS 2024 congress",
    href: "/medical%20tourisem.html",
  },
];

export default function InternationalPage() {
  const certs = (pages["Certifications.html"]?.items ?? [])
    .filter((c) => INTERNATIONAL_CERTS.some((id) => c.src.endsWith(`/${id}.png`)))
    .map((c) => ({ src: c.src, alt: c.alt || "Certificate", caption: stripTags(c.html ?? "") }));

  return (
    <>
      <PageBanner
        title="International Recognition"
        hook="Trained in Europe and the USA, recognised worldwide, and treating patients in Lahore."
        subtitle="International fellowships, certificates, conference work and videos from Dr. Khawar Anwar, Consultant Neurosurgeon & Spine Surgeon."
      />

      {/* highlights */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-[1150px] gap-5 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="rounded-2xl bg-surface p-6 ring-1 ring-ink/5">
              <LiquidCircle color={["#0078d4", "#074384", "#0a5ca8", "#3b82f6"][i % 4]} delay={i * 600}>
                <Icon className="size-6" aria-hidden="true" />
              </LiquidCircle>
              <p className="mt-4 text-lg font-extrabold text-ink">{title}</p>
              <p className="mt-1 text-[14px] leading-relaxed text-body">{text}</p>
            </div>
          ))}
        </div>

        <ul className="mx-auto mt-12 grid max-w-[1150px] gap-4 px-4 sm:grid-cols-2 lg:grid-cols-3">
          {MEMBERSHIPS.map((m) => (
            <li key={m.name} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-ink/10">
              <div className="relative h-14 w-20 shrink-0">
                <Image src={m.logo} alt="" fill sizes="80px" className="object-contain" />
              </div>
              <span className="text-[14px] font-semibold text-ink">{m.name}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* certificates */}
      <section id="certificates" className="scroll-mt-28 bg-surface pt-14 sm:pt-20">
        <div className="mx-auto max-w-[1150px] px-4">
          <SectionHeading title="International Certificates" subtitle="Courses, memberships and awards from international neurosurgical societies. Click any certificate to enlarge it." />
        </div>
        <ImageGridView variant="certificates" items={certs} />
        <p className="-mt-6 pb-14 text-center text-sm sm:pb-16">
          <a href="/Certifications.html" className="font-semibold text-brand underline underline-offset-4">
            See all certificates
          </a>
        </p>
      </section>

      {/* videos */}
      <div id="videos" className="scroll-mt-28">
        <VideoLibrary bg="bg-white" />
      </div>

      {/* international work */}
      <section id="work" className="scroll-mt-28 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1150px] px-4">
          <SectionHeading title="International Work" subtitle="Conferences, presentations and training abroad, and care for patients who travel to Lahore." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {WORK.map(({ icon: Icon, title, text, image, alt, href }) => {
              const body = (
                <>
                  <div className="relative aspect-[16/9] bg-surface">
                    <Image src={image} alt={alt} fill sizes="(min-width: 640px) 560px, 100vw" className={image.includes("/certificates/") ? "object-contain p-4" : "object-cover object-top"} />
                  </div>
                  <div className="flex gap-4 p-6">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-extrabold text-ink">{title}</h3>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-body">{text}</p>
                    </div>
                  </div>
                </>
              );
              const cls = "block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/10 transition hover:-translate-y-1 hover:shadow-xl";
              return href ? (
                <a key={title} href={href} className={cls}>
                  {body}
                </a>
              ) : (
                <article key={title} className={cls}>
                  {body}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
