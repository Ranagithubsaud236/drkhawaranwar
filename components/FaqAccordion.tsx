"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { useState } from "react";

/** Questions on the gradient card: thin dividers, white text, chevrons; "View All FAQs" reveals the rest. */
export default function FaqAccordion({ qa, initial = 4 }: { qa: { q: string; a: string }[]; initial?: number }) {
  const [all, setAll] = useState(false);
  const shown = all ? qa : qa.slice(0, initial);

  return (
    <>
      <div className="mt-6 divide-y divide-white/25 border-b border-white/25">
        {shown.map(({ q, a }) => (
          <details key={q} className="group">
            <summary className="flex cursor-pointer list-none items-center gap-4 py-4 text-[15px] font-semibold text-white sm:py-5 [&::-webkit-details-marker]:hidden">
              <h3 className="flex-1">{q}</h3>
              <ChevronDown className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p
              className="pb-5 text-[14.5px] leading-relaxed text-white/85 [&_a]:font-semibold [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4"
              dangerouslySetInnerHTML={{ __html: a }}
            />
          </details>
        ))}
      </div>

      {qa.length > initial && (
        <div className="mt-7 text-center">
          <button
            type="button"
            onClick={() => setAll((v) => !v)}
            aria-expanded={all}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-ink shadow-md transition hover:bg-brand-soft"
          >
            {all ? "Show Fewer FAQs" : "View All FAQs"}
            <ArrowRight className={`size-4 transition-transform ${all ? "-rotate-90" : ""}`} aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}
