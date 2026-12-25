"use client";

import { useLang } from "@/lib/i18n";

const ITEMS_AR = ["مجاني للمدرسين", "الرسوم على المدرسة بعد التعيين", "ضمان استبدال شهر"];
const ITEMS_EN = ["Free for teachers", "Fees charged to the school after placement", "One-month replacement guarantee"];

export default function ProofStrip({ dark = false }: { dark?: boolean }) {
  const { lang } = useLang();
  const ar = lang === "ar";
  const items = ar ? ITEMS_AR : ITEMS_EN;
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
