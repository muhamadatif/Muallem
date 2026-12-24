"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import type { PublicJob } from "../server/jobs.queries";
import { pick, salaryText } from "../lib/format";

export default function LatestJobs({ jobs }: { jobs: PublicJob[] }) {
  const { lang } = useLang();
  const ar = lang === "ar";
  const top = jobs.slice(0, 6);
  if (top.length === 0) return null;

  return (
    <section id="jobs" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">{ar ? "وظايف مفتوحة دلوقتي" : "Open jobs right now"}</h2>
          <p className="mt-2 text-muted-foreground">
            {ar ? "آخر الوظايف اللي المؤسسات نشرنها. شوف كلها في صفحة الوظايف." : "The latest jobs published by institutions. See all of them on the jobs page."}
          </p>
        </div>
        <Link href="/jobs" className="inline-flex shrink-0 min-h-11 items-center rounded-full bg-primary-dark px-5 text-sm font-semibold text-white transition hover:bg-foreground">
          {ar ? "شوف كل الوظايف ←" : "See all jobs →"}
        </Link>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {top.map((job) => (
          <li key={job.id}>
            <Link
              href={`/jobs/${job.id}`}
              className="flex h-full flex-col gap-2 rounded-3xl border border-white/70 bg-white/80 p-5 shadow-lg shadow-primary/5 backdrop-blur-md transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <h3 className="font-bold text-foreground">{pick(job.subject, lang)}</h3>
              <p className="text-sm text-muted-foreground">{pick(job.stage, lang)}</p>
              <p className="text-sm text-muted-foreground">{pick(job.governorate, lang)}{job.district ? ` · ${pick(job.district, lang)}` : ""}</p>
              <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-3 text-sm">
                <span className="font-semibold text-primary-dark">{salaryText(job.salaryMin, job.salaryMax, lang)}</span>
                <span className="text-xs text-muted-foreground">{pick(job.institution, lang)}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
