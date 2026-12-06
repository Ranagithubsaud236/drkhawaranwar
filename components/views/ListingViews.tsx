import ArticleSections from "@/components/article/ArticleSections";
import { Tile } from "@/components/ConditionsWeTreat";
import { SERVICES, ServiceCard } from "@/components/OurServices";
import type { Page } from "@/lib/content";
import { sectionize } from "@/lib/content";

const SERVICE_IMAGES = [...["s1", "s2", "s3", "s5", "s4"].map((s) => `/images/services-page/${s}.png`), "/images/services/ai-robotics.png"];

/** Services page: the six service cards from the original Services page, in the homepage card design. */
export function ServicesView({ page }: { page: Page }) {
  const cards = page.cards ?? [];
  return (
    <section className="bg-surface pt-20 pb-16 sm:pb-20">
      <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-x-6 gap-y-10 px-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c, i) => (
          <ServiceCard
            key={c.title}
            s={{ title: c.title, text: c.text, href: c.href, image: SERVICE_IMAGES[i] ?? SERVICES[i].image, alt: c.title, icon: SERVICES[i]?.icon ?? SERVICES[0].icon }}
          />
        ))}
      </div>
    </section>
  );
}

const CONDITION_IMAGES: Record<string, string> = {
  "/sciatica-treatment-lahore": "/images/conditions/backache.png",
  "/cervical-spondylosis-treatment-lahore": "/images/conditions/neck-pain.png",
  "/Headache.HTML": "/images/conditions/headache.png",
  "/Stroke.HTML": "/images/conditions/stroke.png",
  "/brain-tumor-surgery-lahore": "/images/conditions/brain-tumor.png",
  "/slip-disc-treatment-lahore": "/images/conditions/spinal-disk-herniation.png",
};

/** Conditions page: condition tiles, then the Terms and Conditions text that lives on the same original page. */
export function ConditionsView({ page }: { page: Page }) {
  const { intro, sections } = sectionize(page.blocks ?? []);
  return (
    <>
      <section className="bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-[1100px] px-4">
          <div className="grid grid-cols-1 gap-[3px] bg-white p-[3px] shadow-xl shadow-black/10 sm:grid-cols-2 lg:grid-cols-3">
            {(page.cards ?? []).map((c) => (
              <Tile key={c.title} c={{ title: c.title, href: c.href, image: CONDITION_IMAGES[c.href] ?? "/images/conditions/backache.png" }} />
            ))}
          </div>
        </div>
      </section>
      {page.extraTitle && (
        <section className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-[860px] px-4">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">{page.extraTitle}</h2>
            <span className="mt-4 mb-8 block h-1 w-14 rounded-full bg-brand" aria-hidden="true" />
            <ArticleSections intro={intro} sections={sections} />
          </div>
        </section>
      )}
    </>
  );
}
