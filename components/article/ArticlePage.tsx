import PageBanner from "@/components/PageBanner";
import type { Hero, Page } from "@/lib/content";
import { sectionize } from "@/lib/content";
import { faqFromBlocks, faqJsonLd, ldScript } from "@/lib/schema";
import ArticleSections from "./ArticleSections";
import Sidebar from "./Sidebar";

/** Pages that are not treatments/conditions keep the plain navy banner. */
const PLAIN = new Set(["Privavy Policy.html", "locations", "appointment", "neurosurgeon-dha-lahore", "neurosurgeon-allama-iqbal-town-lahore", "neurosurgeon-gujranwala"]);

/** Template for all treatment / condition / location articles. */
export default function ArticlePage({ page, hero }: { page: Page; hero?: Hero }) {
  const { intro, sections } = sectionize(page.blocks ?? []);
  const spine = !PLAIN.has(page.route);

  // service pages: the opening paragraph moves into the banner (same words, new position)
  let lead: string | undefined;
  let body = intro;
  if (spine && intro[0]?.type === "p") {
    lead = intro[0].html;
    body = intro.slice(1);
  }

  const faq = faqFromBlocks(page.blocks ?? []);
  const toc = sections.filter((s) => s.blocks.length > 0).map((s) => ({ id: s.id, heading: s.heading }));
  return (
    <>
      {faq.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(faqJsonLd(faq))} />}
      <PageBanner title={page.h1} crumbs={page.breadcrumb} hero={hero} spine={spine} lead={lead} hook={page.hook} />
      <div className="mx-auto grid max-w-[1150px] gap-12 px-4 py-14 sm:py-16 lg:grid-cols-[minmax(0,1fr)_320px]">
        <article className="min-w-0">
          <ArticleSections intro={body} sections={sections} />

          {/* end-of-article call to action (the original "Book a Consultation" button) */}
          <div className="mt-14 flex flex-col items-start gap-5 rounded-3xl bg-ink p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div>
              <p className="text-xl font-semibold">Book a Consultation</p>
              <p className="mt-1 text-[14px] text-white/75">Call or WhatsApp 0333-7574732 and tell us which clinic and day suits you.</p>
            </div>
            <a
              href="https://wa.me/923337574732"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ripple shrink-0 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold transition hover:bg-brand-dark"
            >
              Book a Consultation
            </a>
          </div>
        </article>
        <Sidebar toc={toc} />
      </div>
    </>
  );
}
