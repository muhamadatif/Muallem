"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function ApplyNotice({ vacancyId }: { vacancyId: string }) {
  const { lang } = useLang();
  const ar = lang === "ar";
  return (
    <div className="mx-auto mt-6 max-w-3xl rounded-2xl border border-primary/20 bg-primary/5 px-5 py-4 text-sm">
      <p className="font-semibold text-primary-dark">
        {ar ? "أنت تقدّم على هذه الوظيفة. أكمل التسجيل، وعند الإرسال سنضيف تقديمك تلقائيًا." : "You are applying for this job. Complete registration and your application will be added on submit."}
      </p>
      <Link href={`/jobs/${vacancyId}`} className="mt-2 inline-block text-primary hover:underline">
        {ar ? "رجوع للوظيفة" : "Back to the job"}
      </Link>
    </div>
  );
}
