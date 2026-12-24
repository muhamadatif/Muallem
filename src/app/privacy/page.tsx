import type { Metadata } from "next";
import LegalDocument from "@/features/legal/LegalDocument";
import { PRIVACY_SECTIONS } from "@/features/legal/content";

export const metadata: Metadata = {
  title: "سياسة الخصوصية | مُعلِّم",
  description: "إزاي مُعلِّم بيجمع بياناتك ويستخدمها ويحميها، وإزاي تتواصل معانا لو عايز تعدّل أو تحذف بياناتك.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalDocument
      title={{ ar: "سياسة الخصوصية", en: "Privacy policy" }}
      updated={{ ar: "آخر تحديث: ديسمبر 2026", en: "Last updated: December 2026" }}
      sections={PRIVACY_SECTIONS}
    />
  );
}
