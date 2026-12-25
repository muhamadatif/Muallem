import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JobDetail from "@/features/jobs/components/JobDetail";
import { getPublicJob } from "@/features/jobs/server/jobs.queries";
import { jobSubjectTitle, salaryText } from "@/features/jobs/lib/format";
import { SITE_NAME_AR, SITE_NAME } from "@/lib/site";

export const revalidate = 300;

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const job = await getPublicJob(id);
  if (!job) return { title: `الوظيفة مش موجودة | ${SITE_NAME_AR}`, robots: { index: false } };

  const subject = jobSubjectTitle(job.subjectRaw, "ar").replace(/^مدرّس\s+/, "");
  const stage = job.stage.ar.replace(/^المرحلة\s+/, "");
  const area = (job.district?.ar ?? "غير محددة").replace(/^منطقة\s+/, "");
  const salary = salaryText(job.salaryMin, job.salaryMax, "ar", true);
  const salaryPhrase = salary.startsWith("الراتب") ? salary : `براتب ${salary}`;
  const title = `مطلوب مدرّس ${subject} لمرحلة ${stage} في ${job.governorate.ar} | ${SITE_NAME_AR}`;
  const description = `وظيفة مدرّس ${subject} لمرحلة ${stage} في ${job.governorate.ar} (منطقة ${area})، ${salaryPhrase}. قدّم عبر ${SITE_NAME_AR}.`;
  const url = `/jobs/${job.id}`;

  return {
    title,
    description,
    alternates: { canonical: url, languages: { ar: url, en: `${url}?lang=en` } },
    robots: job.open ? undefined : { index: false, follow: true },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "ar_EG",
      title,
      description,
      url,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  };
}

export default async function JobPage({ params }: Props) {
  const { id } = await params;
  const job = await getPublicJob(id);
  if (!job) notFound();
  return <JobDetail job={job} />;
}
