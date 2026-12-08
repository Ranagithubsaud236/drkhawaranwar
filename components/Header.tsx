"use client";

import Image from "next/image";
import Link from "next/link";
import { Activity, ArrowRight, Award, Bone, Bot, Brain, Globe, PlayCircle, ChevronDown, Crosshair, Eye, HeartPulse, MapPin, Menu, Phone, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import LanguageToggle from "@/components/LanguageToggle";

/**
 * Site header modelled on fourthcornerneuro.com:
 * navy top bar (phone, links, social circles) + white main bar
 * (logo, menu with dropdowns, blue call-to-action button).
 * All links and labels are exactly as on the current site.
 */

const TOPBAR = "#074384"; // navy top bar of the live site

const TEXT = "#333333";

type NavLink = { label: string; href: string; sub?: boolean };
type NavItem = { label: string; href: string; children?: NavLink[] };

const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Neurosurgery",
    href: "/neurosurgeon-lahore",
    children: [
      { label: "Neurosurgery", href: "/neurosurgeon-lahore" },
      { label: "Endoscopic Brain Surgery", href: "/endoscopic-brain-surgery-lahore" },
      { label: "Brain Tumor Surgery", href: "/brain-tumor-surgery-lahore" },
      { label: "Pituitary Tumor", href: "/pituitary-tumor-surgery-lahore", sub: true },
      { label: "Meningioma", href: "/meningioma-surgery-lahore", sub: true },
      { label: "Glioma", href: "/glioma-surgery-lahore", sub: true },
      { label: "Skull Base Tumors", href: "/skull-base-tumor-surgery-lahore", sub: true },
      { label: "Vascular Neurosurgery", href: "/vascular-neurosurgery-lahore" },
      { label: "Brain Aneurysm", href: "/brain-aneurysm-treatment-lahore", sub: true },
      { label: "Brain Hemorrhage", href: "/brain-hemorrhage-treatment-lahore", sub: true },
      { label: "Awake Brain Surgery", href: "/Awake.html" },
      { label: "Neuronavigation", href: "/Neuronavigation.html" },
      { label: "AI & Robotics", href: "/AI.html" },
      { label: "Stroke", href: "/Stroke.HTML" },
      { label: "Headache", href: "/Headache.HTML" },
    ],
  },
  {
    label: "Spine Surgery",
    href: "/spine-surgery-lahore",
    children: [
      { label: "Spine Surgery", href: "/spine-surgery-lahore" },
      { label: "Endoscopic Spine Surgery", href: "/endoscopic-spine-surgery-lahore" },
      { label: "Endoscopic Discectomy", href: "/endoscopic-discectomy-lahore", sub: true },
      { label: "Minimally Invasive Spinal Fixation", href: "/Miniman%20Invasive.html" },
    ],
  },
  {
    label: "Spine Conditions",
    href: "/spine-conditions-lahore",
    children: [
      { label: "Spine Conditions", href: "/spine-conditions-lahore" },
      { label: "Sciatica", href: "/sciatica-treatment-lahore", sub: true },
      { label: "Spinal Stenosis", href: "/spinal-stenosis-surgery-lahore", sub: true },
      { label: "Cervical Spondylosis", href: "/cervical-spondylosis-treatment-lahore", sub: true },
      { label: "Spondylolisthesis", href: "/spondylolisthesis-treatment-lahore", sub: true },
      { label: "Spinal Fracture", href: "/spinal-fracture-surgery-lahore", sub: true },
    ],
  },
  {
    label: "Slip Disc",
    href: "/slip-disc-treatment-lahore",
    children: [
      { label: "Slip Disc / Disc Herniation", href: "/slip-disc-treatment-lahore" },
      { label: "Endoscopic Discectomy", href: "/endoscopic-discectomy-lahore", sub: true },
      { label: "Sciatica (Leg Pain)", href: "/sciatica-treatment-lahore", sub: true },
    ],
  },
  {
    label: "Locations",
    href: "/locations",
    children: [
      { label: "All Locations", href: "/locations" },
      { label: "DHA Lahore", href: "/neurosurgeon-dha-lahore", sub: true },
      { label: "Allama Iqbal Town Lahore", href: "/neurosurgeon-allama-iqbal-town-lahore", sub: true },
      { label: "Gujranwala", href: "/neurosurgeon-gujranwala", sub: true },
    ],
  },
  {
    label: "International",
    href: "/international",
    children: [
      { label: "International Recognition", href: "/international" },
      { label: "International Certificates", href: "/international#certificates", sub: true },
      { label: "Videos", href: "/international#videos", sub: true },
      { label: "International Work", href: "/international#work", sub: true },
    ],
  },
  { label: "Medical Tourism", href: "/medical%20tourisem.html" },
  { label: "Contact", href: "/Contact.html" },
];

