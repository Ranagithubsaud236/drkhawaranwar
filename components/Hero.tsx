import fs from "node:fs";
import path from "node:path";
import BrainHeadAnimation from "./BrainHeadAnimation";

// Drop the licensed Getty clip here and the hero switches to it automatically.
const VIDEO_FILE = "videos/hero.mp4";
const hasVideo = fs.existsSync(path.join(process.cwd(), "public", VIDEO_FILE));

/**
 * Hero banner modelled on sandiegoneuropsychology.com:
 * dark band, centred name + copper tagline on the left,
 * a 16:9 video panel on the right.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0e1920]">
      <div className="relative mx-auto flex max-w-[1000px] flex-col md:block md:h-[400px]">
        {/* text block */}
        <div className="relative z-10 px-4 pt-10 pb-6 text-center md:absolute md:top-1/2 md:left-0 md:w-[400px] md:-translate-y-1/2 md:p-0 lg:w-[430px]">
          {/* headline rises line by line, then the text and button fade up one after another */}
          <h1 className="text-white">
            <span className="block overflow-hidden pb-1">
              <span className="block animate-line-up text-[26px] leading-tight font-bold tracking-tight [animation-delay:250ms] sm:text-[30px]">
                Dr. Khawar Anwar
              </span>
            </span>
            <span className="mt-1 block overflow-hidden pb-1">
              <span className="block animate-line-up text-[17px] leading-tight font-light text-white/90 [animation-delay:450ms] sm:text-[21px]">
                MBBS, MS Neurosurgery, FACS (USA), FISR
              </span>
            </span>
          </h1>
          <p className="animate-fade-up mt-4 text-[14px] leading-snug font-bold text-white [animation-delay:700ms] sm:text-[16px]">
            Satisfied &middot; Highly Skilled Neurosurgeon &middot; Internationally Recognized
          </p>
          <p className="animate-fade-up mt-4 text-[16px] leading-snug font-bold text-brand [animation-delay:850ms] sm:text-[19px]">
            Consultant Neurosurgeon &amp; Spine Surgeon
            <br />
            <span className="font-bold text-white/80 italic">PINS / Lahore General Hospital, Lahore</span>
          </p>
          <div className="animate-fade-up mt-6 [animation-delay:1000ms]">
            <a
              href="https://wa.me/923337574732"
              target="_blank"
              rel="noopener noreferrer"
              data-shine=""
              className="btn-ripple inline-block rounded-full bg-brand px-7 py-3 text-xs font-bold tracking-[0.12em] text-white uppercase shadow-lg shadow-black/30 transition hover:bg-brand-dark"
            >
              Book Appointment
            </a>
          </div>
        </div>

        {/* video panel (right side, like the reference) */}
        <div className="relative aspect-video w-full animate-hero-media md:absolute md:top-[20px] md:left-[51%] md:h-[360px] md:w-[640px] md:[mask-image:linear-gradient(to_right,transparent,black_14%,black_88%,transparent)]">
          {hasVideo ? (
            <video
              className="block h-full w-full object-cover"
              src={`/${VIDEO_FILE}`}
              autoPlay
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
            />
          ) : (
            <BrainHeadAnimation />
          )}
        </div>
      </div>
    </section>
  );
}
