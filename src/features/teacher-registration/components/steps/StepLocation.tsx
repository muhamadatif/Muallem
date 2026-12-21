"use client";

import { UseFormReturn } from "react-hook-form";
import { useLang } from "@/lib/i18n";
import { getCityOptions, getGovernorateOptions } from "@/lib/governorates";
import { TeacherFormValues } from "../../schemas/teacher.schema";

type Props = {
  form: UseFormReturn<TeacherFormValues>;
};

export default function StepLocation({ form }: Props) {
  const { t, lang } = useLang();
  const tr = t.teacher;
  const avail = t.availability;
  const { register, watch, formState: { errors } } = form;

  const governorate = watch("city");
  const govs = getGovernorateOptions(lang);
  const cities = getCityOptions(governorate, lang);

  return (
    <div className="space-y-4">
      <div className="relative">
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="teacher-city">{tr.city} *</label>
        <select
          id="teacher-city" {...register("city", { onChange: () => form.resetField("district") })}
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
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="teacher-district">{tr.district} *</label>
        <select
          id="teacher-district" {...register("district")}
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
      <div>
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="teacher-yearsExperience">{tr.yearsExperience}</label>
        <input
          type="number"
          id="teacher-yearsExperience" {...register("yearsExperience")}
          placeholder="5"
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div className="relative">
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="teacher-availability">{tr.availability}</label>
        <select
          id="teacher-availability" {...register("availability")}
          className="w-full appearance-none rounded-2xl border border-border bg-white pe-10 ps-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        >
          <option value="">{lang === "ar" ? "اختر" : "Choose"}</option>
          {avail.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <svg className="pointer-events-none absolute end-3 top-[calc(50%+0.5rem)] h-4 w-4 -translate-y-1/2 text-muted-foreground" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
        </svg>
      </div>
    </div>
  );
}
