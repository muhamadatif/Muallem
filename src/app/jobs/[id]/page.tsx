import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JobDetail from "@/features/jobs/components/JobDetail";
import { getPublicJob } from "@/features/jobs/server/jobs.queries";
import { salaryText } from "@/features/jobs/lib/format";
import { SITE_NAME_AR, SITE_NAME } from "@/lib/site";

export const revalidate = 300;

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const job = await getPublicJob(id);
  if (!job) return { title: `الوظيفة مش موجودة | ${SITE_NAME_AR}`, robots: { index: false } };

  const title = `مطلوب مدرس ${job.subject.ar} في ${job.governorate.ar} | ${SITE_NAME_AR}`;
  const description = `${job.stage.ar} · ${job.governorate.ar}${job.district ? ` · ${job.district.ar}` : ""} · ${salaryText(job.salaryMin, job.salaryMax, "ar")}. قدّم على الوظيفة من ${SITE_NAME_AR}.`;
  const url = `/jobs/${job.id}`;

  return {
    title,
    description,
    alternates: { canonical: url },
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
