import { CalendarCheck, Clock, ListOrdered, MapPin, Phone } from "lucide-react";
import { stripTags } from "@/lib/content";

const CLINICS = [
  { name: "Farooq Hospital, DHA Lahore", href: "/neurosurgeon-dha-lahore", time: "Mon, Fri & Sat · 6:00pm – 8:00pm" },
  { name: "Farooq Hospital, Allama Iqbal Town", href: "/neurosurgeon-allama-iqbal-town-lahore", time: "Wed & Sat · 1:00pm – 2:00pm" },
  { name: "Gondal Hospital, Gujranwala", href: "/neurosurgeon-gujranwala", time: "Tue 6:00pm – 8:00pm · Sun 11:00am – 2:00pm" },
];

export default function Sidebar({ toc }: { toc: { id: string; heading: string }[] }) {
  return (
    <aside className="space-y-6 lg:sticky lg:top-28">
      {toc.length > 2 && (
        <nav aria-label="On this page" className="hidden rounded-2xl border border-ink/10 bg-white p-5 lg:block">
          <p className="flex items-center gap-2 text-sm font-semibold text-ink">
            <ListOrdered className="size-4 text-brand" aria-hidden="true" /> On this page
          </p>
          <ul className="mt-3 max-h-[42vh] space-y-1 overflow-y-auto pr-1 text-[13.5px]">
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="block rounded-lg px-2.5 py-1.5 text-muted transition hover:bg-brand-soft hover:text-brand">
                  {stripTags(t.heading)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="relative overflow-hidden rounded-2xl bg-ink p-6 text-white">
        <div className="absolute -top-10 -right-10 size-32 rounded-full bg-brand/25 blur-2xl" aria-hidden="true" />
        <span className="flex size-11 items-center justify-center rounded-full bg-brand">
          <CalendarCheck className="size-5" aria-hidden="true" />
        </span>
        <p className="mt-4 text-lg font-semibold">Book an Appointment</p>
        <p className="mt-1 text-[13.5px] text-white/75">Call or WhatsApp to choose your clinic and day.</p>
        <a href="https://wa.me/923337574732" target="_blank" rel="noopener noreferrer" className="mt-5 block rounded-full bg-brand py-3 text-center text-sm font-semibold transition hover:bg-brand-dark">
          WhatsApp 0333-7574732
        </a>
        <a href="tel:+923337574732" className="mt-2.5 flex items-center justify-center gap-2 rounded-full border border-white/20 py-3 text-sm font-semibold transition hover:bg-white/10">
          <Phone className="size-4" aria-hidden="true" /> Call Now
        </a>
      </div>

      <div className="rounded-2xl border border-ink/10 bg-white p-5">
        <p className="text-sm font-semibold text-ink">Clinic Timings</p>
        <ul className="mt-3 space-y-3">
          {CLINICS.map((c) => (
            <li key={c.href}>
              <a href={c.href} className="group block rounded-xl p-2 -m-2 transition hover:bg-surface">
                <span className="flex items-start gap-2 text-[13.5px] font-medium text-ink group-hover:text-brand">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" /> {c.name}
                </span>
                <span className="mt-1 flex items-start gap-2 pl-6 text-[12.5px] text-muted">
                  <Clock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" /> {c.time}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
