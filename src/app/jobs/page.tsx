import type { Metadata } from "next";
import JobsBrowser from "@/features/jobs/components/JobsBrowser";
import JobsPageHeader from "@/features/jobs/components/JobsPageHeader";
import JobsPagination from "@/features/jobs/components/JobsPagination";
import { listPublicJobs, type JobFilters } from "@/features/jobs/server/jobs.queries";
import { SITE_NAME_AR } from "@/lib/site";

export const revalidate = 300;

const TITLE = `وظائف تدريس في المدارس والكليّات والحضانات في مصر | ${SITE_NAME_AR}`;
const DESCRIPTION = "وظائف تدريس مفتوحة في المدارس والكليّات والحضانات في مصر. اختر المادة والمرحلة والمحافظة وقدّم بسهولة.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/jobs", languages: { ar: "/jobs", en: "/jobs?lang=en" } },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/jobs", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.jpg"] },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const single = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";

function buildPageUrl(filters: JobFilters, page: number) {
  const params = new URLSearchParams();
  if (filters.subject) params.set("subject", filters.subject);
  if (filters.stage) params.set("stage", filters.stage);
  if (filters.governorate) params.set("governorate", filters.governorate);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/jobs?${qs}` : "/jobs";
}

export default async function JobsPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const filters: JobFilters = {
    subject: single(sp.subject),
    stage: single(sp.stage),
    governorate: single(sp.governorate),
    page: Number(single(sp.page) || "1"),
  };
  const { jobs, total, totalPages, page } = await listPublicJobs(filters);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <JobsPageHeader />
      <JobsBrowser jobs={jobs} total={total} filters={{ subject: filters.subject, stage: filters.stage, governorate: filters.governorate }} />

      <JobsPagination page={page} totalPages={totalPages} filters={{ subject: filters.subject, stage: filters.stage, governorate: filters.governorate }} />
    </div>
  );
}
