"use client";

import { Controller, UseFormReturn } from "react-hook-form";
import Select from "@/components/ui/Select";
import MultiSelect from "@/components/ui/MultiSelect";
import { useLang } from "@/lib/i18n";
import { subjectOptions } from "@/lib/subjects";
import { TeacherFormValues } from "../../schemas/teacher.schema";

type Props = {
  form: UseFormReturn<TeacherFormValues>;
};

export default function StepSubjects({ form }: Props) {
  const { t, lang } = useLang();
  const tr = t.teacher;
  const stages = t.stages;
  const options = subjectOptions(lang);
  const { control, formState: { errors } } = form;

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="teacher-subjects">{tr.subjects} *</label>
        <Controller
          name="subjects"
          control={control}
          render={({ field }) => (
            <MultiSelect
              id="teacher-subjects"
              value={field.value ?? []}
              onChange={field.onChange}
              onBlur={field.onBlur}
              options={options}
              placeholder={lang === "ar" ? "اختر مادة أو أكثر" : "Select one or more subjects"}
              searchPlaceholder={lang === "ar" ? "ابحث عن مادة..." : "Search subjects..."}
              clearLabel={lang === "ar" ? "مسح" : "Clear"}
              noResultsLabel={lang === "ar" ? "لا توجد نتائج" : "No matches"}
              invalid={!!errors.subjects}
            />
          )}
        />
        {errors.subjects && <p className="mt-1 text-xs text-destructive">{lang === "ar" ? "اختر مادة واحدة على الأقل" : "Select at least one subject"}</p>}
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="teacher-educationStage">{tr.stage} *</label>
        <Controller
          name="educationStage"
          control={control}
          render={({ field }) => (
            <Select
              id="teacher-educationStage"
              value={field.value ?? ""}
              onChange={field.onChange}
              onBlur={field.onBlur}
              options={stages.map((o) => ({ value: o, label: o }))}
              placeholder={lang === "ar" ? "اختر المرحلة" : "Choose stage"}
              invalid={!!errors.educationStage}
            />
          )}
        />
        {errors.educationStage && <p className="mt-1 text-xs text-destructive">{lang === "ar" ? "اختر المرحلة" : "Choose a stage"}</p>}
      </div>
    </div>
  );
}
