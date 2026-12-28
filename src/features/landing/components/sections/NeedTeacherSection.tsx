"use client";

import SchoolWizard from "@/features/school-vacancy/components/SchoolWizard";
import { useLang } from "@/lib/i18n";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function NeedTeacherSection() {
  const { t } = useLang();

  return (
    <section
      id="need-teacher"
      className="flex min-h-screen flex-col justify-center bg-white py-16"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-8 px-4 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="min-w-0 lg:sticky lg:top-24"
        >
          <h1 className="text-3xl font-bold">{t.needTeacher.title}</h1>
          <p className="mt-3 text-muted-foreground">{t.needTeacher.subtitle}</p>
          <img
            src="/images/school-building.webp"
            alt={t.needTeacher.imageAlt}
            width={1200}
            height={1800}
            loading="lazy"
            decoding="async"
            className="mt-6 aspect-[4/3] w-full rounded-2xl object-cover lg:aspect-auto lg:h-[420px]"
          />
        </motion.div>
        <div className="min-w-0 scroll-mt-[88px]">
          <SchoolWizard />
        </div>
      </div>
    </section>
  );
}
