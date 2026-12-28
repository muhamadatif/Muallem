import type { Metadata } from "next";
import Link from "next/link";
import ApplyNotice from "@/features/jobs/components/ApplyNotice";
import JobCard from "@/features/jobs/components/JobCard";
import BeTeacherSection from "@/features/landing/components/sections/BeTeacherSection";
import { arabicJobCount, formatNumber } from "@/features/jobs/lib/format";
import { getPublicJob, listPublicJobs } from "@/features/jobs/server/jobs.queries";

const TITLE = "سجّل كمدرّس مجانًا وقدّم على وظائف التدريس | مُعلِّم";
const DESCRIPTION = "سجّل ملفك كمدرّس مجانًا وقدّم على وظائف التدريس في المدارس والكليّات والحضانات التي تناسب مادتك ومرحلتك. لا رسوم على المدرّسين.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/teachers", languages: { ar: "/teachers", en: "/teachers?lang=en" } },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/teachers", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.jpg"] },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function TeachersPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const rawJob = Array.isArray(sp.job) ? sp.job[0] : sp.job;
  const rawVacancy = Array.isArray(sp.vacancy) ? sp.vacancy[0] : sp.vacancy;
  const jobId = rawJob && /^[a-z0-9]{8,40}$/i.test(rawJob) ? rawJob : rawVacancy && /^[a-z0-9]{8,40}$/i.test(rawVacancy) ? rawVacancy : null;
  const [job, latest] = await Promise.all([jobId ? getPublicJob(jobId) : Promise.resolve(null), listPublicJobs({ page: 1 })]);
  const recentJobs = latest.jobs.slice(0, 3);

  const lang = Array.isArray(sp.lang) ? sp.lang[0] : sp.lang;
  const ar = lang !== "en";
  return (
    <>
      {jobId && <ApplyNotice vacancyId={jobId} job={job} />}
      <section className="border-b border-border/60 bg-background px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-primary-dark">
                {ar ? `${arabicJobCount(latest.total, "available")} الآن` : `${formatNumber(latest.total)} jobs available now`}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-foreground">{ar ? "أحدث الوظائف المتاحة" : "Latest open jobs"}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{ar ? "الوظائف دي جاية من مدارس بتدوّر على مدرسين دلوقتي. سجّل ملفك وهنوصلك بأول وظيفة تناسبك." : "These jobs come from schools hiring now. Register your profile and we’ll connect you to the first role that fits."}</p>
            </div>
            <Link href={ar ? "/jobs" : "/jobs?lang=en"} className="group inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border border-primary/30 bg-white px-5 py-2.5 text-sm font-semibold text-primary-dark transition hover:bg-primary/5">
              {ar ? "شوف كل الوظائف" : "See all jobs"}
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5">
                <path d="M7.5 4.5L13 10l-5.5 5.5" />
              </svg>
            </Link>
          </div>
          {recentJobs.length > 0 && (
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {recentJobs.map((j) => <JobCard key={j.id} job={j} />)}
            </ul>
          )}
        </div>
      </section>
      <BeTeacherSection job={job} />
    </>
  );
}
