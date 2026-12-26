"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import type { PublicJob } from "../server/jobs.queries";
import { jobHeading, jobSubjectTitle, levelLabel, pick, postedText, sameStage, salaryText } from "../lib/format";

const Icon = ({ d }: { d: string }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-primary/70" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

export default function JobCard({ job }: { job: PublicJob }) {
  const { lang } = useLang();
  const ar = lang === "ar";
  const level = levelLabel(job.level, lang);
  const stageText = pick(job.stage, lang);
  const showLevel = !!level;
  const showStage = !(level && sameStage(level, stageText));

  return (
    <li>
      <Link
        href={`/jobs/${job.id}`}
        className="group flex h-full flex-col gap-4 rounded-3xl border border-white/70 bg-white/80 p-6 shadow-sm backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        <div className="flex items-start justify-between gap-3">
          <h2 className="min-w-0 text-lg font-bold leading-snug text-foreground transition group-hover:text-primary-dark">
            {jobHeading(job.subjectRaw, lang)}
          </h2>
          <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-dark ring-1 ring-inset ring-primary/20">
            {pick(job.institution, lang)}
          </span>
        </div>

        {showLevel && (
          <span className="inline-flex w-fit items-center rounded-lg bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
            {level}
          </span>
        )}

        <div className="flex flex-col gap-2.5 text-sm text-muted-foreground">
          {showStage && (
            <span className="inline-flex items-center gap-2">
              <Icon d="M22 10v6M2 10l10-5 10 5-10 5z M6 12v5c3 3 9 3 12 0v-5" />
              {stageText}
            </span>
          )}
          <span className="inline-flex items-center gap-2">
            <Icon d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 10m-3 0a3 3 0 1 0 6 0 3 3 0 1 0 -6 0" />
            {pick(job.governorate, lang)}
            {job.district ? ` · ${pick(job.district, lang)}` : ""}
          </span>
          <span className="inline-flex items-center gap-2">
            <Icon d="M21 12V7H5a2 2 0 0 1 0-4h14v4 M3 5v14a2 2 0 0 0 2 2h16v-5 M18 12a2 2 0 0 0 0 4h2v-4z" />
            {salaryText(job.salaryMin, job.salaryMax, lang)}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-4 text-sm">
          <span className="text-xs text-muted-foreground">{postedText(job.postedAt, lang)}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-primary-dark transition-all group-hover:gap-2">
            {ar ? "قدّم على الوظيفة" : "Apply"}
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={ar ? "M19 12H5 M12 19l-7-7 7-7" : "M5 12h14 M12 5l7 7-7 7"} />
            </svg>
          </span>
        </div>
      </Link>
    </li>
  );
}
