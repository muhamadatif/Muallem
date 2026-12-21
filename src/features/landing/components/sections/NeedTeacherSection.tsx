"use client";

import { useState } from "react";
import SchoolWizard from "@/features/school-vacancy/components/SchoolWizard";
import { useLang } from "@/lib/i18n";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function NeedTeacherSection() {
  const { t } = useLang();
  const [imageReady, setImageReady] = useState(false);

  return (
    <section
      id="need-teacher"
      className="flex min-h-screen flex-col justify-center bg-white py-16"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="order-first lg:sticky lg:top-24 lg:order-none"
        >
          <h2 className="text-3xl font-bold">{t.needTeacher.title}</h2>
          <p className="mt-3 text-muted-foreground">{t.needTeacher.subtitle}</p>
          <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted lg:aspect-auto lg:h-[420px]">
            <img
              src="/images/school-building.webp"
              alt={t.needTeacher.imageAlt}
              width={1200}
              height={1800}
              loading="lazy"
              decoding="async"
              onLoad={() => setImageReady(true)}
              className={`h-full w-full object-cover transition-opacity duration-500 ${imageReady ? "opacity-100" : "opacity-0"}`}
            />
          </div>
        </motion.div>
        <div>
          <SchoolWizard />
        </div>
      </div>
    </section>
  );
}
