import { Eye, Target, type LucideIcon } from "lucide-react";

/** Full "Our Mission" and "Our Vision" text from the current About Us page, unchanged. */

const BLOCKS: { id: string; icon: LucideIcon; title: string; paragraphs: string[] }[] = [
  {
    id: "mission",
    icon: Target,
    title: "Our Mission",
    paragraphs: [
      "Dr. Khawar Anwar is a highly respected Neurosurgeon & Spine Surgeon in Lahore, specialising in minimally invasive brain and spine surgery and recognized for his expertise in precision neurosurgery and commitment to patient-centered care. With years of specialized experience, he combines advanced surgical techniques with modern technology to ensure safer procedures, faster recovery, and better outcomes. His approach focuses not only on delivering successful treatments but also on providing compassionate support, making patients feel comfortable and confident throughout their journey. By dedicating his career to minimally invasive brain and spine surgery, Dr. Khawar Anwar continues to set new standards of excellence in neurosurgical care in Lahore.",
    ],
  },
  {
    id: "vision",
    icon: Eye,
    title: "Our Vision",
    paragraphs: [
      "We aim to build trust and authority in the field of neurosurgery by integrating innovative surgical techniques with the highest standards of patient care. Our approach is deeply patient-centric, ensuring that every individual receives personalized treatment tailored to their unique condition and needs. By focusing on compassion, transparency, and advanced medical practices, we strive to provide not only successful surgical outcomes but also an overall experience that prioritizes comfort and confidence. With a strong commitment to excellence in healthcare, our mission is to set new benchmarks in neurosurgery while maintaining the trust and respect of our patients and community.",
      "Our vision is to become a center of excellence in neurosurgery, recognized for innovation, precision, and compassionate care. We strive to redefine how brain and spine conditions are treated by adopting the most advanced surgical technologies, minimally invasive techniques, and evidence-based practices. Beyond treatment, our vision is to build long-lasting trust with patients and their families by offering holistic support, clear communication, and a patient-first approach.",
    ],
  },
];

export default function MissionVision() {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1150px] gap-6 px-4 lg:grid-cols-2">
        {BLOCKS.map(({ id, icon: Icon, title, paragraphs }) => (
          <article id={id} key={id} className="scroll-mt-28 rounded-3xl border-t-4 border-brand bg-white p-7 shadow-sm ring-1 ring-ink/5 sm:p-9">
            <div className="flex items-center gap-4">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-[28px]">{title}</h2>
            </div>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-body">
              {paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
