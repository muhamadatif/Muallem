"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Select from "@/components/ui/Select";
import { getGovernorateOptions } from "@/lib/governorates";
import { useLang } from "@/lib/i18n";
import { REQUEST_STAGES } from "@/lib/stages";
import { subjectOptions } from "@/lib/subjects";
import type { JobFilters, PublicJob } from "../server/jobs.queries";
import { arabicJobCount, formatNumber, jobSubjectTitle, levelLabel, pick, postedText, salaryText } from "../lib/format";
import JobCard from "./JobCard";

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
            ? arabicJobCount(total, "open")
            : `${formatNumber(total)} open ${total === 1 ? "job" : "jobs"}`}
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
            <JobCard key={job.id} job={job} />
          ))}
        </ul>
      )}
    </div>
  );
}
