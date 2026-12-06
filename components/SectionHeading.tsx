import { Brain } from "lucide-react";

/** One heading style for every section: optional small tag, bold navy title, short orange bar, optional intro. */
export default function SectionHeading({
  title,
  eyebrow,
  subtitle,
  align = "center",
  dark = false,
}: {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  const center = align === "center";
  return (
    <div className={center ? "text-center" : "text-left"}>
      {eyebrow && (
        <p className={`mb-3 inline-flex items-center gap-2 text-sm font-semibold ${dark ? "text-white" : "text-ink"}`}>
          <Brain className="size-4 text-brand" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${dark ? "text-white" : "text-ink"} ${eyebrow && center ? "mx-auto max-w-3xl lg:text-[44px] lg:leading-tight" : ""}`}>
        {/* each word sits in its own mask and rises in turn when the heading scrolls into view */}
        {title.split(" ").map((w, i, all) => (
          <span key={i}>
            <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
              <span className="rw inline-block" style={{ "--i": i } as React.CSSProperties}>
                {w}
              </span>
            </span>
            {i < all.length - 1 && " "}
          </span>
        ))}
      </h2>
      <span className={`mt-4 block h-1 w-14 rounded-full bg-brand ${center ? "mx-auto" : ""}`} aria-hidden="true" />
      {subtitle && (
        <p className={`mt-4 text-[15px] leading-relaxed ${dark ? "text-white/75" : "text-muted"} ${center ? "mx-auto max-w-2xl" : ""}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
