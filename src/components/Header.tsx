"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

export default function Header() {
  const { lang, setLang, t } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    setOpen(false);
    setActiveHash("");
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;
    const sectionIds = ["how", "jobs", "faq"];
    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }
        // Keep nothing highlighted while the hero is in view.
        if (window.scrollY < 120) {
          setActiveHash("");
          return;
        }
        let best = "";
        let bestRatio = 0.12;
        for (const id of sectionIds) {
          const ratio = ratios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            best = `#${id}`;
          }
        }
        setActiveHash(best);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
    );
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  const links = [
    { href: "/#how", label: t.nav.how },
    { href: "/jobs", label: t.nav.jobs },
    { href: "/teachers", label: t.nav.beTeacher },
    { href: "/schools", label: t.nav.needTeacher },
    { href: "/#faq", label: t.nav.faq },
  ];

  const isActive = (href: string) => {
    if (href.includes("#")) {
      if (href === "/#jobs" && pathname === "/jobs") return true;
      return pathname === "/" && activeHash === href.slice(1);
    }
    return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  };

  const teacherFacing = pathname === "/teachers" || pathname === "/jobs" || pathname.startsWith("/jobs/");
  const ctaHref = teacherFacing ? "/teachers#be-teacher" : "/schools";
  const ctaLabel = teacherFacing ? (lang === "ar" ? "سجّل كمدرّس" : "Register as a teacher") : (lang === "ar" ? "ابدأ" : "Start");

  const toggleLang = () => setLang(lang === "ar" ? "en" : "ar");

  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/80 backdrop-blur-md md:bg-white/60 md:backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex min-h-11 items-center gap-2 text-xl font-bold text-primary">
          <Image src={lang === "ar" ? "/logo-ar.svg" : "/logo.svg"} alt="" width={32} height={32} className="h-8 w-8" />
          {t.siteName}
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`inline-flex min-h-11 items-center rounded-full px-3 py-1.5 transition ${isActive(l.href) ? "bg-primary/10 font-semibold text-primary" : "text-muted-foreground hover:text-primary"}`}
            >
              {l.label}
            </Link>
          ))}
          <button
            onClick={toggleLang}
            className="inline-flex min-h-11 items-center rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted"
          >
            {t.nav.toggle}
          </button>
          <Link href={ctaHref} className="inline-flex min-h-11 items-center rounded-full bg-primary-dark px-4 py-2 text-xs font-semibold text-white transition hover:bg-foreground">
            {ctaLabel}
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleLang}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border px-3 text-xs font-semibold"
          >
            {t.nav.toggle}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-primary transition hover:bg-primary/10"
            aria-label={open ? (lang === "ar" ? "إغلاق القائمة" : "Close menu") : (lang === "ar" ? "القائمة" : "Menu")}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <AnimatePresence initial={false} mode="wait">
                <motion.path
                  key={open ? "close" : "open"}
                  initial={{ opacity: 0, rotate: -45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.15 }}
                  d={open ? "M6 6l12 12M6 18L18 6" : "M4 7h16M4 12h16M4 17h10"}
                />
              </AnimatePresence>
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="menu-dropdown overflow-hidden md:hidden">
          <nav aria-label={lang === "ar" ? "القائمة" : "Menu"} className="mx-3 mb-3 rounded-3xl border border-white/70 bg-white/95 p-2 shadow-xl shadow-primary/10 ring-1 ring-primary/5 backdrop-blur-xl">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex min-h-12 items-center justify-between rounded-2xl px-4 text-sm transition ${isActive(l.href) ? "bg-primary/10 font-semibold text-primary-dark" : "text-foreground hover:bg-muted"}`}
              >
                {l.label}
                <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full bg-primary transition ${isActive(l.href) ? "opacity-100" : "opacity-0"}`} />
              </Link>
            ))}
            <Link
              href={ctaHref}
              onClick={() => setOpen(false)}
              className="mt-2 flex min-h-12 items-center justify-center rounded-2xl bg-primary-dark text-sm font-semibold text-white transition hover:bg-foreground"
            >
              {ctaLabel}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
