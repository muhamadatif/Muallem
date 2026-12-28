"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import type { PublicJob } from "../server/jobs.queries";
import JobCard from "./JobCard";

export default function TeachersJobsStrip({ total, jobs }: { total: number; jobs: PublicJob[] }) {
  const { t, lang } = useLang();
  const ar = lang === "ar";
  const j = t.jobs;

  return (
    <section className="border-b border-border/60 bg-background px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-primary-dark">{j.stripCount(total)}</p>
            <h2 className="mt-1 text-2xl font-bold text-foreground">{j.stripTitle}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{j.stripDesc}</p>
          </div>
          <Link href={ar ? "/jobs" : "/jobs?lang=en"} className="group inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border border-primary/30 bg-white px-5 py-2.5 text-sm font-semibold text-primary-dark transition hover:bg-primary/5">
            {j.stripCta}
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5">
              <path d="M7.5 4.5L13 10l-5.5 5.5" />
            </svg>
          </Link>
        </div>
        {jobs.length > 0 && (
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {jobs.map((job) => <JobCard key={job.id} job={job} />)}
          </ul>
        )}
      </div>
    </section>
  );
}