// secondary links shown in the navy top bar (like the reference's "COVID-19" link)
const TOP_LINKS: NavLink[] = [
  { label: "Patient Testimonials", href: "/patient-testimonials.html" },
  { label: "Privacy Policy", href: "/Privavy%20Policy.html" },
  { label: "Blog", href: "/blog.html" },
];

const WHATSAPP = "https://wa.me/923337574732";

const SOCIAL = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <path
        fill="currentColor"
        d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.2c-.3 0-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.2H7.6v3.3h2.7V22h3.4V11.8h2.7l.4-3.3H14z"
      />
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
      </g>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: (
      <path
        fill="currentColor"
        d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z"
      />
    ),
  },
];

/* ---------- menu helpers ---------- */

type Group = { item: NavLink; children: NavLink[] };

/** Turn the flat list (items + indented sub-items) into groups: a parent followed by its sub-items. */
function toGroups(links: NavLink[]): Group[] {
  const groups: Group[] = [];
  for (const l of links) {
    if (l.sub && groups.length) groups[groups.length - 1].children.push(l);
    else groups.push({ item: l, children: [] });
  }
  return groups;
}

/** Small icon picked from the page name (rendered directly, no dynamic components). */
function MenuIcon({ label }: { label: string }) {
  const l = label.toLowerCase();
  const c = "size-4";
  if (/certificate/.test(l)) return <Award className={c} aria-hidden="true" />;
  if (/video/.test(l)) return <PlayCircle className={c} aria-hidden="true" />;
  if (/international/.test(l)) return <Globe className={c} aria-hidden="true" />;
  if (/location|dha|iqbal|gujranwala/.test(l)) return <MapPin className={c} aria-hidden="true" />;
  if (/stroke/.test(l)) return <Activity className={c} aria-hidden="true" />;
  if (/headache/.test(l)) return <Zap className={c} aria-hidden="true" />;
  if (/navigation/.test(l)) return <Crosshair className={c} aria-hidden="true" />;
  if (/ai &|robot/.test(l)) return <Bot className={c} aria-hidden="true" />;
  if (/awake/.test(l)) return <Eye className={c} aria-hidden="true" />;
  if (/vascular|aneurysm|hemorrhage/.test(l)) return <HeartPulse className={c} aria-hidden="true" />;
  if (/spine|disc|sciatica|stenosis|spondyl|fracture|fixation|discectomy/.test(l)) return <Bone className={c} aria-hidden="true" />;
  return <Brain className={c} aria-hidden="true" />;
}

function Caret() {
  return (
    <svg viewBox="0 0 10 6" className="ml-1 h-[6px] w-[9px] xl:ml-1.5 xl:w-[10px] shrink-0 transition-transform duration-200 group-hover:rotate-180" aria-hidden="true">
      <path d="M0 0h10L5 6z" fill="currentColor" />
    </svg>
  );
}

/** A single menu row with an icon chip. */
function MenuRow({ link, onClick }: { link: NavLink; onClick?: () => void }) {
  return (
    <a href={link.href} onClick={onClick} className="group/row flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14.5px] font-medium text-[#333] transition hover:bg-brand-soft hover:text-brand">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface text-ink transition group-hover/row:bg-brand group-hover/row:text-white">
        <MenuIcon label={link.label} />
      </span>
      {link.label}
    </a>
  );
}

