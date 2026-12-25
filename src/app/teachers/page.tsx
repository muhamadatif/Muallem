import type { Metadata } from "next";
import ApplyNotice from "@/features/jobs/components/ApplyNotice";
import BeTeacherSection from "@/features/landing/components/sections/BeTeacherSection";

const TITLE = "سجّل كمدرّس مجانًا وقدّم على وظائف التدريس | مُعلِّم";
const DESCRIPTION = "سجّل ملفك كمدرّس مجانًا وقدّم على وظائف التدريس في المدارس والكليّات والحضانات التي تناسب مادتك ومرحلتك. لا رسوم على المدرّسين.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/teachers", languages: { ar: "/teachers", en: "/teachers?lang=en" } },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/teachers", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.jpg"] },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function TeachersPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const raw = Array.isArray(sp.vacancy) ? sp.vacancy[0] : sp.vacancy;
  const vacancyId = raw && /^[a-z0-9]{8,40}$/i.test(raw) ? raw : null;

  return (
    <>
      {vacancyId && <ApplyNotice vacancyId={vacancyId} />}
      <BeTeacherSection />
    </>
  );
}
