import type { Metadata } from "next";
import FaqSection from "@/features/landing/components/sections/FaqSection";

export const metadata: Metadata = {
  title: "أسئلة شائعة | مُعلِّم",
  description: "إجابات عن أكثر الأسئلة شيوعًا حول منصة مُعلِّم.",
  alternates: { canonical: "/faq", languages: { ar: "/faq", en: "/faq?lang=en" } },
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-8 text-3xl font-bold">أسئلة شائعة</h1>
      <FaqSection />
    </div>
  );
}
