"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { useMemo, useState } from "react";

type Card = { slug: string; title: string; date: string; category: string; excerpt: string; image?: string; position?: string; alt: string };

/** Blog listing with category filter chips. Each card opens the full post on its own page. */
export default function BlogIndex({ posts }: { posts: Card[] }) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(posts.map((p) => p.category)))], [posts]);
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? posts : posts.filter((p) => p.category === cat);

  return (
    <section className="bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-[1150px] px-4">
        <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={c === cat}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${c === cat ? "bg-brand text-white shadow-md shadow-brand/30" : "bg-white text-ink ring-1 ring-ink/10 hover:ring-brand hover:text-brand"}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10"
            >
              <span className="relative block aspect-[16/10] overflow-hidden bg-ink">
                {p.image && <Image src={p.image} alt={p.alt || p.title} fill sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" style={{ objectPosition: p.position ?? "50% 35%" }} />}
                <span className="absolute top-3 left-3 rounded-full bg-brand px-3 py-1 text-[11.5px] font-semibold text-white">{p.category}</span>
              </span>
              <span className="flex flex-1 flex-col p-6">
                <span className="flex items-center gap-1.5 text-[12.5px] text-muted">
                  <CalendarDays className="size-3.5" aria-hidden="true" /> {p.date}
                </span>
                <span className="mt-2 text-[17px] leading-snug font-semibold text-ink group-hover:text-brand">{p.title}</span>
                <span className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-muted">{p.excerpt}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand">
                  Read More <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
