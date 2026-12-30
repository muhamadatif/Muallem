"use client";

import Link from "next/link";
import CountUp from "@/components/CountUp";
import { useLang } from "@/lib/i18n";
import { WEEKLY_MATCH_THRESHOLD } from "@/lib/site";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function HeroSection({ weeklyTeachers }: { weeklyTeachers: number }) {
  const { t, lang } = useLang();
  const ar = lang === "ar";
  const showMatches = weeklyTeachers >= WEEKLY_MATCH_THRESHOLD;

  return (
    <section className="relative min-h-screen flex flex-col justify-center">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -z-10 top-16 end-10 h-72 w-72 rounded-full bg-primary/15 blur-2xl will-change-transform"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -30, 0], y: [0, 36, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -z-10 bottom-10 start-10 h-80 w-80 rounded-full bg-accent/15 blur-2xl will-change-transform"
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">{t.hero.title}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{t.hero.subtitle}</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <Link
            href="/schools"
            className="group rounded-3xl border border-primary/20 bg-primary/5 p-8 text-center transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="text-4xl">🏫</div>
            <h2 className="mt-4 text-2xl font-bold text-primary-dark">{ar ? "أنا مدرسة" : "I'm a school"}</h2>
            <p className="mt-2 text-muted-foreground">{ar ? "أبحث عن مدرسين" : "Looking for teachers"}</p>
          </Link>
          <Link
            href="/teachers"
            className="group rounded-3xl border border-accent/20 bg-accent/5 p-8 text-center transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="text-4xl">👩‍🏫</div>
            <h2 className="mt-4 text-2xl font-bold text-primary-dark">{ar ? "أنا مدرس" : "I'm a teacher"}</h2>
            <p className="mt-2 text-muted-foreground">{ar ? "أبحث عن وظيفة" : "Looking for a job"}</p>
          </Link>
        </div>
      </div>
    </section>
  );
}
