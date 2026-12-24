import type { Metadata } from "next";
import LegalDocument from "@/features/legal/LegalDocument";
import { TERMS_SECTIONS } from "@/features/legal/content";

export const metadata: Metadata = {
  title: "شروط الاستخدام | مُعلِّم",
  description: "شروط استخدام منصة مُعلِّم للمدارس والمدرسين وأولياء الأمور.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalDocument
      title={{ ar: "شروط الاستخدام", en: "Terms of use" }}
      updated={{ ar: "آخر تحديث: ديسمبر 2026", en: "Last updated: December 2026" }}
      sections={TERMS_SECTIONS}
    />
  );
}
