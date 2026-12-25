"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import type { PublicJob } from "../server/jobs.queries";
import { jobSubjectTitle, pick, postedText, salaryText } from "../lib/format";

export default function LatestJobs({ jobs }: { jobs: PublicJob[] }) {
  const { lang } = useLang();
  const ar = lang === "ar";
  const top = jobs.slice(0, 6);
  if (top.length === 0) return null;

  return (
    <section id="jobs" className="mx-auto max-w-6xl scroll-mt-[88px] px-4 py-16">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">وظائف مفتوحة الآن</h2>
          <p className="mt-2 text-muted-foreground">
            {ar ? "آخر الوظائف اللي المؤسسات نشرتها. شوفها كلها في صفحة الوظائف." : "The latest jobs published by institutions. See all of them on the jobs page."}
          </p>
        </div>
        <Link href="/jobs" className="inline-flex shrink-0 min-h-11 items-center rounded-full bg-primary-dark px-5 text-sm font-semibold text-white transition hover:bg-foreground">
          {ar ? "تصفّح جميع الوظائف ←" : "See all jobs →"}
        </Link>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {top.map((job) => (
          <li key={job.id}>
            <Link
              href={`/jobs/${job.id}`}
              className="flex h-full flex-col gap-3 rounded-3xl border border-white/70 bg-white/80 p-5 shadow-lg shadow-primary/5 backdrop-blur-md transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold text-foreground">{jobSubjectTitle(job.subjectRaw, lang)}</h3>
                <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-dark">
                  {pick(job.institution, lang)}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{pick(job.stage, lang)}</p>
              {job.level && <p className="text-xs text-muted-foreground">{ar ? "المستوى" : "Level"}: {job.level}</p>}
              <p className="text-sm text-muted-foreground">
                {pick(job.governorate, lang)}
                {job.district ? ` · ${pick(job.district, lang)}` : ""}
              </p>
              <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-3 text-sm">
                <span className="font-semibold text-primary-dark">{salaryText(job.salaryMin, job.salaryMax, lang)}</span>
                <span className="text-xs text-muted-foreground">{postedText(job.postedAt, lang)}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
