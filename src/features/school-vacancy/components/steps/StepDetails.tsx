"use client";

import { UseFormReturn } from "react-hook-form";
import { useLang } from "@/lib/i18n";
import { SchoolFormValues } from "../../schemas/school.schema";

type Props = {
  form: UseFormReturn<SchoolFormValues>;
};

export default function StepDetails({ form }: Props) {
  const { t, lang } = useLang();
  const tr = t.school;
  const { register } = form;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="school-salaryMin">{tr.salaryMin}</label>
          <input
            type="number"
            id="school-salaryMin" {...register("salaryMin")}
            placeholder="10000"
            dir="ltr"
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-right text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="school-salaryMax">{tr.salaryMax}</label>
          <input
            type="number"
            id="school-salaryMax" {...register("salaryMax")}
            placeholder="15000"
            dir="ltr"
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-right text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>
      <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-notes">
        {lang === "ar" ? "ملاحظات" : "Notes"}
      </label>
      <textarea
        id="school-notes"
        {...register("notes")}
        rows={2}
        placeholder={lang === "ar" ? "أي تفاصيل أخرى" : "Any other details"}
        className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
