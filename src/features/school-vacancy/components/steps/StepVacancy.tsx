"use client";

import { Controller, UseFormReturn } from "react-hook-form";
import MultiSelect from "@/components/ui/MultiSelect";
import { useLang } from "@/lib/i18n";
import { REQUEST_STAGES, selectStages } from "@/lib/stages";
import { subjectOptions } from "@/lib/subjects";
import { SchoolFormValues } from "../../schemas/school.schema";

type Props = {
  form: UseFormReturn<SchoolFormValues>;
};

export default function StepVacancy({ form }: Props) {
  const { t, lang } = useLang();
  const tr = t.school;
  const subjectList = subjectOptions(lang);
  const stageList = REQUEST_STAGES.map((s) => ({ value: s.key, label: lang === "ar" ? s.ar : s.en }));
  const { register, control, watch, formState: { errors } } = form;
  const selectedSubjects = watch("subject") ?? [];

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
        {errors.subject && <p className="mt-1 text-xs text-destructive">{lang === "ar" ? "اختر مادة واحدة على الأقل" : "Select at least one subject"}</p>}
      </div>
      {selectedSubjects.includes("other") && (
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-subjectOther">
            {lang === "ar" ? "حدّد المادة أو الدور" : "Specify the subject or role"} *
          </label>
          <input
            id="school-subjectOther" {...register("subjectOther")}
            placeholder={lang === "ar" ? "مثال: مدرس كمبيوتر للمراحل الصغيرة" : "e.g. Computer teacher for early years"}
            className="h-12 w-full rounded-2xl border border-border bg-white/95 px-4 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          {errors.subjectOther && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
        </div>
      )}
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-educationStage">
          {tr.stage} * <span className="font-normal text-muted-foreground">{lang === "ar" ? "(يمكن اختيار أكثر من مرحلة)" : "(more than one allowed)"}</span>
        </label>
        <Controller
          name="educationStage"
          control={control}
          render={({ field }) => (
            <MultiSelect
              id="school-educationStage"
              value={field.value ?? []}
              onChange={(next) => field.onChange(selectStages(field.value ?? [], next))}
              onBlur={field.onBlur}
              options={stageList}
              placeholder={lang === "ar" ? "اختر مرحلة أو أكثر" : "Select one or more stages"}
              searchPlaceholder={lang === "ar" ? "ابحث عن مرحلة..." : "Search stages..."}
              clearLabel={lang === "ar" ? "مسح" : "Clear"}
              noResultsLabel={lang === "ar" ? "لا توجد نتائج" : "No matches"}
              invalid={!!errors.educationStage}
            />
          )}
        />
        {errors.educationStage && <p className="mt-1 text-xs text-destructive">{lang === "ar" ? "اختر المرحلة" : "Choose a stage"}</p>}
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
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-description">{lang === "ar" ? "وصف الوظيفة" : "Job description"}</label>
        <textarea
          id="school-description" {...register("description")}
          rows={3}
          placeholder={lang === "ar" ? "صف المهام والمسؤوليات..." : "Describe the role and responsibilities..."}
          className="h-auto w-full rounded-2xl border border-border bg-white/95 px-4 py-3 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-requirements">{tr.requirements || (lang === "ar" ? "المتطلبات" : "Requirements")}</label>
        <textarea
          id="school-requirements" {...register("requirements")}
          rows={3}
          placeholder={lang === "ar" ? "مثال: خبرة 3 سنوات على الأقل" : "e.g. at least 3 years of experience"}
          className="h-auto w-full rounded-2xl border border-border bg-white/95 px-4 py-3 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-workingHours">{lang === "ar" ? "ساعات العمل" : "Working hours"}</label>
          <input
            id="school-workingHours" {...register("workingHours")}
            placeholder={lang === "ar" ? "مثال: 7:30 ص - 2:30 م" : "e.g. 7:30 AM - 2:30 PM"}
            className="h-12 w-full rounded-2xl border border-border bg-white/95 px-4 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-startDate">{lang === "ar" ? "تاريخ البدء" : "Start date"}</label>
          <input
            id="school-startDate" {...register("startDate")}
            type="date"
            className="h-12 w-full rounded-2xl border border-border bg-white/95 px-4 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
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
          dir="ltr"
          className="h-12 w-full rounded-2xl border border-border bg-white/95 px-4 text-right text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {errors.phone && <p className="mt-1 text-xs text-destructive">{lang === "ar" ? "أدخل رقم هاتف صحيح، مثل 01012345678" : "Enter a valid phone number, e.g. 01012345678"}</p>}
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-email">{tr.email}</label>
        <input
          type="email"
          id="school-email" {...register("email")}
          placeholder="email@example.com"
          dir="ltr"
          className="h-12 w-full rounded-2xl border border-border bg-white/95 px-4 text-right text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
    </div>
  );
}
