"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLang } from "@/lib/i18n";
import { useTeacherRegistration } from "../hooks/useTeacherRegistration";
import StepPersonal from "./steps/StepPersonal";
import StepSubjects from "./steps/StepSubjects";
import StepLocation from "./steps/StepLocation";
import StepPreferences from "./steps/StepPreferences";
import SuccessCheck from "@/components/feedback/SuccessCheck";
import type { PublicJob } from "@/features/jobs/server/jobs.queries";

const STEPS = [StepPersonal, StepSubjects, StepLocation, StepPreferences];
const TITLES = ["s1t", "s2t", "s3t", "s4t"] as const;

export default function TeacherWizard({ job }: { job?: PublicJob | null }) {
  const { t, lang } = useLang();
  const tr = t.teacher;
  const w = t.wizard;
  const searchParams = useSearchParams();
  const vacancyId = searchParams.get("job") ?? searchParams.get("vacancy");
  const { form, step, next, back, done, applyingVacancy, isSubmitting, error, retryApply, reset } = useTeacherRegistration();
  const [vacancyTitle, setVacancyTitle] = useState(job?.subject?.ar ?? "");
  const [vacancyArea, setVacancyArea] = useState(job?.district?.ar ?? job?.governorate?.ar ?? "");

  useEffect(() => {
    if (job) {
      setVacancyTitle(job.subject?.ar ?? "");
      setVacancyArea(job.district?.ar ?? job.governorate?.ar ?? "");
    }
  }, [job]);

  if (applyingVacancy) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center" role="status" aria-live="polite">
        <p className="text-lg font-semibold">
          {lang === "ar" ? "جارٍ تسجيل تقديمك على الوظيفة…" : "Submitting your application…"}
        </p>
        {error && (
          <div className="mt-3 text-sm text-destructive">
            <p>{lang === "ar" ? "ما قدرناش نسجّل التقديم. جرّب تاني." : "We couldn't record your application. Please try again."}</p>
            <button type="button" onClick={retryApply} className="mt-2 min-h-11 rounded-full border border-destructive px-5 font-semibold">
              {lang === "ar" ? "إعادة المحاولة" : "Try again"}
            </button>
          </div>
        )}
      </div>
    );
  }

  if (done) {
    const applied = !!vacancyId && !!vacancyTitle;
    const hasCv = !!form.getValues("cvUrl");
    const successText = applied
      ? lang === "ar"
        ? `وصلنا تقديمك على وظيفة «${vacancyTitle}»${vacancyArea ? ` في ${vacancyArea}` : ""}${hasCv ? " مع السيرة الذاتية" : ""}.`
        : `We received your application for “${vacancyTitle}”${vacancyArea ? ` in ${vacancyArea}` : ""}${hasCv ? " with your CV" : ""}.`
      : hasCv
        ? lang === "ar"
          ? `${w.successTeacher} تم حفظ سيرتك الذاتية.`
          : `${w.successTeacher} Your CV was saved.`
        : w.successTeacher;
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card rounded-2xl p-8 text-center">
        <SuccessCheck />
        <p className="text-lg font-semibold">{successText}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          {lang === "ar"
            ? "تأكد أن رقمك مفعّل على واتساب — سنراسلك خلال 24 ساعة."
            : "Make sure your number is active on WhatsApp — we’ll message you within 24 hours."}
        </p>
        <Link href="/jobs" className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-primary-dark px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-lg">
          {lang === "ar" ? "شوف الوظائف دلوقتي" : "See jobs now"}
        </Link>
      </motion.div>
    );
  }

  const StepComp = STEPS[step];
  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8">
      <div className="mb-6">
        <div className="mb-2 flex justify-between text-xs text-muted-foreground">
          <span>{w.step} {step + 1} {w.of} {STEPS.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-accent to-primary" initial={false} animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} />
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          next();
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold">{tr[TITLES[step]]}</h3>
            <div className="space-y-4">
              <StepComp form={form} />
            </div>
          </motion.div>
        </AnimatePresence>

        {error && <p className="mt-3 text-sm text-destructive">{w.error}</p>}

        <div className={`mt-6 flex items-center justify-between gap-3 ${lang === "ar" ? "flex-row-reverse" : ""}`}>
          <button type="button" onClick={back} disabled={step === 0}
            className="rounded-full border border-border px-5 min-h-11 py-2.5 text-sm font-semibold text-foreground transition hover:bg-muted disabled:opacity-40">
            {w.back}
          </button>
          <button type="submit" disabled={isSubmitting}
            className="rounded-full bg-primary-dark px-6 min-h-11 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-[0.97] disabled:opacity-60">
            {isSubmitting ? w.submitting : step === STEPS.length - 1 ? w.submit : w.next}
          </button>
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          {lang === "ar" ? "بالتسجيل أنت موافق على " : "By registering, you agree to the "}
          <Link href="/privacy" className="font-semibold text-primary hover:underline">
            {lang === "ar" ? "سياسة الخصوصية" : "Privacy Policy"}
          </Link>
        </p>
      </form>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        {w.help}{" "}
        <a href="https://wa.me/201024988972" className="inline-flex min-h-11 items-center px-1 text-primary hover:underline">{w.whatsapp}</a>
      </p>
    </div>
  );
}
