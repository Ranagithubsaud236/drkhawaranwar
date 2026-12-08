import Image from "next/image";
import { Globe, Mail, MapPin, Phone } from "lucide-react";

/** Footer – navy gradient with sky-blue accents (live site palette); text and links exactly as on the current site. */

const LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/Contact.html" },
  { label: "Services", href: "/Services.html" },
  { label: "Our Location", href: "/Our%20Locations.html" },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-ink via-[#074384] to-ink-soft text-white/80">
      <div className="mx-auto grid max-w-[1100px] gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.8fr]">
        <div>
          <Image src="/images/logo-white.png" alt="Dr. Khawar Anwar" width={443} height={217} className="h-16 w-auto" />
          <h3 className="mt-5 text-lg font-semibold text-white">Dr. Khawar Anwar</h3>
          <p className="mt-3 text-[13.5px] leading-relaxed">
            Dr. Khawar Anwar, MBBS, MS Neurosurgery, FACS (USA), FISR, is a Consultant Neurosurgeon &amp; Spine Surgeon and a beacon of healing for minds. With
            his precise expertise and genuine care, he navigates the complexities of neurosurgery, offering hope and solace
            to countless lives.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white">Contact Info</h3>
          <span className="mt-3 block h-1 w-10 rounded-full bg-brand-light" aria-hidden="true" />
          <ul className="mt-5 space-y-3 text-[13.5px]">
            <li className="flex gap-3">
              <MapPin className="size-4 shrink-0 text-brand-light" aria-hidden="true" /> Farooq Hospital - DHA Lahore
            </li>
            <li className="flex gap-3">
              <Phone className="size-4 shrink-0 text-brand-light" aria-hidden="true" />
              <a href="tel:03337574732" className="hover:text-brand-light">
                03337574732
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="size-4 shrink-0 text-brand-light" aria-hidden="true" />
              <a href="mailto:khavaranwar@gmail.com" className="break-all hover:text-brand-light">
                khavaranwar@gmail.com
              </a>
            </li>
            <li className="flex gap-3">
              <Globe className="size-4 shrink-0 text-brand-light" aria-hidden="true" />
              <a href="https://www.drkhawaranwar.site/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-light">
                drkhawaranwar.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white">Useful Links</h3>
          <span className="mt-3 block h-1 w-10 rounded-full bg-brand-light" aria-hidden="true" />
          <ul className="mt-5 space-y-3 text-[13.5px]">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="transition-colors hover:text-brand-light">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1100px] px-4 py-5 text-center text-[13px] text-white/60">
          All rights reserved. Dr. Khawar Anwar Neurosurgeon
        </p>
      </div>
    </footer>
  );
}
