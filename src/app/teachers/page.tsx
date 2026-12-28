import type { Metadata } from "next";
import ApplyNotice from "@/features/jobs/components/ApplyNotice";
import TeachersJobsStrip from "@/features/jobs/components/TeachersJobsStrip";
import BeTeacherSection from "@/features/landing/components/sections/BeTeacherSection";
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

  return (
    <>
      {jobId && <ApplyNotice vacancyId={jobId} job={job} />}
      <TeachersJobsStrip total={latest.total} jobs={recentJobs} />
      <BeTeacherSection job={job} />
    </>
  );
}
