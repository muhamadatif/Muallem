"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function ApplyNotice({ vacancyId }: { vacancyId: string }) {
  const { lang } = useLang();
  const ar = lang === "ar";
  return (
    <div className="mx-auto mt-6 max-w-3xl rounded-2xl border border-primary/20 bg-primary/5 px-5 py-4 text-sm">
      <p className="font-semibold text-primary-dark">
        {ar ? "سجّل ملفك الأول، وبعدها هنضيف تقديمك على الوظيفة اللي اخترتها." : "Register your profile first; then your application for the job you picked is added."}
      </p>
      <Link href={`/jobs/${vacancyId}`} className="mt-2 inline-block text-primary hover:underline">
        {ar ? "رجوع للوظيفة" : "Back to the job"}
      </Link>
    </div>
  );
}
