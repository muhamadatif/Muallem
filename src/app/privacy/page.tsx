import type { Metadata } from "next";
import LegalDocument from "@/features/legal/LegalDocument";
import { PRIVACY_SECTIONS } from "@/features/legal/content";

export const metadata: Metadata = {
  title: "سياسة الخصوصية | مُعلِّم",
  description: "كيف تجمع مُعلِّم بياناتك وتستخدمها وتحميها، وكيف تتواصل معنا لتعديل بياناتك أو حذفها.",
  alternates: { canonical: "/privacy", languages: { ar: "/privacy", en: "/privacy?lang=en" } },
  openGraph: { url: "/privacy", images: ["/og.jpg"] },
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
