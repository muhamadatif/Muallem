import type { Metadata } from "next";
import Link from "next/link";
import JobsBrowser from "@/features/jobs/components/JobsBrowser";
import { listPublicJobs, type JobFilters } from "@/features/jobs/server/jobs.queries";
import { SITE_NAME_AR } from "@/lib/site";

export const revalidate = 300;

const TITLE = `الوظايف المفتوحة | ${SITE_NAME_AR}`;
const DESCRIPTION = "وظايف تدريس مفتوحة في المدارس والكليات والحضانات في مصر. فلتر بالمادة والمرحلة والمحافظة وقدّم بسهولة.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/jobs" },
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
      <header className="mb-10 max-w-2xl">
        <h1 className="text-3xl font-bold sm:text-4xl">الوظايف المفتوحة</h1>
        <p className="mt-3 text-muted-foreground">
          مدارس وكليات وحضانات بتدور على مدرسين دلوقتي. اختار المادة والمرحلة والمحافظة اللي تناسبك.
        </p>
      </header>
      <JobsBrowser jobs={jobs} filters={{ subject: filters.subject, stage: filters.stage, governorate: filters.governorate }} />

      {totalPages > 1 && (
        <nav aria-label="pagination" className="mt-10 flex items-center justify-center gap-2 text-sm">
          {page > 1 && (
            <Link
              href={buildPageUrl(filters, page - 1)}
              className="rounded-full border border-border px-4 py-2 transition hover:bg-muted"
            >
              ← {page - 1}
            </Link>
          )}
          <span className="px-3 text-muted-foreground">
            {page} / {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={buildPageUrl(filters, page + 1)}
              className="rounded-full bg-primary-dark px-4 py-2 text-white transition hover:bg-foreground"
            >
              {page + 1} →
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
