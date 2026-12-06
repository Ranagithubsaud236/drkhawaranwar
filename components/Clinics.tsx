import { Clock, Mail, MapPin, Phone } from "lucide-react";
import SectionHeading from "./SectionHeading";

/** "Our Clinics" – details and maps exactly as on the current homepage. */

type Clinic = { name: string; location: string; hours: string[]; map: string };

const PHONE = "0333-7574732";
const EMAIL = "khavaranwar@gmail.com";

const CLINICS: Clinic[] = [
  {
    name: "Farooq Hospital",
    location: "Allama Iqbal Town, Lahore",
    hours: ["Wed & Sat, 1:00pm – 2:00pm"],
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13614.948084836765!2d74.2895!3d31.5127!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919039d56c36ec3%3A0x2126d9db578c3dd2!2sFarooq%20Hospital!5e0!3m2!1sen!2s!4v1727621580000!5m2!1sen!2s",
  },
  {
    name: "Farooq Hospital",
    location: "P Block, DHA, Main Ghazi Road, Lahore",
    hours: ["Mon, Fri & Sat, 6:00pm – 8:00pm"],
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27266.51888012885!2d74.3885726!3d31.4851681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919072594687f15%3A0xe4b85cbcbf71b34b!2sFarooq%20Hospital%20-%20DHA%20Avenue%20Mall!5e0!3m2!1sen!2s!4v1727634000000!5m2!1sen!2s",
  },
  {
    name: "Gondal Hospital",
    location: "Munir Chowk Gujranwala",
    hours: ["Every Tuesday, 6:00pm – 8:00pm", "Every Sunday, 11:00am – 2:00pm"],
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27270.333285965706!2d74.158615!3d32.181792!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39191828f2c4ac2f%3A0x58f4fce7e69eb2dd!2sGondal%20Medical%20Complex!5e0!3m2!1sen!2s!4v1727632451111!5m2!1sen!2s",
  },
];

export default function Clinics() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1100px] px-4">
        <SectionHeading title="Our Clinics" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CLINICS.map((c) => (
            <article key={c.location} className="flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm">
              <div className="border-t-4 border-brand p-6">
                <h3 className="text-lg font-semibold text-ink">{c.name}</h3>
                <ul className="mt-4 space-y-2.5 text-[13.5px] leading-snug text-body">
                  <li className="flex gap-2.5">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold">Location:</strong> {c.location}
                    </span>
                  </li>
                  {c.hours.map((h) => (
                    <li key={h} className="flex gap-2.5">
                      <Clock className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold">Hours:</strong> {h}
                      </span>
                    </li>
                  ))}
                  <li className="flex gap-2.5">
                    <Phone className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold">Contacts:</strong>{" "}
                      <a href="tel:03337574732" className="hover:text-brand">
                        {PHONE}
                      </a>
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <Mail className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                    <a href={`mailto:${EMAIL}`} className="break-all hover:text-brand">
                      {EMAIL}
                    </a>
                  </li>
                </ul>
              </div>
              <iframe
                src={c.map}
                title={`Map – ${c.name}, ${c.location}`}
                className="mt-auto h-[260px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
