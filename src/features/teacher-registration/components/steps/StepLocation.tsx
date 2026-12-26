"use client";

import { Controller, UseFormReturn } from "react-hook-form";
import Select from "@/components/ui/Select";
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
  const { register, control, watch, formState: { errors } } = form;

  const governorate = watch("city");
  const govs = getGovernorateOptions(lang);
  const cities = getCityOptions(governorate, lang);

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="teacher-city">{tr.city} *</label>
        <Controller
          name="city"
          control={control}
          render={({ field }) => (
            <Select
              id="teacher-city"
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
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="teacher-district">{tr.district} *</label>
        <Controller
          name="district"
          control={control}
          render={({ field }) => (
            <Select
              id="teacher-district"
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
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="teacher-yearsExperience">{tr.yearsExperience}</label>
        <input
          type="number"
          inputMode="numeric"
          id="teacher-yearsExperience" {...register("yearsExperience")}
          placeholder="5"
          dir="ltr"
          className="h-12 w-full rounded-2xl border border-border bg-white/95 px-4 text-right text-base shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground" htmlFor="teacher-availability">{tr.availability}</label>
        <Controller
          name="availability"
          control={control}
          render={({ field }) => (
            <Select
              id="teacher-availability"
              value={field.value ?? ""}
              onChange={field.onChange}
              onBlur={field.onBlur}
              options={avail.map((o) => ({ value: o, label: o }))}
              placeholder={lang === "ar" ? "اختر موعد البدء" : "Choose start time"}
            />
          )}
        />
      </div>
    </div>
  );
}
