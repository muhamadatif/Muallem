import Link from "next/link";
import { listPublicJobs } from "../server/jobs.queries";
import { pick, salaryText } from "../lib/format";

export default async function LatestJobs() {
  const { jobs } = await listPublicJobs();
  const top = jobs.slice(0, 6);
  if (top.length === 0) return null;

  return (
    <section id="jobs" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">وظايف مفتوحة دلوقتي</h2>
          <p className="mt-2 text-muted-foreground">آخر الوظايف اللي المؤسسات نشرنها. شوف كلها في صفحة الوظايف.</p>
        </div>
        <Link href="/jobs" className="inline-flex shrink-0 min-h-11 items-center rounded-full bg-primary-dark px-5 text-sm font-semibold text-white transition hover:bg-foreground">
          شوف كل الوظايف →
        </Link>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {top.map((job) => (
          <li key={job.id}>
            <Link
              href={`/jobs/${job.id}`}
              className="flex h-full flex-col gap-2 rounded-3xl border border-white/70 bg-white/80 p-5 shadow-lg shadow-primary/5 backdrop-blur-md transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <h3 className="font-bold text-foreground">{job.subject.ar}</h3>
              <p className="text-sm text-muted-foreground">{job.stage.ar}</p>
              <p className="text-sm text-muted-foreground">{job.governorate.ar}{job.district ? ` · ${job.district.ar}` : ""}</p>
              <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-3 text-sm">
                <span className="font-semibold text-primary-dark">{salaryText(job.salaryMin, job.salaryMax, "ar")}</span>
                <span className="text-xs text-muted-foreground">{pick(job.institution, "ar")}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
