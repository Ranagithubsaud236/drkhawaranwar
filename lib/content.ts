/**
 * Content extracted word-for-word from the original static site (see content/*.json).
 * Pages are keyed by their original path segment, e.g. "sciatica-treatment-lahore" or "Stroke.HTML".
 */
import pagesJson from "@/content/pages.json";
import blogJson from "@/content/blog.json";
import heroJson from "@/content/hero-images.json";

export type Block =
  | { type: "p" | "h2" | "h3"; html: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; rows: string[][] }
  | { type: "map"; src: string; title?: string }
  | { type: "img"; src: string; alt: string }
  | { type: "related"; title: string; links: { label: string; href: string }[] };

export type Crumb = { label: string; href?: string };

export type Page = {
  route: string;
  kind: "article" | "certifications" | "gallery" | "testimonials" | "contact" | "tourism" | "services" | "conditions" | "blog";
  title: string;
  description: string;
  h1: string;
  /** short attention-grabbing line shown in bold in the banner */
  hook?: string;
  breadcrumb?: Crumb[];
  blocks?: Block[];
  items?: { src: string; alt?: string; html?: string; title?: string; text?: string }[];
  intro?: string;
  images?: string[];
  cards?: { href: string; img: string; title: string; text: string }[];
  extraTitle?: string;
};

export type Post = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: string;
  alt: string;
  blocks: Block[];
};

export type Hero = { src: string; alt: string; credit?: string; position?: string };

export const pages = pagesJson as unknown as Record<string, Page>;
export const posts = blogJson as unknown as Post[];
export const heroes = heroJson as unknown as Record<string, Hero>;

/** URL path segments -> page key (handles "Miniman%20Invasive.html" etc.). */
export function findPage(slug: string[]): Page | undefined {
  const key = slug.map((s) => decodeURIComponent(s)).join("/");
  return pages[key];
}

export function findPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function postHero(post: Post): Hero | undefined {
  return heroes[`blog:${post.slug}`] ?? (post.image ? { src: post.image, alt: post.alt || post.title } : undefined);
}

/** href for a page key, encoded the same way the original links were. */
export function pageHref(key: string) {
  return "/" + key.split("/").map(encodeURIComponent).join("/");
}

/** Split blocks into an intro (before the first h2) and h2 sections. */
export function sectionize(blocks: Block[]) {
  const intro: Block[] = [];
  const sections: { id: string; heading: string; blocks: Block[] }[] = [];
  const used = new Set<string>();
  for (const b of blocks) {
    if (b.type === "h2") {
      const plain = b.html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");
      let id = plain.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
      while (used.has(id)) id += "-2";
      used.add(id);
      sections.push({ id, heading: b.html, blocks: [] });
    } else if (sections.length) {
      sections[sections.length - 1].blocks.push(b);
    } else {
      intro.push(b);
    }
  }
  return { intro, sections };
}

export const stripTags = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
