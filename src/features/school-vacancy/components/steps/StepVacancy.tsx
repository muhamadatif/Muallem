"use client";

import { Controller, UseFormReturn } from "react-hook-form";
import Select from "@/components/ui/Select";
import MultiSelect from "@/components/ui/MultiSelect";
import { useLang } from "@/lib/i18n";
import { subjectOptions } from "@/lib/subjects";
import { SchoolFormValues } from "../../schemas/school.schema";

type Props = {
  form: UseFormReturn<SchoolFormValues>;
};

export default function StepVacancy({ form }: Props) {
  const { t, lang } = useLang();
  const tr = t.school;
  const stages = t.stages;
  const subjectList = subjectOptions(lang);
  const { register, control, formState: { errors } } = form;

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-subject">{tr.subject} *</label>
        <Controller
          name="subject"
          control={control}
          render={({ field }) => (
            <MultiSelect
              id="school-subject"
              value={field.value ?? []}
              onChange={field.onChange}
              onBlur={field.onBlur}
              options={subjectList}
              placeholder={lang === "ar" ? "اختر مادة أو أكثر" : "Select one or more subjects"}
              searchPlaceholder={lang === "ar" ? "ابحث عن مادة..." : "Search subjects..."}
              clearLabel={lang === "ar" ? "مسح" : "Clear"}
              noResultsLabel={lang === "ar" ? "لا توجد نتائج" : "No matches"}
              invalid={!!errors.subject}
            />
          )}
        />
        {errors.subject && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-educationStage">{tr.stage} *</label>
        <Controller
          name="educationStage"
          control={control}
          render={({ field }) => (
            <Select
              id="school-educationStage"
              value={field.value ?? ""}
              onChange={field.onChange}
              onBlur={field.onBlur}
              options={stages.map((o) => ({ value: o, label: o }))}
              placeholder={lang === "ar" ? "اختر المرحلة" : "Choose stage"}
              invalid={!!errors.educationStage}
            />
          )}
        />
        {errors.educationStage && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-location">{tr.location} *</label>
        <input
          id="school-location" {...register("location")}
          placeholder={lang === "ar" ? "العنوان بالتفصيل" : "Full address"}
          className="h-12 w-full rounded-2xl border border-border bg-white/95 px-4 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {errors.location && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-contactPerson">{tr.contactPerson}</label>
        <input
          id="school-contactPerson" {...register("contactPerson")}
          placeholder={lang === "ar" ? "اسم الشخص المسؤول للتواصل" : "Contact person"}
          className="h-12 w-full rounded-2xl border border-border bg-white/95 px-4 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-phone">{tr.phone} *</label>
        <input
          id="school-phone" {...register("phone")}
          placeholder="+20 1XX XXX XXXX"
          className="h-12 w-full rounded-2xl border border-border bg-white/95 px-4 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {errors.phone && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-email">{tr.email}</label>
        <input
          type="email"
          id="school-email" {...register("email")}
          placeholder="email@example.com"
          className="h-12 w-full rounded-2xl border border-border bg-white/95 px-4 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
    </div>
  );
}
