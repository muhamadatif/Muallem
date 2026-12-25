"use client";

import { useState } from "react";
import { UseFormReturn } from "react-hook-form";
import { useLang } from "@/lib/i18n";
import { TeacherFormValues } from "../../schemas/teacher.schema";

type Props = {
  form: UseFormReturn<TeacherFormValues>;
};

export default function StepPersonal({ form }: Props) {
  const { t, lang } = useLang();
  const tr = t.teacher;
  const { register, setValue, watch, formState: { errors } } = form;
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const cvUrl = watch("cvUrl");

  const onFileChange = async (file: File | null) => {
    setUploadError("");
    if (!file) {
      setValue("cvUrl", "", { shouldDirty: true });
      return;
    }
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/cv", { method: "POST", body: fd });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.message || "Upload failed");
      }
      const data = await res.json();
      setValue("cvUrl", data.pathname, { shouldDirty: true });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload failed");
      setValue("cvUrl", "", { shouldDirty: true });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="teacher-fullName">{tr.fullName} *</label>
        <input
          id="teacher-fullName" {...register("fullName")}
          placeholder={lang === "ar" ? "أحمد حسن" : "Ahmed Hassan"}
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {errors.fullName && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="teacher-phone">{tr.phone} *</label>
        <input
          id="teacher-phone" {...register("phone")}
          placeholder="+20 10X XXX XXXX"
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {errors.phone && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="teacher-cv">
          {lang === "ar" ? "السيرة الذاتية (PDF/DOC، اختياري)" : "CV (PDF/DOC, optional)"}
        </label>
        <input
          id="teacher-cv"
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {uploading && <p className="mt-1 text-xs text-muted-foreground">{lang === "ar" ? "جارٍ الرفع..." : "Uploading..."}</p>}
        {uploadError && <p className="mt-1 text-xs text-destructive">{uploadError}</p>}
        {cvUrl && !uploading && (
          <p className="mt-1 text-xs text-emerald-700">{lang === "ar" ? "تم رفع السيرة الذاتية." : "CV uploaded."}</p>
        )}
        <input type="hidden" {...register("cvUrl")} />
        <p className="mt-1 text-xs text-muted-foreground">
          {lang === "ar" ? "أو أرسلها على واتساب: +20 102 498 8972" : "Or send it on WhatsApp: +20 102 498 8972"}
        </p>
      </div>
    </div>
  );
}
