"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Select from "@/components/ui/Select";
import { useLang } from "@/lib/i18n";
import { getCityOptions, getGovernorateOptions } from "@/lib/governorates";
import type { PublicJob } from "../server/jobs.queries";
import JobCard from "./JobCard";

type Props = { jobs?: PublicJob[] };

export default function TeachersJobsStrip({ jobs }: Props) {
  const [fetchedJobs, setFetchedJobs] = useState<PublicJob[]>(jobs ?? []);
  const { t, lang } = useLang();
  const ar = lang === "ar";
  const j = t.jobs;
  const searchParams = useSearchParams();
  const [governorate, setGovernorate] = useState(() => searchParams.get("gov") ?? "");
  const [city, setCity] = useState(() => searchParams.get("city") ?? "");

  const govs = getGovernorateOptions(lang);
  const cities = getCityOptions(governorate, lang);
  const govLabel = govs.find((o) => o.value === governorate)?.label ?? "";
  const cityLabel = cities.find((o) => o.value === city)?.label ?? "";

  useEffect(() => {
    if (!governorate) { setFetchedJobs([]); return; }
    const params = new URLSearchParams({ governorate });
    if (city) params.set("city", city);
    fetch(`/api/jobs?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => { if (Array.isArray(data)) setFetchedJobs(data); })
      .catch(() => setFetchedJobs([]));
  }, [governorate, city]);

  const localJobs = useMemo(() => {
    if (!governorate) return [];
    return fetchedJobs.slice(0, 12);
  }, [fetchedJobs, governorate]);

  return (
    <section className="border-b border-border/60 bg-background px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-primary-dark">
              {governorate
                ? j.stripCount(localJobs.length)
                : ar
                  ? "ابدأ باختيار مكانك"
                  : "Start with your location"}
            </p>
            <h2 className="mt-1 text-2xl font-bold text-foreground">
              {governorate
                ? ar
                  ? `الوظائف المتاحة في ${govLabel}${cityLabel ? ` · ${cityLabel}` : ""}`
                  : `Open jobs in ${govLabel}${cityLabel ? ` · ${cityLabel}` : ""}`
                : ar
                  ? "الوظائف القريبة منك"
                  : "Jobs near you"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {governorate
                ? ar
                  ? "دي الوظائف المفتوحة في منطقتك. كمّل التسجيل عشان تتقدّم."
                  : "These are the open roles in your area. Complete registration to apply."
                : ar
                  ? "اختر المحافظة والمنطقة أولاً لعرض الوظائف المتاحة في منطقتك."
                  : "Choose your governorate and city first to see jobs available near you."}
            </p>
          </div>
          <Link href={ar ? "/jobs" : "/jobs?lang=en"} className="group inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border border-primary/30 bg-white px-5 py-2.5 text-sm font-semibold text-primary-dark transition hover:bg-primary/5">
            {j.stripCta}
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5">
              <path d="M7.5 4.5L13 10l-5.5 5.5" />
            </svg>
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="local-jobs-governorate">
              {ar ? "المحافظة" : "Governorate"} *
            </label>
            <Select
              id="local-jobs-governorate"
              value={governorate}
              onChange={(value) => { setGovernorate(value); setCity(""); }}
              options={govs}
              placeholder={ar ? "اختر المحافظة" : "Choose governorate"}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="local-jobs-city">
              {ar ? "المدينة / المنطقة" : "City / area"}
            </label>
            <Select
              id="local-jobs-city"
              value={city}
              onChange={setCity}
              options={[{ value: "", label: ar ? "كل المناطق" : "All areas" }, ...cities]}
              disabled={!governorate}
              placeholder={ar ? "اختر المنطقة" : "Choose area"}
            />
          </div>
        </div>

        {governorate && (
          localJobs.length > 0 ? (
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {localJobs.map((job) => <JobCard key={job.id} job={job} />)}
            </ul>
          ) : (
            <p className="mt-6 rounded-2xl border border-border/60 bg-white/70 px-5 py-6 text-sm text-muted-foreground">
              {ar
                ? "لا توجد وظائف مفتوحة في المنطقة دي دلوقتي. تقدّم بملفك وهنبلّغك لما تظهر وظيفة مناسبة، أو تصفّح كل الوظائف."
                : "There are no open jobs in this area right now. Register your profile and we'll let you know when a matching role opens, or browse all jobs."}
            </p>
          )
        )}
      </div>
    </section>
  );
}
