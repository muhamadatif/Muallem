"use client";

import TeacherWizard from "@/features/teacher-registration/components/TeacherWizard";
import { useLang } from "@/lib/i18n";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function BeTeacherSection() {
  const { t } = useLang();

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
          className="hidden lg:sticky lg:top-24 lg:block"
        >
          <h1 className="text-3xl font-bold">{t.beTeacher.title}</h1>
          <p className="mt-3 text-muted-foreground">{t.beTeacher.subtitle}</p>
          <img
            src="/images/teacher.webp"
            alt={t.beTeacher.imageAlt}
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            className="mt-6 aspect-[4/3] w-full rounded-2xl object-cover lg:aspect-auto lg:h-[420px]"
          />
        </motion.div>
        <div className="scroll-mt-[88px]">
          <TeacherWizard />
        </div>
      </div>
    </section>
  );
}
