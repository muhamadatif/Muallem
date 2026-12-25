"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import type { PublicJob } from "../server/jobs.queries";

export default function ApplyNotice({ vacancyId }: { vacancyId: string }) {
  const { lang } = useLang();
  const ar = lang === "ar";
  const [job, setJob] = useState<PublicJob | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`/api/jobs/${vacancyId}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active) setJob(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [vacancyId]);

  return (
    <div className="mx-auto mt-6 max-w-3xl rounded-2xl border border-primary/20 bg-primary/5 px-5 py-4 text-sm">
      <p className="font-semibold text-primary-dark">
        {job
          ? ar
            ? `أنت تقدّم على وظيفة «${job.subject.ar}» في ${job.governorate.ar}${job.district ? ` · ${job.district.ar}` : ""} (${job.institution.ar}). أكمل التسجيل، وعند الإرسال سنضيف تقديمك تلقائيًا.`
            : `You are applying for “${job.subject.en}” in ${job.governorate.en}${job.district ? ` · ${job.district.en}` : ""} (${job.institution.en}). Complete registration and your application will be added on submit.`
          : ar
            ? "أنت تقدّم على وظيفة. أكمل التسجيل، وعند الإرسال سنضيف تقديمك تلقائيًا."
            : "You are applying for a job. Complete registration and your application will be added on submit."}
      </p>
      <Link href={`/jobs/${vacancyId}`} className="mt-2 inline-block text-primary hover:underline">
        {ar ? "رجوع للوظيفة" : "Back to the job"}
      </Link>
    </div>
  );
}
