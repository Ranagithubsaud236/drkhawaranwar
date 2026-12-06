import { Globe, Mail, MapPin, Phone } from "lucide-react";
import Clinics from "@/components/Clinics";
import WhatsAppForm from "./WhatsAppForm";

/** Contact page: intro + WhatsApp form + contact details, then the clinics with maps. */
export default function ContactView({ intro }: { intro: string }) {
  return (
    <>
      <section className="bg-surface py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1150px] gap-8 px-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-ink/5 sm:p-10">
            <h2 className="text-2xl font-bold text-ink">Contact Us</h2>
            <p className="mt-2 text-[15px] text-muted">{intro}</p>
            <div className="mt-7">
              <WhatsAppForm
                submit="Send"
                fields={[
                  { name: "name", label: "Name", type: "text", placeholder: "Enter your name", required: true },
                  { name: "email", label: "Email", type: "email", placeholder: "Enter your email", required: true },
                  { name: "message", label: "Message", type: "textarea", placeholder: "Write your message...", required: true },
                ]}
              />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {[
              { icon: Phone, label: "Phone / WhatsApp", value: "0333-7574732", href: "tel:+923337574732" },
              { icon: Mail, label: "Email", value: "khavaranwar@gmail.com", href: "mailto:khavaranwar@gmail.com" },
              { icon: MapPin, label: "Main Clinic", value: "Farooq Hospital - DHA Lahore", href: "/neurosurgeon-dha-lahore" },
              { icon: Globe, label: "All Locations", value: "Lahore & Gujranwala", href: "/locations" },
            ].map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} className="group flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ink/5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[12.5px] font-medium tracking-wide text-muted uppercase">{label}</span>
                  <span className="block text-[15.5px] font-semibold break-all text-ink">{value}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <Clinics />
    </>
  );
}
