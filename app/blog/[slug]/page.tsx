import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Tag } from "lucide-react";
import ArticleSections from "@/components/article/ArticleSections";
import Sidebar from "@/components/article/Sidebar";
import PageBanner from "@/components/PageBanner";
import { findPost, postHero, posts, sectionize } from "@/lib/content";

/** Individual blog post pages (the original blog showed all posts expanded on one page). */
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}


// pages are pre-rendered from generateStaticParams; allow a blocking render in dev
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = findPost((await params).slug);
  if (!post) return {};
  return { title: `${post.title} | Dr. Khawar Anwar`, description: post.excerpt };
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  const hero = postHero(post);
  const { intro, sections } = sectionize(post.blocks);
  const toc = sections.filter((s) => s.blocks.length > 0).map((s) => ({ id: s.id, heading: s.heading }));
  const recent = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <PageBanner title={post.title} crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog.html" }, { label: post.category }]} hero={hero} />
      <div className="mx-auto grid max-w-[1150px] gap-12 px-4 py-14 sm:py-16 lg:grid-cols-[minmax(0,1fr)_320px]">
        <article className="min-w-0">
          <div className="mb-8 flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 font-medium text-brand">
              <Tag className="size-3.5" aria-hidden="true" /> {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-muted">
              <CalendarDays className="size-4" aria-hidden="true" /> {post.date}
            </span>
          </div>
          <p className="mb-8 border-l-4 border-brand pl-5 text-[17px] leading-relaxed text-ink italic">{post.excerpt}</p>
          <ArticleSections intro={intro} sections={sections} />

          <div className="mt-14 border-t border-ink/10 pt-10">
            <Link href="/blog.html" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark">
              <ArrowLeft className="size-4" aria-hidden="true" /> Back to all articles
            </Link>
            <p className="mt-8 text-lg font-semibold text-ink">More Articles</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {recent.map((p) => {
                const h = postHero(p);
                return (
                  <Link key={p.slug} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-2xl bg-white ring-1 ring-ink/10 transition hover:-translate-y-1 hover:shadow-lg">
                    <span className="relative block aspect-[16/10] bg-ink">
                      {h && <Image src={h.src} alt={h.alt} fill sizes="250px" className="object-cover" style={{ objectPosition: h.position ?? "50% 35%" }} />}
                    </span>
                    <span className="block p-4 text-[14px] leading-snug font-semibold text-ink group-hover:text-brand">{p.title}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </article>
        <Sidebar toc={toc} />
      </div>
    </>
  );
}
