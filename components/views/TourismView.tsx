import Image from "next/image";
import { CheckCircle2, Globe2 } from "lucide-react";
import type { Block, Page } from "@/lib/content";
import { sectionize, stripTags } from "@/lib/content";
import ArticleSections from "@/components/article/ArticleSections";
import { Paragraph } from "@/components/article/Blocks";
import WhatsAppForm from "./WhatsAppForm";

/** Medical tourism: intro, benefit cards, countries, FAQ, enquiry form. */
export default function TourismView({ page }: { page: Page }) {
  const { intro, sections } = sectionize(page.blocks ?? []);
  const why = sections.find((s) => /why choose/i.test(s.heading));
  const from = sections.find((s) => /serve patients/i.test(s.heading));
  const rest = sections.filter((s) => s !== why && s !== from);

  // benefit cards: h3 + following paragraph
  const lead: Block[] = [];
  const benefits: { title: string; text: string }[] = [];
  for (const b of why?.blocks ?? []) {
    if (b.type === "h3") benefits.push({ title: stripTags(b.html).replace(/^✔\s*/, ""), text: "" });
    else if (b.type === "p" && benefits.length) benefits[benefits.length - 1].text = b.html;
    else lead.push(b);
  }
  const countries = (from?.blocks ?? []).filter((b) => b.type === "p").map((b) => stripTags((b as { html: string }).html));
  const flags = page.images ?? [];

  return (
    <>
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1150px] px-4">
          <div className="mx-auto max-w-3xl text-center">
            {intro.map((b, i) => (b.type === "p" ? <Paragraph key={i} html={b.html} lead /> : null))}
          </div>

          {why && (
            <div className="mt-14">
              <h2 className="text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl" dangerouslySetInnerHTML={{ __html: why.heading }} />
              <span className="mx-auto mt-4 block h-1 w-14 rounded-full bg-brand" aria-hidden="true" />
              <div className="mx-auto mt-6 max-w-3xl text-center">
                {lead.map((b, i) => (b.type === "p" ? <Paragraph key={i} html={b.html} /> : null))}
              </div>
              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {benefits.map((b) => (
                  <div key={b.title} className="rounded-2xl border border-ink/10 bg-surface p-6 transition hover:-translate-y-1 hover:border-brand/40 hover:bg-white hover:shadow-lg hover:shadow-ink/5">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-brand text-white">
                      <CheckCircle2 className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-[17px] font-semibold text-ink">{b.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted" dangerouslySetInnerHTML={{ __html: b.text }} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {from && (
        <section className="bg-ink py-14 sm:py-16">
          <div className="mx-auto max-w-[1150px] px-4 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl" dangerouslySetInnerHTML={{ __html: from.heading }} />
            <span className="mx-auto mt-4 block h-1 w-14 rounded-full bg-brand" aria-hidden="true" />
            <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-4">
              {countries.map((c, i) => (
                <div key={c} className="flex flex-col items-center gap-4 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                  <span className="relative flex size-20 items-center justify-center overflow-hidden rounded-full bg-white/10 ring-2 ring-brand/60">
                    {flags[i] ? <Image src={flags[i]} alt={`${c} flag`} fill sizes="80px" className="object-cover" /> : <Globe2 className="size-9 text-white/80" aria-hidden="true" />}
                  </span>
                  <span className="text-[16px] font-semibold text-white">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-surface py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1150px] gap-10 px-4 lg:grid-cols-2">
          <div>
            <ArticleSections intro={[]} sections={rest} />
          </div>
          <div id="contact" className="scroll-mt-28 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-ink/5 sm:p-9">
            <h2 className="text-[24px] font-bold text-ink">Contact Us</h2>
            <span className="mt-3 mb-6 block h-1 w-12 rounded-full bg-brand" aria-hidden="true" />
            <WhatsAppForm
              submit="Submit"
              fields={[
                { name: "name", label: "Name", type: "text", placeholder: "Enter Your Name", required: true },
                { name: "email", label: "Email", type: "text", placeholder: "Enter Your Email", required: true },
                { name: "country", label: "Country", type: "text", placeholder: "Enter Your Country", required: true },
                {
                  name: "service",
                  label: "Service Interested In",
                  type: "select",
                  options: ["Select Service", "Laser Spine Surgery", "Brain Tumor Surgery", "Minimally Invasive Spinal Fixation", "Neuronavigation", "Awake Brain Surgery", "AI & Robotics"],
                },
                {
                  name: "condition",
                  label: "Conditions",
                  type: "select",
                  options: ["Select Condition", "Backache/ Sciatica", "Neck Pain", "Headache", "Stroke", "Brain Tumor", "Spinal Disk Herniation"],
                },
                { name: "message", label: "Message", type: "textarea", placeholder: "Write your inquiry..." },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
