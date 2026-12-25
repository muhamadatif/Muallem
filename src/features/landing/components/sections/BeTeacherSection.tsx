"use client";

import { motion } from "framer-motion";
import TeacherWizard from "@/features/teacher-registration/components/TeacherWizard";
import { useLang } from "@/lib/i18n";
import type { PublicJob } from "@/features/jobs/server/jobs.queries";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function BeTeacherSection({ job }: { job: PublicJob | null }) {
  const { t, lang } = useLang();
  const ar = lang === "ar";

  const heading = job
    ? ar
      ? `بتقدم على: ${job.subject.ar} — ${job.institution.ar}، ${job.governorate.ar}`
      : `Applying for: ${job.subject.en} — ${job.institution.en}, ${job.governorate.en}`
    : t.beTeacher.title;

  return (
    <section
      id="be-teacher"
      className="min-h-screen flex flex-col justify-center py-16 bg-gradient-to-b from-background to-primary/5"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="lg:sticky lg:top-24"
        >
          <h1 className="text-3xl font-bold">{heading}</h1>
          <p className="mt-3 text-muted-foreground">
            {job
              ? ar
                ? "أكمل التسجيل، وسنضيف تقديمك على الوظيفة المختارة تلقائيًا."
                : "Complete registration and your application will be added automatically."
              : t.beTeacher.subtitle}
          </p>
          <img
            src="/images/teacher.webp"
            alt={t.beTeacher.imageAlt}
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            className="mt-6 hidden aspect-[4/3] w-full rounded-2xl object-cover lg:block lg:aspect-auto lg:h-[420px]"
          />
        </motion.div>
        <div className="scroll-mt-[88px]">
          <TeacherWizard job={job} />
        </div>
      </div>
    </section>
  );
}
