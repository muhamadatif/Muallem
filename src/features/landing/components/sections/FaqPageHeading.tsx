"use client";

import { useLang } from "@/lib/i18n";

export default function FaqPageHeading() {
  const { t } = useLang();
  return <h1 className="mb-8 text-3xl font-bold">{t.faqPageTitle}</h1>;
}
