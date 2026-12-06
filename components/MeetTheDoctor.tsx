import Image from "next/image";
import SectionHeading from "./SectionHeading";

/**
 * "Meet the Doctor" – photo left, bio right (layout from the supplied sample).
 * Bio text is the homepage paragraph from the current site, unchanged.
 */
export default function MeetTheDoctor() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1000px] items-center gap-10 px-4 md:grid-cols-[minmax(0,320px)_1fr] md:gap-14">
        <div className="relative mx-auto w-full max-w-[320px]">
          <span className="absolute -right-3 -bottom-3 h-full w-full rounded-sm bg-brand" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-lg shadow-black/10">
            <Image src="/images/dr-khawar-anwar.jpg" alt="Dr. Khawar Anwar" fill sizes="320px" className="object-cover object-top" />
          </div>
        </div>

        <div>
          <SectionHeading title="Meet Dr. Khawar Anwar" align="left" />
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-body">
            <p>
              Dr. Khawar Anwar is a highly skilled neurosurgeon in Lahore with over 14 years of experience, specializing in
              managing complex neurological conditions with precision, care, and a patient-centered approach.
            </p>
            <p>
              He is committed to advancing neurosurgical knowledge and providing trusted medical solutions that inspire
              confidence and hope.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
