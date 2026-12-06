"use client";

import { Send } from "lucide-react";
import type { FormEvent } from "react";

/**
 * Form that opens WhatsApp with the entered details (same behaviour as the original
 * Contact and Medical Tourism forms – nothing is stored on a server).
 */
type Field =
  | { name: string; label: string; type: "text" | "email"; placeholder: string; required?: boolean }
  | { name: string; label: string; type: "textarea"; placeholder: string; required?: boolean }
  | { name: string; label: string; type: "select"; options: string[] };

const PHONE = "923337574732";

export default function WhatsAppForm({ fields, submit }: { fields: Field[]; submit: string }) {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = fields
      .map((f) => {
        const v = String(data.get(f.name) ?? "").trim();
        if (!v || (f.type === "select" && v === f.options[0])) return null;
        return `${f.label}: ${v}`;
      })
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(lines)}`, "_blank", "noopener");
  };

  const input =
    "mt-1.5 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/15";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => (
        <label key={f.name} className={`block text-sm font-medium text-ink ${f.type === "textarea" ? "sm:col-span-2" : ""}`}>
          {f.label}
          {f.type === "textarea" ? (
            <textarea name={f.name} placeholder={f.placeholder} required={f.required} rows={5} className={input} />
          ) : f.type === "select" ? (
            <select name={f.name} defaultValue={f.options[0]} className={input}>
              {f.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : (
            <input name={f.name} type={f.type} placeholder={f.placeholder} required={f.required} className={input} />
          )}
        </label>
      ))}
      <div className="sm:col-span-2">
        <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark">
          {submit} <Send className="size-4" aria-hidden="true" />
        </button>
        <p className="mt-3 text-[12.5px] text-muted">Your message opens in WhatsApp, ready to send to 0333-7574732.</p>
      </div>
    </form>
  );
}
