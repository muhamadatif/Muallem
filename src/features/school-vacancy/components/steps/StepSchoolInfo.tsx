"use client";

import { Controller, UseFormReturn } from "react-hook-form";
import Select from "@/components/ui/Select";
import { useLang } from "@/lib/i18n";
import { getCityOptions, getGovernorateOptions, schoolTypesAr, schoolTypesEn } from "@/lib/governorates";
import { SchoolFormValues } from "../../schemas/school.schema";

type Props = {
  form: UseFormReturn<SchoolFormValues>;
};

export default function StepSchoolInfo({ form }: Props) {
  const { t, lang } = useLang();
  const tr = t.school;
  const govs = getGovernorateOptions(lang);
  const schoolTypes = lang === "ar" ? schoolTypesAr : schoolTypesEn;
  const { register, control, watch, formState: { errors } } = form;

  const governorate = watch("city");
  const cities = getCityOptions(governorate, lang);
  const applicantType = watch("applicantType");
  const isInstitution = applicantType !== "individual";

  const applicantOptions = [
    { value: "institution", label: tr.applicantTypeInst || (lang === "ar" ? "مؤسسة تعليمية" : "Educational institution") },
    { value: "individual", label: tr.applicantTypeInd || (lang === "ar" ? "ولي أمر / طلب للمنزل" : "Parent / Home tutoring") },
  ];

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-applicantType">{tr.applicantType || "نوع الطلب"} *</label>
        <Controller
          name="applicantType"
          control={control}
          render={({ field }) => (
            <Select
              id="school-applicantType"
              value={field.value ?? "institution"}
              onChange={field.onChange}
              onBlur={field.onBlur}
              options={applicantOptions}
              placeholder={lang === "ar" ? "اختر" : "Choose"}
              invalid={!!errors.applicantType}
            />
          )}
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor={isInstitution ? "school-schoolType" : "school-schoolType-input"}>
          {isInstitution ? tr.schoolType : (lang === "ar" ? "الغرض" : "Request for")} *
        </label>
        {isInstitution ? (
          <Controller
            name="schoolType"
            control={control}
            render={({ field }) => (
              <Select
                id="school-schoolType"
                value={field.value ?? ""}
                onChange={field.onChange}
                onBlur={field.onBlur}
                options={schoolTypes.map((o) => ({ value: o, label: o }))}
                placeholder={lang === "ar" ? "اختر النوع" : "Choose type"}
                invalid={!!errors.schoolType}
              />
            )}
          />
        ) : (
          <input
            id="school-schoolType-input"
            {...register("schoolType")}
            placeholder={lang === "ar" ? "مدرس خصوصي / دروس منزلية" : "Private tutor / Home lessons"}
            className="h-12 w-full rounded-2xl border border-border bg-white/95 px-4 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        )}
        {errors.schoolType && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-schoolName">{isInstitution ? tr.institutionName : (tr.institutionNameInd || (lang === "ar" ? "اسم ولي الأمر" : "Parent's full name"))} *</label>
        <input
          id="school-schoolName" {...register("schoolName")}
          placeholder={isInstitution ? (lang === "ar" ? "مثال: مدرسة النور الدولية" : "e.g. Al-Noor International School") : (lang === "ar" ? "الاسم الكامل" : "Full name")}
          className="h-12 w-full rounded-2xl border border-border bg-white/95 px-4 text-sm shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {errors.schoolName && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-city">{tr.city} *</label>
        <Controller
          name="city"
          control={control}
          render={({ field }) => (
            <Select
              id="school-city"
              value={field.value ?? ""}
              onChange={(v) => {
                field.onChange(v);
                form.resetField("district");
              }}
              onBlur={field.onBlur}
              options={govs}
              placeholder={lang === "ar" ? "اختر المحافظة" : "Choose governorate"}
              invalid={!!errors.city}
            />
          )}
        />
        {errors.city && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="school-district">{tr.district} *</label>
        <Controller
          name="district"
          control={control}
          render={({ field }) => (
            <Select
              id="school-district"
              value={field.value ?? ""}
              onChange={field.onChange}
              onBlur={field.onBlur}
              options={cities}
              disabled={!governorate}
              placeholder={lang === "ar" ? "اختر المنطقة" : "Choose area"}
              invalid={!!errors.district}
            />
          )}
        />
        {errors.district && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>
    </div>
  );
}
