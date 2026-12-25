"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import ProofStrip from "@/components/ProofStrip";
import type { PublicJob } from "../server/jobs.queries";
import { pick, postedText, salaryText } from "../lib/format";

export default function JobDetail({ job }: { job: PublicJob }) {
  const { lang } = useLang();
  const ar = lang === "ar";

  const facts = [
    { label: ar ? "نوع المؤسسة" : "Institution", value: pick(job.institution, lang) },
    { label: ar ? "المحافظة" : "Governorate", value: pick(job.governorate, lang) },
    { label: ar ? "المنطقة" : "Area", value: job.district ? pick(job.district, lang) : ar ? "غير محددة" : "Not specified" },
    { label: ar ? "المرحلة الدراسية" : "Stage", value: pick(job.stage, lang) },
    { label: ar ? "الراتب" : "Salary", value: salaryText(job.salaryMin, job.salaryMax, lang, true) },
    { label: ar ? "تاريخ النشر" : "Posted", value: postedText(job.postedAt, lang) },
  ];

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      <Link href="/jobs" className="text-sm text-primary hover:underline">
        {ar ? "→ كل الوظائف" : "← All jobs"}
      </Link>

      <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
        {ar ? "مطلوب مدرّس " : "Teacher needed: "}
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

      <section className="mt-8 rounded-3xl border border-white/70 bg-white/80 p-6 shadow-lg shadow-primary/5 backdrop-blur-md">
        <h2 className="text-xl font-bold text-foreground">{ar ? "تفاصيل الوظيفة" : "Job details"}</h2>
        {job.description || job.requirements || job.workingHours || job.startDate ? (
          <div className="mt-4 flex flex-col gap-4 text-sm leading-7 text-foreground/85">
            {job.description && (
              <div>
                <h3 className="font-semibold text-foreground">{ar ? "الوصف" : "Description"}</h3>
                <p className="mt-1 whitespace-pre-line">{job.description}</p>
              </div>
            )}
            {job.requirements && (
              <div>
                <h3 className="font-semibold text-foreground">{ar ? "المتطلبات" : "Requirements"}</h3>
                <p className="mt-1 whitespace-pre-line">{job.requirements}</p>
              </div>
            )}
            {job.workingHours && (
              <div>
                <h3 className="font-semibold text-foreground">{ar ? "ساعات العمل" : "Working hours"}</h3>
                <p className="mt-1">{job.workingHours}</p>
              </div>
            )}
            {job.startDate && (
              <div>
                <h3 className="font-semibold text-foreground">{ar ? "تاريخ البدء" : "Start date"}</h3>
                <p className="mt-1">{postedText(job.startDate, lang)}</p>
              </div>
            )}
          </div>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">
            {ar ? "لم تُضف المؤسسة تفاصيل إضافية. تواصل معنا على واتساب لأي استفسار." : "The institution did not add further details. Contact us on WhatsApp for any questions."}
          </p>
        )}
      </section>

      <div className="mt-8 rounded-3xl bg-primary-dark p-6 text-white">
        <ProofStrip dark />
        <p className="mt-4 text-sm font-semibold text-white">
          {ar ? "بنراجع طلبك وهنكلّمك خلال 24 ساعة." : "We review your application and contact you within 24 hours."}
        </p>
        <p className="mt-2 text-xs text-teal-50/80">
          {ar ? "مش بنعرض أسماء المؤسسات في الإعلانات." : "We don't show institution names in job ads."}
        </p>
        <p className="mt-2 text-sm leading-7 text-teal-50/90">
          {ar
            ? "بياناتك تُحفظ بسرّية. لو الوظيفة مناسبة ليك، سجّل ملفك وقدّم عليها، وفريق مُعلِّم هيتواصل معاك."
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
