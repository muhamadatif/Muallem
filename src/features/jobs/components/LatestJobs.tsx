"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import type { PublicJob } from "../server/jobs.queries";
import JobCard from "./JobCard";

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
        <Link href="/jobs" className="group inline-flex shrink-0 min-h-11 items-center gap-2 rounded-full bg-primary-dark px-5 text-sm font-semibold text-white transition hover:bg-foreground">
          {ar ? "تصفّح جميع الوظائف" : "See all jobs"}
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5">
            <path d="M7.5 4.5L13 10l-5.5 5.5" />
          </svg>
        </Link>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {top.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </ul>
    </section>
  );
}
