"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import type { PublicJob } from "../server/jobs.queries";
import { pick, postedText, salaryText } from "../lib/format";

export default function JobDetail({ job }: { job: PublicJob }) {
  const { lang } = useLang();
  const ar = lang === "ar";

  const facts = [
    { label: ar ? "نوع المؤسسة" : "Institution", value: pick(job.institution, lang) },
    { label: ar ? "المحافظة" : "Governorate", value: pick(job.governorate, lang) },
    { label: ar ? "المدينة" : "City", value: job.district ? pick(job.district, lang) : ar ? "غير محددة" : "Not specified" },
    { label: ar ? "المرحلة" : "Stage", value: pick(job.stage, lang) },
    { label: ar ? "الراتب" : "Salary", value: salaryText(job.salaryMin, job.salaryMax, lang) },
    { label: ar ? "تاريخ النشر" : "Posted", value: postedText(job.postedAt, lang) },
  ];

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Link href="/jobs" className="text-sm text-primary hover:underline">
        {ar ? "→ كل الوظايف" : "← All jobs"}
      </Link>

      <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
        {ar ? "مطلوب مدرس " : "Teacher needed: "}
        {pick(job.subject, lang)}
      </h1>

      <dl className="mt-8 grid gap-4 rounded-3xl border border-white/70 bg-white/80 p-6 shadow-lg shadow-primary/5 backdrop-blur-md sm:grid-cols-2">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{fact.label}</dt>
            <dd className="mt-1 font-semibold text-foreground">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 rounded-3xl bg-primary-dark p-6 text-white">
        <p className="text-sm leading-7 text-teal-50/90">
          {ar
            ? "بياناتنا بتتحفظ بشكل خاص. لو الوظيفة مناسبة ليك، سجّل ملفك وقدّم عليها، وفريق مُعلِّم هيتواصل معاك."
            : "Your details are kept private. If this role fits you, register your profile and apply; the Muallem team will follow up."}
        </p>
        {job.open ? (
          <Link
            href={`/teachers?vacancy=${job.id}`}
            className="mt-5 inline-flex min-h-12 items-center rounded-full bg-white px-6 text-sm font-semibold text-primary-dark transition hover:bg-teal-50"
          >
            {ar ? "قدّم على الوظيفة" : "Apply for this job"}
          </Link>
        ) : (
          <p className="mt-5 text-sm font-semibold text-amber-200">
            {ar ? "الوظيفة دي اتقفلت. تصفح الوظايف المفتوحة." : "This job is closed. Browse the open jobs."}
          </p>
        )}
      </div>
    </article>
  );
}