/** A parent link with its sub-pages shown as chips under a blue guide line. */
function MenuGroup({ group, onClick }: { group: Group; onClick?: () => void }) {
  return (
    <div className="rounded-2xl bg-surface p-4">
      <a href={group.item.href} onClick={onClick} className="group/head flex items-center gap-3 text-[15px] font-semibold text-ink transition hover:text-brand">
        <span className="flex size-8 items-center justify-center rounded-lg bg-ink text-white transition group-hover/head:bg-brand">
          <MenuIcon label={group.item.label} />
        </span>
        {group.item.label}
        <ArrowRight className="size-3.5 -translate-x-1 opacity-0 transition group-hover/head:translate-x-0 group-hover/head:opacity-100" aria-hidden="true" />
      </a>
      <div className="mt-3 ml-4 flex flex-wrap gap-2 border-l-2 border-brand/60 pl-5">
        {group.children.map((c) => (
          <a
            key={c.href}
            href={c.href}
            onClick={onClick}
            className="rounded-full bg-white px-3 py-1.5 text-[13px] font-medium text-[#444] shadow-sm ring-1 ring-ink/5 transition hover:bg-brand hover:text-white"
          >
            {c.label}
          </a>
        ))}
      </div>
    </div>
  );
}

function DesktopItem({ item }: { item: NavItem }) {
  if (!item.children) {
    return (
      <a href={item.href} className="block px-1 py-2 whitespace-nowrap transition-colors hover:text-[#0078d4] xl:px-1.5 min-[1440px]:px-2 2xl:px-2.5 min-[1800px]:px-3">
        {item.label}
      </a>
    );
  }
  const groups = toGroups(item.children);
  const singles = groups.filter((g) => g.children.length === 0);
  const nested = groups.filter((g) => g.children.length > 0);
  const mega = singles.length > 3 && nested.length > 1; // Neurosurgery

  return (
    <div className="group relative">
      <a
        href={item.href}
        aria-haspopup="true"
        className="flex items-center px-1 py-2 whitespace-nowrap transition-colors group-focus-within:text-[#0078d4] group-hover:text-[#0078d4] xl:px-1.5 min-[1440px]:px-2 2xl:px-2.5 min-[1800px]:px-3"
      >
        {item.label}
        <Caret />
      </a>
      <div
        className={`invisible absolute top-full z-50 pt-4 opacity-0 transition-[opacity,visibility] duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 ${
          mega ? "left-1/2 -translate-x-1/2" : "left-0"
        }`}
      >
        <div className={`overflow-hidden rounded-2xl border-t-[3px] border-brand bg-white p-3 shadow-2xl shadow-ink/15 ring-1 ring-black/5 ${mega ? "grid w-[660px] grid-cols-[1fr_1.15fr] gap-3" : "w-[330px]"}`}>
          {mega ? (
            <>
              <div>
                <p className="px-3 pt-1 pb-2 text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">{item.label}</p>
                {singles.map((g) => (
                  <MenuRow key={g.item.href + g.item.label} link={g.item} />
                ))}
              </div>
              <div className="space-y-3">
                {nested.map((g) => (
                  <MenuGroup key={g.item.href} group={g} />
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-1">
              {groups.map((g) =>
                g.children.length ? <MenuGroup key={g.item.href} group={g} /> : <MenuRow key={g.item.href + g.item.label} link={g.item} />,
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="border-t border-black/5 bg-white lg:hidden">
      <nav className="mx-auto max-h-[calc(100vh-140px)] max-w-7xl overflow-y-auto px-4 pb-6" aria-label="Main">
        <ul className="divide-y divide-black/5">
          {NAV.map((item) => (
            <li key={item.label}>
              {item.children ? (
                <>
                  <button
                    type="button"
                    onClick={() => setOpen(open === item.label ? null : item.label)}
                    aria-expanded={open === item.label}
                    className="flex w-full items-center justify-between py-3.5 text-left text-[16px]"
                    style={{ color: TEXT }}
                  >
                    {item.label}
                    <ChevronDown className={`size-5 transition-transform ${open === item.label ? "rotate-180 text-[#0078d4]" : ""}`} />
                  </button>
                  {open === item.label && (
                    <div className="mb-4 space-y-2">
                      {toGroups(item.children).map((g) =>
                        g.children.length ? (
                          <MenuGroup key={g.item.href} group={g} onClick={onClose} />
                        ) : (
                          <MenuRow key={g.item.href + g.item.label} link={g.item} onClick={onClose} />
                        ),
                      )}
                    </div>
                  )}
                </>
              ) : (
                <a href={item.href} onClick={onClose} className="block py-3.5 text-[16px] hover:text-[#0078d4]" style={{ color: TEXT }}>
                  {item.label}
                </a>
              )}
            </li>
          ))}
          {TOP_LINKS.map((l) => (
            <li key={l.label}>
              <a href={l.href} onClick={onClose} className="block py-3.5 text-[16px] hover:text-[#0078d4]" style={{ color: TEXT }}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-book mt-4 block rounded-full py-3 text-center font-bold tracking-[0.08em]"
        >
          Book Appointment
        </a>
      </nav>
    </div>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  // compact header that slides down once the visitor has scrolled past the top
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 160);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu if the screen grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      {/* ---------- navy top bar (scrolls away) ---------- */}
      <div style={{ backgroundColor: TOPBAR }} className="relative z-50 text-white">
        <div className="mx-auto flex max-w-[1880px] items-center justify-between gap-x-6 px-4 py-2 sm:px-8">
          {/* left: phone */}
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[14px] whitespace-nowrap hover:underline sm:text-[15px]">
            <Phone className="size-3.5 fill-white sm:size-4" strokeWidth={0} />
            <span className="hidden md:inline">Book Appointment:</span> 03337574732
          </a>

          {/* right: secondary links + social + language switch */}
          <div className="flex items-center gap-3 sm:gap-6">
          <nav aria-label="Secondary" className="hidden items-center gap-6 lg:flex">
            {TOP_LINKS.map((l) => (
              <a key={l.label} href={l.href} className="text-[15px] whitespace-nowrap hover:underline">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-1.5 min-[420px]:flex">
            {SOCIAL.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex size-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-brand"
              >
                <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
                  {s.icon}
                </svg>
              </a>
            ))}
          </div>
          <LanguageToggle />
          </div>
        </div>
      </div>

      {/* ---------- white main bar (stays fixed at the top) ---------- */}
      <header className={`sticky top-0 z-50 isolate transform-gpu bg-white shadow-[0_2px_10px_rgba(0,0,0,0.08)] ${compact ? "animate-header-down shadow-[0_6px_20px_rgba(0,0,0,0.12)]" : ""}`}>
        <div className={`mx-auto flex max-w-[1880px] items-center justify-between gap-4 px-4 transition-[padding] duration-300 sm:px-8 ${compact ? "py-1" : "py-2.5"}`}>
          <Link href="/" className="shrink-0" aria-label="Dr. Khawar Anwar – Home">
            <Image src="/images/logo.png" alt="Dr. Khawar Anwar – Neurosurgeon & Endoscopic Spine Surgeon" width={451} height={217} priority className={`w-auto transition-[height] duration-300 ${compact ? "h-[46px] sm:h-[50px] lg:h-[44px] xl:h-[50px]" : "h-[58px] sm:h-[66px] lg:h-[52px] xl:h-[66px]"}`} />
          </Link>

          <nav aria-label="Main" className="hidden items-center text-[12.5px] lg:flex xl:text-[14px] min-[1440px]:text-[15px] 2xl:text-[16px] min-[1800px]:text-[18px]" style={{ color: TEXT }}>
            {NAV.map((item) => (
              <DesktopItem key={item.label} item={item} />
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              data-shine=""
              className="btn-ripple btn-book hidden w-min rounded-[25px] px-4 py-2.5 text-center text-[15px] leading-[1.35] font-bold tracking-[0.06em] transition sm:block lg:hidden xl:block xl:text-[14px] min-[1440px]:text-[15px] 2xl:text-[16px] min-[1800px]:text-[18px]"
            >
              Book Appointment
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex size-11 items-center justify-center rounded-md lg:hidden"
              style={{ color: TEXT }}
            >
              {menuOpen ? <X className="size-7" /> : <Menu className="size-7" />}
            </button>
          </div>
        </div>
        {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
      </header>
    </>
  );
}
