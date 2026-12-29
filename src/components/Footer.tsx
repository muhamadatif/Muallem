"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { SITE_EMAIL, SITE_PHONE } from "@/lib/site";

const WHATSAPP_URL = `https://wa.me/${SITE_PHONE.replace(/\D/g, "")}`;

const Icon = ({ d }: { d: string }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

export default function Footer() {
  const { t, lang } = useLang();
  const ar = lang === "ar";
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-12 overflow-hidden bg-primary-dark text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 end-0 h-72 w-72 rounded-full bg-teal-300/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 start-0 h-72 w-72 rounded-full bg-amber-300/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div>
          <p className="text-2xl font-bold">{t.siteName}</p>
          <p className="mt-3 max-w-md text-sm leading-7 text-teal-50/80">{t.footer.description}</p>
          <a
            href={WHATSAPP_URL}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-primary-dark transition hover:bg-teal-50"
          >
            <Icon d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5A8.5 8.5 0 1 1 21 11.5Z" />
            {ar ? "كلمنا على واتساب" : "Chat on WhatsApp"}
          </a>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-100/70">{t.footer.contact}</p>
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            <li>
              <a href={`tel:${SITE_PHONE.replace(/\s/g, "")}`} dir="ltr" className="inline-flex min-h-11 items-center gap-3 rounded-lg transition hover:text-amber-200">
                <Icon d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
                {SITE_PHONE}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE_EMAIL}`} className="inline-flex min-h-11 items-center gap-3 rounded-lg break-all transition hover:text-amber-200">
                <Icon d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 2 8 6 8-6" />
                {SITE_EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-5 text-xs text-teal-100/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {t.siteName}. {t.footer.rights}</p>
          <nav aria-label={ar ? "قانوني" : "Legal"} className="flex items-center gap-4">
            <Link href="/privacy" className="inline-flex min-h-11 items-center text-sm text-teal-50 transition hover:text-amber-200">
              {t.footer.privacyLabel}
            </Link>
            <Link href="/terms" className="inline-flex min-h-11 items-center text-sm text-teal-50 transition hover:text-amber-200">
              {t.footer.termsLabel}
            </Link>
            <Link href="/delete-data" className="inline-flex min-h-11 items-center text-sm text-teal-50 transition hover:text-amber-200">
              {t.footer.deleteDataLabel}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
