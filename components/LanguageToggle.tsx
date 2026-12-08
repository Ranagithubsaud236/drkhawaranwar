"use client";

import { useEffect, useRef, useState } from "react";

/**
 * EN / اردو switch for the top bar. Urdu uses Google Translate (machine translation of the whole page):
 * choosing a language sets Google's "googtrans" cookie and reloads, so every page opens in that language
 * until the visitor switches back. English visitors never load the Google script.
 */

type Lang = "en" | "ur";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: { translate: { TranslateElement: new (opts: object, id: string) => unknown } };
  }
}

const readLang = (): Lang => (/(?:^|;\s*)googtrans=\/en\/ur/.test(document.cookie) ? "ur" : "en");

function setCookie(lang: Lang) {
  const host = location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const d of domains) {
    const dom = d ? `; domain=${d}` : "";
    document.cookie =
      lang === "ur" ? `googtrans=/en/ur; path=/${dom}` : `googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT${dom}`;
  }
}

/** Google Translate swaps text nodes for <font> tags behind React's back; keep React from crashing on them. */
function patchDomForTranslate() {
  const remove = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return remove.call(this, child) as T;
  };
  const insert = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return node;
    return insert.call(this, node, ref) as T;
  };
}

export default function LanguageToggle() {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const current = readLang();
    if (current !== "ur") return;
    setLang(current); // eslint-disable-line react-hooks/set-state-in-effect -- cookie is only readable in the browser
    document.documentElement.classList.add("lang-ur");
    patchDomForTranslate();
    if (document.getElementById("gt-script")) return;
    window.googleTranslateElementInit = () => {
      new window.google!.translate.TranslateElement({ pageLanguage: "en", includedLanguages: "en,ur", autoDisplay: false }, "google_translate_element");
    };
    const s = document.createElement("script");
    s.id = "gt-script";
    s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    s.async = true;
    document.body.appendChild(s);
  }, []);

  // swipe the switch left/right as well as tapping it
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);

  const choose = (next: Lang) => {
    if (next === lang) return;
    setLang(next);
    setCookie(next);
    setTimeout(() => location.reload(), 250); // let the knob finish sliding
  };

  const ur = lang === "ur";
  return (
    <div className="notranslate flex items-center" translate="no">
      <div id="google_translate_element" hidden />
      <button
        type="button"
        role="switch"
        aria-checked={ur}
        aria-label={ur ? "Switch to English" : "اردو میں دیکھیں (Switch to Urdu)"}
        onPointerDown={(e) => {
          startX.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 12) {
            swiped.current = true;
            choose(dx > 0 ? "ur" : "en");
          }
        }}
        onClick={() => {
          if (swiped.current) return;
          choose(ur ? "en" : "ur");
        }}
        className="relative grid h-8 touch-pan-y select-none w-[104px] grid-cols-2 items-center rounded-full bg-white/15 p-1 text-[12px] font-bold ring-1 ring-white/25 transition hover:bg-white/20"
      >
        <span
          className={`absolute top-1 bottom-1 left-1 w-[48px] rounded-full bg-book shadow transition-transform duration-300 ease-out ${ur ? "translate-x-[48px]" : ""}`}
          aria-hidden="true"
        />
        <span className={`relative z-10 transition-colors ${ur ? "text-white/80" : "text-ink"}`}>EN</span>
        <span lang="ur" className={`relative z-10 font-urdu text-[13px] leading-none transition-colors ${ur ? "text-ink" : "text-white/80"}`}>
          اردو
        </span>
      </button>
    </div>
  );
}
