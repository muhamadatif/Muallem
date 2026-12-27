"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import type { LegalSection } from "./content";

type Bi = { ar: string; en: string };
type Props = { title: Bi; updated: Bi; sections: LegalSection[] };

export default function LegalDocument({ title, updated, sections }: Props) {
  const { lang } = useLang();
  const ar = lang === "ar";
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <Link
        href="/"
        className="group inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-4 py-2 text-sm font-semibold text-primary shadow-sm backdrop-blur transition hover:-translate-x-0.5 hover:border-primary/40 hover:bg-primary/10 hover:shadow-md rtl:hover:translate-x-0.5"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 rtl:rotate-180 rtl:group-hover:translate-x-0.5"
        >
          <path d="M12.5 4.5L7 10l5.5 5.5" />
        </svg>
        {ar ? "الرئيسية" : "Home"}
      </Link>
      <h1 className="mt-4 text-3xl font-bold">{ar ? title.ar : title.en}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{ar ? updated.ar : updated.en}</p>
      <div className="mt-8 flex flex-col gap-8">
        {sections.map((section) => (
          <section key={section.title.en}>
            <h2 className="text-xl font-semibold">{ar ? section.title.ar : section.title.en}</h2>
            <div className="mt-3 flex flex-col gap-3 leading-8 text-foreground/85">
              {section.body.map((p, i) => (
                <p key={i}>{ar ? p.ar : p.en}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
