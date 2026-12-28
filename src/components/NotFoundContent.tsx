"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function NotFoundContent() {
  const { t, lang } = useLang();
  const n = t.notFound;
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center gap-6 px-4 py-16 text-center">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1 className="text-2xl font-bold text-foreground">{n.title}</h1>
      <p className="max-w-md text-muted-foreground">{n.desc}</p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-full bg-primary-dark px-6 text-sm font-semibold text-white transition hover:bg-foreground"
        >
          {n.home}
        </Link>
        <Link
          href={lang === "ar" ? "/jobs" : "/jobs?lang=en"}
          className="inline-flex min-h-11 items-center rounded-full border border-primary px-6 text-sm font-semibold text-primary transition hover:bg-primary/5"
        >
          {n.jobs}
        </Link>
      </div>
    </main>
  );
}
