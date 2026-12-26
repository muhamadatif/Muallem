"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import type { PublicJob } from "../server/jobs.queries";
import { jobSubjectTitle, levelLabel, pick, postedText, salaryText } from "../lib/format";

export default function JobDetail({ job }: { job: PublicJob }) {
  const { lang } = useLang();
  const ar = lang === "ar";

  const facts = [
    { label: ar ? "??? ???????" : "Institution", value: pick(job.institution, lang) },
    { label: ar ? "????????" : "Governorate", value: pick(job.governorate, lang) },
    { label: ar ? "???????" : "Area", value: job.district ? pick(job.district, lang) : ar ? "??? ????" : "Not specified" },
    { label: ar ? "??????? ????????" : "Stage", value: levelLabel(job.level, lang) ?? pick(job.stage, lang) },
    { label: ar ? "??????" : "Salary", value: salaryText(job.salaryMin, job.salaryMax, lang, true) },
    { label: ar ? "????? ?????" : "Posted", value: postedText(job.postedAt, lang) },
  ];

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      <Link href="/jobs" className="text-sm text-primary hover:underline">
        {ar ? "? ?? ???????" : "? All jobs"}
      </Link>

      <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
        {ar ? "????? ???? " : "Teacher needed: "}
        {jobSubjectTitle(job.subjectRaw, lang)}
      </h1>

      <dl className="mt-8 grid gap-4 rounded-3xl border border-white/70 bg-white/80 p-6 shadow-lg shadow-primary/5 backdrop-blur-md sm:grid-cols-2">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{fact.label}</dt>
            <dd className="mt-1 font-semibold text-foreground">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {(job.description || job.requirements || job.workingHours || job.startDate) && (
        <section className="mt-8 rounded-3xl border border-white/70 bg-white/80 p-6 shadow-lg shadow-primary/5 backdrop-blur-md">
          <h2 className="text-xl font-bold text-foreground">{ar ? "?????? ???????" : "Job details"}</h2>
          <div className="mt-4 flex flex-col gap-4 text-sm leading-7 text-foreground/85">
            {job.description && (
              <div>
                <h3 className="font-semibold text-foreground">{ar ? "?????" : "Description"}</h3>
                <p className="mt-1 whitespace-pre-line">{job.description}</p>
              </div>
            )}
            {job.requirements && (
              <div>
                <h3 className="font-semibold text-foreground">{ar ? "?????????" : "Requirements"}</h3>
                <p className="mt-1 whitespace-pre-line">{job.requirements}</p>
              </div>
            )}
            {job.workingHours && (
              <div>
                <h3 className="font-semibold text-foreground">{ar ? "????? ?????" : "Working hours"}</h3>
                <p className="mt-1">{job.workingHours}</p>
              </div>
            )}
            {job.startDate && (
              <div>
                <h3 className="font-semibold text-foreground">{ar ? "????? ?????" : "Start date"}</h3>
                <p className="mt-1">{postedText(job.startDate, lang)}</p>
              </div>
            )}
          </div>
        </section>
      )}

      <div className="mt-8 rounded-3xl bg-primary-dark p-6 text-white">
        <p className="text-sm font-semibold text-white">
          {ar ? "?????? ?????? ??????? ???? ???? 24 ????." : "We review your application and contact you within 24 hours."}
        </p>

        <p className="mt-2 text-sm leading-7 text-teal-50/90">
          {ar
            ? "??????? ????. ?? ??????? ?????? ???? ???? ??????? ?????? ????? ??????? ?????? ????."
            : "Your details are kept private. If this role fits you, register your profile and apply; the Muallem team will follow up."}
        </p>
        {job.open ? (
          <Link
            href={`/teachers?job=${job.id}`}
            className="mt-5 inline-flex min-h-12 items-center rounded-full bg-white px-6 text-sm font-semibold text-primary-dark transition hover:bg-teal-50"
          >
            {ar ? "???? ??? ???????" : "Apply for this job"}
          </Link>
        ) : (
          <p className="mt-5 text-sm font-semibold text-amber-200">
            {ar ? "??????? ?? ??????. ??? ??????? ????????." : "This job is closed. Browse the open jobs."}
          </p>
        )}
      </div>
    </article>
  );
}
