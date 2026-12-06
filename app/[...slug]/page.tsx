import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "@/components/article/ArticlePage";
import PageBanner from "@/components/PageBanner";
import BlogIndex from "@/components/views/BlogIndex";
import ContactView from "@/components/views/ContactView";
import ImageGridView from "@/components/views/ImageGridView";
import { ConditionsView, ServicesView } from "@/components/views/ListingViews";
import TourismView from "@/components/views/TourismView";
import VideoGridView from "@/components/views/VideoGridView";
import { findPage, heroes, pages, postHero, posts } from "@/lib/content";

/**
 * Every page of the original site, served at its original URL
 * (e.g. /sciatica-treatment-lahore, /Stroke.HTML, /medical%20tourisem.html).
 */
export function generateStaticParams() {
  return Object.keys(pages).map((key) => ({ slug: key.split("/") }));
}


// pages are pre-rendered from generateStaticParams; allow a blocking render in dev
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/[...slug]">): Promise<Metadata> {
  const page = findPage((await params).slug);
  if (!page) return {};
  return { title: page.title || page.h1, description: page.description || undefined };
}

export default async function SitePage({ params }: PageProps<"/[...slug]">) {
  const page = findPage((await params).slug);
  if (!page) notFound();

  switch (page.kind) {
    case "article":
      return <ArticlePage page={page} hero={heroes[page.route]} />;

    case "certifications":
      return (
        <>
          <PageBanner title={page.h1} />
          <ImageGridView variant="certificates" items={(page.items ?? []).map((c) => ({ src: c.src, alt: c.alt || "Certificate", caption: (c.html ?? "").replace(/<[^>]+>/g, "") }))} />
        </>
      );

    case "gallery":
      return (
        <>
          <PageBanner title={page.h1} />
          <ImageGridView variant="gallery" items={(page.items ?? []).map((g, i) => ({ src: g.src, alt: g.alt || `Gallery photo ${i + 1}` }))} />
        </>
      );

    case "testimonials":
      return (
        <>
          <PageBanner title={page.h1} subtitle={page.intro} />
          <VideoGridView items={(page.items ?? []).map((v) => ({ src: v.src, title: v.title, text: v.text }))} />
        </>
      );

    case "contact":
      return (
        <>
          <PageBanner title={page.h1} />
          <ContactView intro={page.intro ?? ""} />
        </>
      );

    case "tourism":
      return (
        <>
          <PageBanner title={page.h1} hero={heroes[page.route]} />
          <TourismView page={page} />
        </>
      );

    case "services":
      return (
        <>
          <PageBanner title={page.h1} />
          <ServicesView page={page} />
        </>
      );

    case "conditions":
      return (
        <>
          <PageBanner title={page.h1} />
          <ConditionsView page={page} />
        </>
      );

    case "blog":
      return (
        <>
          <PageBanner title={page.h1} />
          <BlogIndex posts={posts.map((p) => ({ slug: p.slug, title: p.title, date: p.date, category: p.category, excerpt: p.excerpt, image: postHero(p)?.src, position: postHero(p)?.position, alt: p.alt }))} />
        </>
      );
  }
}
