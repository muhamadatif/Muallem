"use client";

import { UseFormReturn } from "react-hook-form";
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
  const { register, watch, formState: { errors } } = form;

  const governorate = watch("city");
  const cities = getCityOptions(governorate, lang);
  const applicantType = watch("applicantType");
  const isInstitution = applicantType !== "individual";

  return (
    <div className="space-y-4">
      <div className="relative">
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="school-applicantType">{tr.applicantType || "نوع الطلب"} *</label>
        <select
          id="school-applicantType" {...register("applicantType")}
          className="w-full appearance-none rounded-2xl border border-border bg-white pe-10 ps-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        >
          <option value="institution">{tr.applicantTypeInst || (lang === "ar" ? "مؤسسة تعليمية" : "Educational institution")}</option>
          <option value="individual">{tr.applicantTypeInd || (lang === "ar" ? "ولي أمر / طلب للمنزل" : "Parent / Home tutoring")}</option>
        </select>
        <svg className="pointer-events-none absolute end-3 top-[calc(50%+0.5rem)] h-4 w-4 -translate-y-1/2 text-muted-foreground" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
        </svg>
        {errors.applicantType && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>

      <div className="relative">
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="school-schoolType">{isInstitution ? tr.schoolType : (lang === "ar" ? "الغرض" : "Request for")} *</label>
        {isInstitution ? (
          <>
            <select
              id="school-schoolType" {...register("schoolType")}
              className="w-full appearance-none rounded-2xl border border-border bg-white pe-10 ps-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              <option value="">{lang === "ar" ? "اختر النوع" : "Choose type"}</option>
              {schoolTypes.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
            <svg className="pointer-events-none absolute end-3 top-[calc(50%+0.5rem)] h-4 w-4 -translate-y-1/2 text-muted-foreground" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
            </svg>
          </>
        ) : (
          <input
            {...register("schoolType")}
            placeholder={lang === "ar" ? "مدرس خصوصي / دروس منزلية" : "Private tutor / Home lessons"}
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        )}
        {errors.schoolType && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="school-schoolName">{isInstitution ? tr.institutionName : (tr.institutionNameInd || (lang === "ar" ? "اسم ولي الأمر" : "Parent's full name"))} *</label>
        <input
          id="school-schoolName" {...register("schoolName")}
          placeholder={isInstitution ? (lang === "ar" ? "مدرسة النور / كلية..." : "Al-Noor School / College...") : (lang === "ar" ? "الاسم بالكامل" : "Full name")}
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {errors.schoolName && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>

      <div className="relative">
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="school-city">{tr.city} *</label>
        <select
          id="school-city" {...register("city", { onChange: () => form.resetField("district") })}
          className="w-full appearance-none rounded-2xl border border-border bg-white pe-10 ps-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        >
          <option value="">{lang === "ar" ? "اختر المحافظة" : "Choose governorate"}</option>
          {govs.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <svg className="pointer-events-none absolute end-3 top-[calc(50%+0.5rem)] h-4 w-4 -translate-y-1/2 text-muted-foreground" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
        </svg>
        {errors.city && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>

      <div className="relative">
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="school-district">{tr.district} *</label>
        <select
          id="school-district" {...register("district")}
          disabled={!governorate}
          className="w-full appearance-none rounded-2xl border border-border bg-white pe-10 ps-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
        >
          <option value="">{lang === "ar" ? "اختر المدينة" : "Choose city"}</option>
          {cities.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <svg className="pointer-events-none absolute end-3 top-[calc(50%+0.5rem)] h-4 w-4 -translate-y-1/2 text-muted-foreground" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
        </svg>
        {errors.district && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>
    </div>
  );
}
