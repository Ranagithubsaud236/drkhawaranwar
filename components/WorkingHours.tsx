import { CalendarCheck, Clock, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";

/** "Working Hours" + "Book Your Appointment" – content exactly as on the current homepage. */

type Location = { name: string; address: string; timings: string[] };

const LOCATIONS: Location[] = [
  { name: "Farooq Hospital", address: "Allama Iqbal Town, Lahore", timings: ["Wed & Sat, 1:00pm – 2:00pm"] },
  { name: "Farooq Hospital", address: "P Block, DHA, Main Gazi Road, Lahore", timings: ["Mon, Fri & Sat 6:00pm – 8:00pm"] },
  {
    name: "New Gondal Hospital",
    address: "Munir Chowk Gujranwala",
    timings: ["Every Tuesday, 6:00pm – 8:00pm", "Every Sunday, 11:00am – 2:00pm"],
  },
];

export default function WorkingHours() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1100px] gap-10 px-4 lg:grid-cols-[1fr_340px]">
        {/* left: working hours */}
        <div>
          <SectionHeading title="Working Hours" align="left" />
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {LOCATIONS.map((l) => (
              <div key={l.address} className="rounded-2xl border border-ink/10 bg-surface p-5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/5">
                <h3 className="text-[16px] font-semibold text-ink">{l.name}</h3>
                <p className="mt-2 flex gap-2 text-[13.5px] leading-snug text-muted">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                  {l.address}
                </p>
                {l.timings.map((t) => (
                  <p key={t} className="mt-2 flex gap-2 text-[13.5px] leading-snug text-body">
                    <Clock className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold">Timing:</strong> {t}
                    </span>
                  </p>
                ))}
              </div>
            ))}
          </div>
          <a href="/Our%20Locations.html" className="mt-6 inline-block text-sm font-semibold text-brand hover:text-brand-dark hover:underline">
            See All Timings . . .
          </a>
        </div>

        {/* right: book appointment */}
        <div className="flex flex-col items-center justify-center rounded-2xl bg-ink px-8 py-10 text-center text-white">
          <span className="flex size-14 items-center justify-center rounded-full bg-brand" aria-hidden="true">
            <CalendarCheck className="size-7" />
          </span>
          <h2 className="mt-5 text-2xl font-bold">Book Your Appointment</h2>
          <span className="mt-4 block h-1 w-14 rounded-full bg-brand" aria-hidden="true" />
          <a
            href="https://wa.me/923337574732"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-full bg-brand px-8 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Book Appointment
          </a>
          <p className="mt-4 text-[13.5px] text-white/75">Contact your preferred location for booking</p>
        </div>
      </div>
    </section>
  );
}
