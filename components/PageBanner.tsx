import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import fs from "node:fs";
import path from "node:path";
import type { Crumb, Hero } from "@/lib/content";

// Drop a licensed spine animation at public/videos/spine-hero.mp4 and the service banners use it automatically.
const SPINE_VIDEO = fs.existsSync(path.join(process.cwd(), "public", "videos", "spine-hero.mp4")) ? "/videos/spine-hero.mp4" : null;

/**
 * Inner-page banner with breadcrumb + title.
 * - default: navy band
 * - `spine`: HD spine-model photo with a blue-grey tint, large uppercase title,
 *   lead paragraph and appointment button (service / condition pages)
 * With `hero`, a large rounded HD photo card overlaps the bottom of the banner.
 */
export default function PageBanner({
  title,
  crumbs,
  hero,
  subtitle,
  lead,
  hook,
  spine = false,
}: {
  title: string;
  crumbs?: Crumb[];
  hero?: Hero;
  subtitle?: string;
  /** HTML of the page's opening paragraph (spine variant) */
  lead?: string;
  /** bold one-line hook under the title */
  hook?: string;
  spine?: boolean;
}) {
  const trail: Crumb[] = crumbs && crumbs.length ? crumbs : [{ label: "Home", href: "/" }, { label: title }];

  const breadcrumb = (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm font-medium text-white/80">
      {trail.map((c, i) => (
        <span key={i} className="inline-flex items-center gap-2">
          {i > 0 && <ChevronRight className="size-3.5 text-brand-light" aria-hidden="true" />}
          {i === 0 && <Home className="size-4 text-brand-light" aria-hidden="true" />}
          {c.href && i < trail.length - 1 ? (
            <Link href={c.href} className="hover:text-brand-light">
              {c.label}
            </Link>
          ) : (
            <span aria-current={i === trail.length - 1 ? "page" : undefined} className="text-white">
              {c.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );

  return (
    <>
      {spine ? (
        <section className={`relative isolate overflow-hidden bg-[#4f6f9f] ${hero ? "pb-28 sm:pb-44" : ""}`}>
          {/* continuously moving background: a real video if one is added, otherwise the HD spine photo in slow motion */}
          {SPINE_VIDEO ? (
            <video
              className="absolute inset-0 h-full w-full object-cover grayscale-[40%]"
              src={SPINE_VIDEO}
              poster="/images/heroes/spine-banner.jpg"
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
            />
          ) : (
            <div className="absolute inset-0 animate-spine-drift will-change-transform" aria-hidden="true">
              <Image src="/images/heroes/spine-banner.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[30%_50%] grayscale-[55%] brightness-110" />
            </div>
          )}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 animate-light-sweep bg-gradient-to-r from-transparent via-white/15 to-transparent" aria-hidden="true" />
          {/* blue-grey tint like the reference, darker in the middle so the text stays readable */}
          <div className="absolute inset-0 bg-[#3d6aa8]/60 mix-blend-multiply" aria-hidden="true" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_45%,rgba(6,40,82,0.5),rgba(6,40,82,0.06))]" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1150px] px-4 pt-14 pb-16 text-center sm:pt-20 sm:pb-20">
            {breadcrumb}
            <h1 className="mx-auto mt-5 max-w-5xl text-[34px] leading-[1.1] font-bold tracking-[0.02em] text-white uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] sm:text-[52px] lg:text-[64px]">
              {title}
            </h1>
            {hook && (
              <p className="mx-auto mt-6 max-w-3xl text-[18px] leading-snug font-bold text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] sm:text-[22px]">
                {hook}
              </p>
            )}
            {lead && (
              <p
                className="mx-auto mt-4 max-w-4xl text-[15px] leading-relaxed text-white/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)] sm:text-[17px] [&_a]:underline [&_strong]:font-semibold"
                dangerouslySetInnerHTML={{ __html: lead }}
              />
            )}
            <a
              href="https://wa.me/923337574732"
              target="_blank"
              rel="noopener noreferrer"
              data-shine=""
              className="btn-ripple btn-book mt-8 inline-block rounded-full px-8 py-3.5 text-sm font-bold tracking-[0.12em] uppercase shadow-lg shadow-black/20 transition hover:bg-brand-dark"
            >
              Request Appointment
            </a>
          </div>
        </section>
      ) : (
        <section className={`relative overflow-hidden bg-ink ${hero ? "pb-28 sm:pb-40" : ""}`}>
          <div
            className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:18px_18px]"
            aria-hidden="true"
          />
          <div className="absolute -right-24 -bottom-32 size-80 rounded-full bg-brand-light/20 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1150px] px-4 py-14 text-center sm:py-16">
            {breadcrumb}
            <h1 className="mx-auto mt-4 max-w-4xl text-[32px] leading-tight font-bold tracking-tight text-white sm:text-5xl">{title}</h1>
            <span className="mx-auto mt-5 block h-1 w-14 rounded-full bg-brand" aria-hidden="true" />
            {hook && <p className="mx-auto mt-5 max-w-3xl text-[17px] leading-snug font-bold text-white sm:text-[20px]">{hook}</p>}
            {subtitle && <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-white/75">{subtitle}</p>}
          </div>
        </section>
      )}

      {hero && (
        <div className={`relative z-10 mx-auto max-w-[1150px] px-4 ${spine ? "-mt-24 sm:-mt-40" : "-mt-24 sm:-mt-36"}`}>
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-surface shadow-2xl shadow-ink/25 ring-1 ring-black/5 sm:aspect-[21/8]">
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              priority
              sizes="(min-width: 1150px) 1118px, 100vw"
              className="object-cover"
              style={{ objectPosition: hero.position ?? "50% 35%" }}
            />
          </div>
        </div>
      )}
    </>
  );
}
