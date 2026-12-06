import { AlertTriangle, ChevronDown, HelpCircle } from "lucide-react";
import type { Block } from "@/lib/content";
import { stripTags } from "@/lib/content";
import Blocks, { Paragraph } from "./Blocks";

type Section = { id: string; heading: string; blocks: Block[] };

const isFaq = (h: string) => /frequently asked|faq/i.test(stripTags(h));
const isAlert = (h: string) => /emergency|warning sign|red flag|when to seek urgent/i.test(stripTags(h));

/** FAQ: h3 question followed by its answer blocks -> accordion. */
function Faq({ blocks }: { blocks: Block[] }) {
  const qa: { q: string; a: Block[] }[] = [];
  const lead: Block[] = [];
  for (const b of blocks) {
    if (b.type === "h3") qa.push({ q: b.html, a: [] });
    else if (qa.length) qa[qa.length - 1].a.push(b);
    else lead.push(b);
  }
  return (
    <div className="space-y-3">
      {lead.length > 0 && <Blocks blocks={lead} />}
      {qa.map(({ q, a }, i) => (
        <details key={i} className="group rounded-2xl border border-ink/10 bg-white open:border-brand/40 open:shadow-md open:shadow-ink/5" {...(i === 0 ? { open: true } : {})}>
          <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 text-[16px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
            <HelpCircle className="size-5 shrink-0 text-brand" aria-hidden="true" />
            <span className="flex-1" dangerouslySetInnerHTML={{ __html: q }} />
            <ChevronDown className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="px-5 pb-5 pl-[52px]">
            <Blocks blocks={a} />
          </div>
        </details>
      ))}
    </div>
  );
}

export default function ArticleSections({ intro, sections }: { intro: Block[]; sections: Section[] }) {
  return (
    <div className="space-y-12">
      {intro.length > 0 && (
        <div className="space-y-5">
          {intro.map((b, i) =>
            b.type === "p" ? <Paragraph key={i} html={b.html} lead={i === 0} /> : <Blocks key={i} blocks={[b]} />,
          )}
        </div>
      )}

      {sections.map((s) => {
        if (isAlert(s.heading)) {
          return (
            <section key={s.id} id={s.id} className="scroll-mt-28 rounded-2xl border-l-4 border-red-500 bg-red-50 p-6 sm:p-7">
              <h2 className="flex items-center gap-3 text-[22px] font-bold text-red-700">
                <AlertTriangle className="size-6 shrink-0" aria-hidden="true" />
                <span dangerouslySetInnerHTML={{ __html: s.heading }} />
              </h2>
              <div className="mt-4">
                <Blocks blocks={s.blocks} />
              </div>
            </section>
          );
        }
        const onlyRelated = s.blocks.length === 0;
        return (
          <section key={s.id} id={s.id} className="scroll-mt-28">
            {!onlyRelated && (
              <>
                <h2 className="text-[24px] leading-snug font-extrabold tracking-tight text-ink sm:text-[27px]" dangerouslySetInnerHTML={{ __html: s.heading }} />
                <span className="mt-3 mb-6 block h-1 w-12 rounded-full bg-brand" aria-hidden="true" />
              </>
            )}
            {isFaq(s.heading) ? <Faq blocks={s.blocks} /> : <Blocks blocks={s.blocks} />}
          </section>
        );
      })}
    </div>
  );
}
