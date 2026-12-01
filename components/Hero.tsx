import Image from "next/image";
import NeuronBackground from "./NeuronBackground";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#040813] text-white">
      {/* animated neuron background */}
      <div className="absolute inset-0 -z-10">
        <NeuronBackground />
      </div>
      {/* darken the left side so text stays readable */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#040813]/90 via-[#040813]/45 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-[#040813]/70 to-transparent" />

      <div className="mx-auto flex min-h-[520px] max-w-7xl items-center px-4 py-16 sm:px-6 md:min-h-[78vh] lg:px-8">
        <div className="max-w-xl">
          <h1 className="animate-fade-up">
            <Image
              src="/images/logo.png"
              alt="Dr. Khawar Anwar – Neurosurgeon & Endoscopic Spine Surgeon"
              width={451}
              height={217}
              priority
              className="h-auto w-[280px] brightness-0 invert sm:w-[380px]"
            />
          </h1>

          <p className="animate-fade-up mt-8 font-serif text-xl leading-snug text-[#cfe2ff] [animation-delay:150ms] sm:text-2xl">
            <strong className="font-semibold text-white">Consultant Neurosurgeon</strong> &amp;{" "}
            <strong className="font-semibold text-white">Spine Surgeon</strong>
            <br />
            <span className="italic">PINS / Lahore General Hospital, Lahore</span>
          </p>

          <p className="animate-fade-up mt-4 text-sm tracking-wide text-[#9dbcf0] [animation-delay:300ms] sm:text-base">
            MBBS, MS Neurosurgery, CHPE, FISR · Fellow AO Spine (Switzerland), EANS (Belgium), CNS (USA)
          </p>

          <div className="animate-fade-up mt-10 [animation-delay:450ms]">
            <a
              href="https://wa.me/923337574732"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md bg-[#1d5ea8] px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#1d5ea8]/30 transition hover:-translate-y-0.5 hover:bg-[#074384]"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
