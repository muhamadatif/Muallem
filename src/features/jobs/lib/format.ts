import type { Bilingual } from "../server/jobs.queries";

type Lang = "ar" | "en";

export const pick = (value: Bilingual, lang: Lang) => (lang === "ar" ? value.ar : value.en);

export const salaryText = (min: number | null, max: number | null, lang: Lang) => {
  if (min === null && max === null) return lang === "ar" ? "قابل للتفاوض" : "Negotiable";
  const locale = lang === "ar" ? "ar-EG" : "en-US";
  const unit = lang === "ar" ? "جنيه" : "EGP";
  const fmt = (n: number) => n.toLocaleString(locale);
  if (min !== null && max !== null) return `${fmt(min)} – ${fmt(max)} ${unit}`;
  return `${fmt((min ?? max) as number)} ${unit}`;
};

export const postedText = (iso: string, lang: Lang) =>
  new Date(iso).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
