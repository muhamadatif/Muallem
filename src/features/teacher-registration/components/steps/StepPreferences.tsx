"use client";

import { UseFormReturn } from "react-hook-form";
import { useLang } from "@/lib/i18n";
import { TeacherFormValues } from "../../schemas/teacher.schema";

type Props = {
  form: UseFormReturn<TeacherFormValues>;
};

export default function StepPreferences({ form }: Props) {
  const { t, lang } = useLang();
  const tr = t.teacher;
  const { register } = form;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="teacher-salaryMin">{tr.salaryMin}</label>
          <input
            type="number"
            inputMode="numeric"
            id="teacher-salaryMin" {...register("salaryMin")}
            placeholder="8000"
            dir="ltr"
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-right text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="teacher-salaryMax">{tr.salaryMax}</label>
          <input
            type="number"
            inputMode="numeric"
            id="teacher-salaryMax" {...register("salaryMax")}
            placeholder="12000"
            dir="ltr"
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-right text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>
      {form.formState.errors.salaryMax && (
        <p className="text-xs text-destructive">{lang === "ar" ? "الحد الأدنى يجب أن لا يتجاوز المستهدف" : "Minimum must not exceed target"}</p>
      )}
      <div>
        <textarea
          {...register("notes")}
          rows={3}
          placeholder={lang === "ar" ? "أي تفاصيل تحب تضيفها" : "Any details you would like to add"}
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
    </div>
  );
}
