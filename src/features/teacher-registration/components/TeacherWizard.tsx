"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { useTeacherRegistration } from "../hooks/useTeacherRegistration";
import StepPersonal from "./steps/StepPersonal";
import StepSubjects from "./steps/StepSubjects";
import StepLocation from "./steps/StepLocation";
import StepPreferences from "./steps/StepPreferences";
import SuccessCheck from "@/components/feedback/SuccessCheck";
import ProofStrip from "@/components/ProofStrip";

const STEPS = [StepPersonal, StepSubjects, StepLocation, StepPreferences];
const TITLES = ["s1t", "s2t", "s3t", "s4t"] as const;

export default function TeacherWizard() {
  const { t, lang } = useLang();
  const tr = t.teacher;
  const w = t.wizard;
  const searchParams = useSearchParams();
  const vacancyId = searchParams.get("vacancy");
  const { form, step, next, back, done, isSubmitting, error } = useTeacherRegistration();
  const [vacancyTitle, setVacancyTitle] = useState("");
  const [vacancyArea, setVacancyArea] = useState("");

  useEffect(() => {
    if (!vacancyId) return;
    let active = true;
    fetch(`/api/jobs/${vacancyId}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((job) => {
        if (!active || !job) return;
        setVacancyTitle(job.subject?.ar ?? "");
        setVacancyArea(job.district?.ar ?? job.governorate?.ar ?? "");
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [vacancyId]);

  if (done) {
    const applied = !!vacancyId && !!vacancyTitle;
    const hasCv = !!form.getValues("cvUrl");
    const successText = applied
      ? lang === "ar"
        ? `وصلنا تقديمك على وظيفة «${vacancyTitle}»${vacancyArea ? ` في ${vacancyArea}` : ""}${hasCv ? " مع السيرة الذاتية" : ""}. شكرًا لك! سنراجعه ونعاود التواصل معك خلال 24 ساعة.`
        : `We received your application for “${vacancyTitle}”${vacancyArea ? ` in ${vacancyArea}` : ""}${hasCv ? " with your CV" : ""}. Thanks! We'll review it and get back to you within 24 hours.`
      : hasCv
        ? lang === "ar"
          ? `${w.successTeacher} تم حفظ سيرتك الذاتية.`
          : `${w.successTeacher} Your CV was saved.`
        : w.successTeacher;
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card rounded-2xl p-8 text-center">
        <SuccessCheck />
        <p className="text-lg font-semibold">{successText}</p>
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

        <ProofStrip />
        <p className="mt-4 text-center text-xs text-muted-foreground">
          {lang === "ar" ? "بإرسالك الطلب، أنت موافق على " : "By submitting, you agree to the "}
          <Link href="/privacy" className="font-semibold text-primary hover:underline">
            {lang === "ar" ? "سياسة الخصوصية" : "Privacy Policy"}
          </Link>
          {lang === "ar" ? " و " : " and "}
          <Link href="/terms" className="font-semibold text-primary hover:underline">
            {lang === "ar" ? "الشروط" : "Terms"}
          </Link>
          .
        </p>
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
      </form>
      <p className="mt-4 text-center text-xs text-muted-foreground">{lang === "ar" ? "تحتاج مساعدة؟ واتساب" : "Need help? WhatsApp"} <a href="https://wa.me/201024988972" className="inline-flex min-h-11 items-center px-1 text-primary hover:underline">WhatsApp</a></p>
    </div>
  );
}
