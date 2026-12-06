import { ChevronDown, HelpCircle } from "lucide-react";
import { faqJsonLd, ldScript } from "@/lib/schema";
import SectionHeading from "./SectionHeading";

/**
 * "What Patients Ask" – the questions patients most often type into Google and AI assistants
 * (ChatGPT, Gemini, Perplexity). Answers are short, factual and match the rest of the site;
 * the same Q&A is published as FAQPage structured data so AI search can quote it.
 */

const QA: { q: string; a: string }[] = [
  {
    q: "Who is a good neurosurgeon in Lahore for brain and spine surgery?",
    a: 'Dr. Khawar Anwar is a Consultant Neurosurgeon & Spine Surgeon in Lahore with over 14 years of experience in advanced brain and complex spine surgery. He holds MBBS, MS Neurosurgery, FACS (USA) and FISR, with international fellowships from AO Spine (Switzerland), EANS (Belgium) and CNS (USA). He consults at Farooq Hospital DHA, Farooq Hospital Allama Iqbal Town and Gondal Hospital Gujranwala.',
  },
  {
    q: "Do I need surgery for a slip disc (disc herniation)?",
    a: 'Usually not. Most slip discs improve within 6 to 12 weeks with medicines, physiotherapy and staying gently active. Surgery is considered when severe leg or arm pain continues despite treatment, or when there is weakness, numbness or bladder problems. Read more on the <a href="/slip-disc-treatment-lahore">slip disc page</a>.',
  },
  {
    q: "What is endoscopic spine surgery and how fast is recovery?",
    a: 'Endoscopic spine surgery removes the disc fragment pressing on a nerve through a small cut of about 8 mm using a camera. Most patients walk the same day and return home quickly. See <a href="/endoscopic-discectomy-lahore">endoscopic discectomy</a>.',
  },
  {
    q: "When should I see a neurosurgeon for back or neck pain?",
    a: "See a specialist if pain has not improved after several weeks, spreads into the leg or arm, or comes with weakness or numbness. Go to the emergency department straight away if you have numbness between the legs, new bladder or bowel problems, or rapidly worsening weakness.",
  },
  {
    q: "Can a brain tumour be treated successfully?",
    a: 'Many can. Treatment depends on the type, size and location of the tumour. Many meningiomas are benign and can be removed, and pituitary tumours can often be removed through the nose with no visible scar. Neuronavigation and endoscopic techniques help make surgery more precise. See <a href="/brain-tumor-surgery-lahore">brain tumour surgery</a>.',
  },
  {
    q: "What are the warning signs of a stroke or brain bleed?",
    a: "Sudden face drooping, arm weakness, slurred speech, a sudden severe headache (often described as the worst ever), confusion, or loss of consciousness. These are emergencies: go to the nearest emergency department immediately.",
  },
  {
    q: "How much does brain or spine surgery cost in Lahore?",
    a: "The cost depends on the procedure, the hospital and the length of stay, so an accurate figure can only be given after your MRI and reports have been reviewed. Call or WhatsApp 0333-7574732 to discuss your case.",
  },
  {
    q: "Where does Dr. Khawar Anwar consult and how do I book?",
    a: 'Farooq Hospital, DHA Lahore (Mon, Fri & Sat, 6–8pm); Farooq Hospital, Allama Iqbal Town (Wed & Sat, 1–2pm); Gondal Hospital, Gujranwala (Tue 6–8pm, Sun 11am–2pm). Book by calling or messaging <a href="https://wa.me/923337574732">0333-7574732</a> on WhatsApp.',
  },
  {
    q: "Can patients from abroad be treated by Dr. Khawar Anwar?",
    a: 'Yes. Overseas patients can share their reports on WhatsApp before travelling and get help planning their treatment and stay in Lahore. See <a href="/medical%20tourisem.html">medical tourism</a>.',
  },
];

export default function PatientQuestions() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={ldScript(faqJsonLd(QA))} />
      <div className="mx-auto max-w-[900px] px-4">
        <SectionHeading
          eyebrow="Your Questions, Answered"
          title="What Patients Ask"
          subtitle="Straight answers to the questions patients most often ask about brain and spine problems."
        />
        <div className="mt-10 space-y-3">
          {QA.map(({ q, a }, i) => (
            <details key={q} className="group rounded-2xl border border-ink/10 bg-white open:border-brand/40 open:shadow-md open:shadow-ink/5" {...(i === 0 ? { open: true } : {})}>
              <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 text-[16px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                <HelpCircle className="size-5 shrink-0 text-brand" aria-hidden="true" />
                <h3 className="flex-1">{q}</h3>
                <ChevronDown className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p
                className="px-5 pb-5 pl-[52px] text-[15px] leading-relaxed text-body [&_a]:font-medium [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4"
                dangerouslySetInnerHTML={{ __html: a }}
              />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
