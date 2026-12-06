/**
 * Structured data (schema.org JSON-LD) so Google, ChatGPT, Gemini, Perplexity and other
 * AI search tools can read who Dr. Khawar Anwar is, where he practises and what patients ask.
 */
import type { Block } from "./content";
import { stripTags } from "./content";

export const SITE_URL = "https://www.drkhawaranwar.site";
const PHONE = "+92-333-7574732";

const clinic = (name: string, street: string, city: string, hours: string[]) => ({
  "@type": "MedicalClinic",
  name,
  telephone: PHONE,
  address: { "@type": "PostalAddress", streetAddress: street, addressLocality: city, addressCountry: "PK" },
  openingHours: hours,
});

export const physicianJsonLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  "@id": `${SITE_URL}/#physician`,
  name: "Dr. Khawar Anwar",
  url: SITE_URL,
  image: `${SITE_URL}/images/dr-khawar-anwar.jpg`,
  telephone: PHONE,
  description:
    "Consultant Neurosurgeon & Spine Surgeon in Lahore and Visiting Consultant at Farooq Hospital, DHA, with over 14 years of experience in advanced brain and complex spine surgery, including endoscopic and minimally invasive techniques.",
  medicalSpecialty: ["Neurosurgery", "SpineSurgery"],
  hasCredential: ["MBBS", "MS Neurosurgery", "FACS (USA)", "FISR", "Fellow MS Spine Surgery", "AO Spine Fellowship (Switzerland)", "EANS (Belgium)", "CNS (USA)"],
  memberOf: [
    "Congress of Neurological Surgeons (CNS)",
    "European Association of Neurosurgical Societies (EANS)",
    "AO Spine",
    "World Spinal Column Society (WSCS)",
    "Pakistan Society of Neuro-Oncology (PASNO)",
  ].map((name) => ({ "@type": "Organization", name })),
  knowsAbout: [
    "Brain tumor surgery",
    "Slip disc (disc herniation) treatment",
    "Endoscopic discectomy",
    "Endoscopic spine surgery",
    "Endoscopic brain surgery",
    "Pituitary tumor surgery",
    "Sciatica",
    "Spinal stenosis",
    "Brain aneurysm",
    "Brain hemorrhage",
    "Spinal fracture",
  ],
  availableLanguage: ["English", "Urdu"],
  areaServed: ["Lahore", "Gujranwala", "Pakistan"],
  location: [
    clinic("Farooq Hospital, DHA Lahore", "P Block, DHA, Main Ghazi Road", "Lahore", ["Mo,Fr,Sa 18:00-20:00"]),
    clinic("Farooq Hospital, Allama Iqbal Town", "Allama Iqbal Town", "Lahore", ["We,Sa 13:00-14:00"]),
    clinic("Gondal Hospital (Gondal Medical Complex)", "Munir Chowk", "Gujranwala", ["Tu 18:00-20:00", "Su 11:00-14:00"]),
  ],
};

/** FAQPage from question/answer pairs (answers as HTML or plain text). */
export function faqJsonLd(qa: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: qa.map(({ q, a }) => ({
      "@type": "Question",
      name: stripTags(q),
      acceptedAnswer: { "@type": "Answer", text: stripTags(a) },
    })),
  };
}

/** Pull Q&A pairs out of a page's "Frequently Asked Questions" section (h3 question + following blocks). */
export function faqFromBlocks(blocks: Block[]) {
  const qa: { q: string; a: string }[] = [];
  let inFaq = false;
  for (const b of blocks) {
    if (b.type === "h2") {
      inFaq = /frequently asked|faq/i.test(stripTags(b.html));
      continue;
    }
    if (!inFaq) continue;
    if (b.type === "h3") qa.push({ q: b.html, a: "" });
    else if (qa.length) {
      const text = b.type === "ul" || b.type === "ol" ? b.items.join("; ") : "html" in b ? b.html : "";
      qa[qa.length - 1].a = [qa[qa.length - 1].a, text].filter(Boolean).join(" ");
    }
  }
  return qa.filter((x) => x.a);
}

/** Safe <script type="application/ld+json"> payload. */
export const ldScript = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
