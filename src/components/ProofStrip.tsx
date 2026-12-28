"use client";

import { useLang } from "@/lib/i18n";

export default function ProofStrip({ dark = false }: { dark?: boolean }) {
  const { t } = useLang();
  const items = t.proofStrip;
  return (
    <div className={`flex flex-wrap items-center justify-center gap-2 text-xs font-semibold ${dark ? "text-teal-50/90" : "text-muted-foreground"}`}>
      {items.map((item, i) => (
        <span key={item} className="inline-flex items-center gap-2">
          {i > 0 && <span aria-hidden="true" className={dark ? "text-white/30" : "text-border"}>·</span>}
          <span className={`rounded-full px-3 py-1.5 ${dark ? "bg-white/10 text-white" : "bg-primary/5 text-primary-dark"}`}>{item}</span>
        </span>
      ))}
    </div>
  );
}
