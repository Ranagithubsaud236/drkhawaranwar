import { ArrowUpRight, Check } from "lucide-react";
import type { Block } from "@/lib/content";

/** Renders extracted content blocks with the site's typography. Inline HTML is from our own extracted content. */

const html = (s: string) => ({ __html: s });

const LINK = "[&_a]:font-medium [&_a]:text-brand [&_a]:underline [&_a]:decoration-brand/30 [&_a]:underline-offset-4 hover:[&_a]:decoration-brand [&_strong]:font-semibold [&_strong]:text-ink";

export function Paragraph({ html: h, lead = false }: { html: string; lead?: boolean }) {
  return <p className={`${lead ? "text-[17px] leading-relaxed text-body" : "text-[15.5px] leading-[1.8] text-body"} ${LINK}`} dangerouslySetInnerHTML={html(h)} />;
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3">
      {items.map((it, i) => (
        <li key={i} className={`flex gap-3 text-[15.5px] leading-relaxed text-body ${LINK}`}>
          <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand" aria-hidden="true">
            <Check className="size-3.5" strokeWidth={3} />
          </span>
          <span dangerouslySetInnerHTML={html(it)} />
        </li>
      ))}
    </ul>
  );
}

export function NumberList({ items }: { items: string[] }) {
  return (
    <ol className="grid gap-3">
      {items.map((it, i) => (
        <li key={i} className={`flex gap-3 text-[15.5px] leading-relaxed text-body ${LINK}`}>
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-[12px] font-semibold text-white">{i + 1}</span>
          <span dangerouslySetInnerHTML={html(it)} />
        </li>
      ))}
    </ol>
  );
}

export function RelatedLinks({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="rounded-2xl bg-surface p-6">
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {links.map((l) => (
          <a
            key={l.href + l.label}
            href={l.href}
            className="group inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-medium text-ink transition hover:border-brand hover:bg-brand hover:text-white"
          >
            {l.label}
            <ArrowUpRight className="size-3.5 text-brand transition group-hover:text-white" aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}

export function MapEmbed({ src, title }: { src: string; title?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl shadow-sm ring-1 ring-ink/10">
      <iframe src={src} title={title || "Map"} className="h-[300px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    </div>
  );
}

export function Table({ rows }: { rows: string[][] }) {
  const [head, ...body] = rows;
  return (
    <div className="overflow-x-auto rounded-2xl ring-1 ring-ink/10">
      <table className="w-full text-left text-[14.5px]">
        <thead className="bg-ink text-white">
          <tr>
            {head.map((c, i) => (
              <th key={i} className="px-4 py-3 font-semibold" dangerouslySetInnerHTML={html(c)} />
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((r, i) => (
            <tr key={i} className="odd:bg-white even:bg-surface">
              {r.map((c, j) => (
                <td key={j} className={`px-4 py-3 align-top text-body ${LINK}`} dangerouslySetInnerHTML={html(c)} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Generic block list. Old low-resolution inline images are skipped (each page has an HD hero instead). */
export default function Blocks({ blocks, keepImages = false }: { blocks: Block[]; keepImages?: boolean }) {
  return (
    <div className="space-y-5">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return <Paragraph key={i} html={b.html} />;
          case "h2":
          case "h3":
            return <h3 key={i} className={`pt-2 text-[19px] font-semibold text-ink ${LINK}`} dangerouslySetInnerHTML={html(b.html)} />;
          case "ul":
            return <CheckList key={i} items={b.items} />;
          case "ol":
            return <NumberList key={i} items={b.items} />;
          case "table":
            return <Table key={i} rows={b.rows} />;
          case "map":
            return <MapEmbed key={i} src={b.src} title={b.title} />;
          case "related":
            return <RelatedLinks key={i} title={b.title} links={b.links} />;
          case "img":
            return keepImages ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={i} src={b.src} alt={b.alt} className="w-full rounded-2xl" loading="lazy" />
            ) : null;
        }
      })}
    </div>
  );
}
