"use client";

import { UseFormReturn } from "react-hook-form";
import { useLang } from "@/lib/i18n";
import { subjectsAr, subjectsEn } from "@/lib/governorates";
import { SchoolFormValues } from "../../schemas/school.schema";

type Props = {
  form: UseFormReturn<SchoolFormValues>;
};

export default function StepVacancy({ form }: Props) {
  const { t, lang } = useLang();
  const tr = t.school;
  const stages = t.stages;
  const subjects = lang === "ar" ? subjectsAr : subjectsEn;
  const { register, formState: { errors } } = form;

  return (
    <div className="space-y-4">
      <div className="relative">
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="school-subject">{tr.subject} *</label>
        <select
          id="school-subject" {...register("subject")}
          className="w-full appearance-none rounded-2xl border border-border bg-white pe-10 ps-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        >
          <option value="">{lang === "ar" ? "اختر المادة" : "Choose subject"}</option>
          {subjects.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <svg className="pointer-events-none absolute end-3 top-[calc(50%+0.5rem)] h-4 w-4 -translate-y-1/2 text-muted-foreground" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
        </svg>
        {errors.subject && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>
      <div className="relative">
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="school-educationStage">{tr.stage} *</label>
        <select
          id="school-educationStage" {...register("educationStage")}
          className="w-full appearance-none rounded-2xl border border-border bg-white pe-10 ps-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        >
          <option value="">{lang === "ar" ? "اختر المرحلة" : "Choose stage"}</option>
          {stages.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <svg className="pointer-events-none absolute end-3 top-[calc(50%+0.5rem)] h-4 w-4 -translate-y-1/2 text-muted-foreground" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
        </svg>
        {errors.educationStage && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="school-location">{tr.location} *</label>
        <input
          id="school-location" {...register("location")}
          placeholder={lang === "ar" ? "العنوان بالتفصيل" : "Full address"}
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {errors.location && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="school-contactPerson">{tr.contactPerson}</label>
        <input
          id="school-contactPerson" {...register("contactPerson")}
          placeholder={lang === "ar" ? "اسم الشخص المسؤول للتواصل" : "Contact person"}
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="school-phone">{tr.phone} *</label>
        <input
          id="school-phone" {...register("phone")}
          placeholder="+20 1XX XXX XXXX"
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {errors.phone && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="school-email">{tr.email}</label>
        <input
          type="email"
          id="school-email" {...register("email")}
          placeholder="email@example.com"
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
    </div>
  );
}
