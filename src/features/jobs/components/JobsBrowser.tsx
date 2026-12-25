"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Select from "@/components/ui/Select";
import { getGovernorateOptions } from "@/lib/governorates";
import { useLang } from "@/lib/i18n";
import { REQUEST_STAGES } from "@/lib/stages";
import { subjectOptions } from "@/lib/subjects";
import type { JobFilters, PublicJob } from "../server/jobs.queries";
import { jobSubjectTitle, pick, postedText, salaryText } from "../lib/format";

type Props = { jobs: PublicJob[]; total: number; filters: Omit<JobFilters, "page"> };

export default function JobsBrowser({ jobs, total, filters }: Props) {
  const { lang } = useLang();
  const ar = lang === "ar";
  const router = useRouter();

  const update = (patch: Partial<Omit<JobFilters, "page">>) => {
    const next = { ...filters, ...patch };
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(next)) if (value) params.set(key, value);
    const qs = params.toString();
    router.push(qs ? `/jobs?${qs}` : "/jobs", { scroll: false });
  };

  const stageOptions = REQUEST_STAGES.filter((s) => s.key !== "all" && s.key !== "unspecified").map((s) => ({
    value: s.key,
    label: ar ? s.ar : s.en,
  }));

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="jobs-subject" className="text-sm font-medium text-foreground">{ar ? "المادة" : "Subject"}</label>
          <Select
            id="jobs-subject"
            value={filters.subject ?? ""}
            onChange={(subject) => update({ subject })}
            options={subjectOptions(lang)}
            placeholder={ar ? "كل المواد" : "All subjects"}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="jobs-stage" className="text-sm font-medium text-foreground">{ar ? "المرحلة" : "Stage"}</label>
          <Select
            id="jobs-stage"
            value={filters.stage ?? ""}
            onChange={(stage) => update({ stage })}
            options={stageOptions}
            placeholder={ar ? "كل المراحل" : "All stages"}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="jobs-governorate" className="text-sm font-medium text-foreground">{ar ? "المحافظة" : "Governorate"}</label>
          <Select
            id="jobs-governorate"
            value={filters.governorate ?? ""}
            onChange={(governorate) => update({ governorate })}
            options={getGovernorateOptions(lang)}
            placeholder={ar ? "كل المحافظات" : "All governorates"}
          />
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        {jobs.length === 0
          ? (ar ? "مفيش وظائف مطابقة" : "No matching jobs")
          : ar
            ? `${total} وظيفة مفتوحة`
            : `${total} open ${total === 1 ? "job" : "jobs"}`}
      </p>

      {jobs.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-white/70 p-10 text-center">
          <p className="font-semibold">{ar ? "مفيش وظائف بالفلاتر دي دلوقتي" : "No jobs match these filters right now"}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {ar ? "جرّب تغيّر الفلاتر، أو سيب بياناتك وهنكلّمك لما يبقى فيه حاجة مناسبة." : "Try other filters, or register and we will contact you when a match opens."}
          </p>
          <Link href="/teachers" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-primary-dark px-5 text-sm font-semibold text-white">
            {ar ? "سجّل كمدرس" : "Register as a teacher"}
          </Link>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {jobs.map((job) => (
            <li key={job.id}>
              <Link
                href={`/jobs/${job.id}`}
                className="flex h-full flex-col gap-3 rounded-3xl border border-white/70 bg-white/80 p-6 shadow-lg shadow-primary/5 backdrop-blur-md transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-lg font-bold text-foreground">{jobSubjectTitle(job.subjectRaw, lang)}</h2>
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
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/60 pt-3 text-sm">
                  <span className="font-semibold text-primary-dark">{salaryText(job.salaryMin, job.salaryMax, lang)}</span>
                  <span className="text-xs text-muted-foreground">{postedText(job.postedAt, lang)}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
