/**
 * Colourful circle holding liquid: two waves flow sideways at different speeds,
 * the liquid level rises and falls, and the whole circle floats gently.
 * All motion stops for reduced-motion visitors (globals.css).
 */

// one wave period is drawn twice so sliding it by half loops seamlessly
const WAVE = "M0 10 Q 25 0 50 10 T 100 10 T 150 10 T 200 10 V 40 H 0 Z";

export default function LiquidCircle({
  children,
  color = "var(--color-brand)",
  delay = 0,
}: {
  children: React.ReactNode;
  color?: string;
  delay?: number;
}) {
  return (
    <span
      className="relative flex size-16 animate-float items-center justify-center overflow-hidden rounded-full bg-white shadow-md ring-2"
      style={{ animationDelay: `${delay}ms`, ["--tw-ring-color" as string]: color } as React.CSSProperties}
    >
      <span className="absolute inset-x-0 bottom-0 h-[62%] animate-wave-rise" style={{ animationDelay: `${delay}ms` }} aria-hidden="true">
        <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="absolute -top-[9px] left-0 h-[14px] w-[200%] animate-wave opacity-50" style={{ color, animationDuration: "6s" }}>
          <path d={WAVE} fill="currentColor" />
        </svg>
        <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="absolute -top-[6px] left-0 h-[12px] w-[200%] animate-wave" style={{ color }}>
          <path d={WAVE} fill="currentColor" />
        </svg>
        <span className="absolute inset-0 top-[4px]" style={{ background: color }} />
      </span>
      <span className="relative z-10 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">{children}</span>
    </span>
  );
}
