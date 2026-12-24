"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import type { JobFilters } from "../server/jobs.queries";

type Props = { page: number; totalPages: number; filters: Omit<JobFilters, "page"> };

function buildUrl(filters: Omit<JobFilters, "page">, page: number) {
  const params = new URLSearchParams();
  if (filters.subject) params.set("subject", filters.subject);
  if (filters.stage) params.set("stage", filters.stage);
  if (filters.governorate) params.set("governorate", filters.governorate);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/jobs?${qs}` : "/jobs";
}

function pageList(current: number, total: number) {
  const pages: (number | "...")[] = [];
  const delta = 1;
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }
  return pages;
}

export default function JobsPagination({ page, totalPages, filters }: Props) {
  const { lang } = useLang();
  const ar = lang === "ar";
  if (totalPages <= 1) return null;

  const prevArrow = "‹";
  const nextArrow = "›";

  return (
    <nav aria-label="pagination" className="mt-12 flex items-center justify-center gap-2">
      {page > 1 ? (
        <Link
          href={buildUrl(filters, page - 1)}
          aria-label={ar ? "الصفحة السابقة" : "Previous page"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/80 text-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <span aria-hidden="true" className="text-xl leading-none">{prevArrow}</span>
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-white/40 text-muted-foreground/50"
        >
          <span aria-hidden="true" className="text-xl leading-none">{prevArrow}</span>
        </span>
      )}

      <div className="flex items-center gap-1 rounded-full border border-border/60 bg-white/60 p-1 shadow-sm backdrop-blur-sm">
        {pageList(page, totalPages).map((p, i) =>
          p === "..." ? (
            <span key={`ellipsis-${i}`} className="px-2 text-muted-foreground">
              …
            </span>
          ) : p === page ? (
            <span
              key={p}
              aria-current="page"
              className="inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-primary-dark px-3 text-sm font-semibold text-white shadow"
            >
              {p}
            </span>
          ) : (
            <Link
              key={p}
              href={buildUrl(filters, p)}
              className="inline-flex h-8 min-w-8 items-center justify-center rounded-full px-3 text-sm font-medium text-foreground transition hover:bg-primary/10 hover:text-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              {p}
            </Link>
          ),
        )}
      </div>

      {page < totalPages ? (
        <Link
          href={buildUrl(filters, page + 1)}
          aria-label={ar ? "الصفحة التالية" : "Next page"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/80 text-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        >
          <span aria-hidden="true" className="text-xl leading-none">{nextArrow}</span>
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/60 bg-white/40 text-muted-foreground/50"
        >
          <span aria-hidden="true" className="text-xl leading-none">{nextArrow}</span>
        </span>
      )}
    </nav>
  );
}
