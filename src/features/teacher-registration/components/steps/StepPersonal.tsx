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
  const [fileName, setFileName] = useState("");
  const cvUrl = watch("cvUrl");

  const onFileChange = async (file: File | null) => {
    setUploadError("");
    if (!file) {
      setValue("cvUrl", "", { shouldDirty: true });
      setFileName("");
      return;
    }
    setFileName(file.name);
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
          autoComplete="name"
          placeholder={lang === "ar" ? "أحمد حسن" : "Ahmed Hassan"}
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {errors.fullName && <p className="mt-1 text-xs text-destructive">{t.wizard.required}</p>}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="teacher-phone">{tr.phone} *</label>
        <input
          id="teacher-phone" {...register("phone")}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+20 10X XXX XXXX"
          dir="ltr"
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-right text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {errors.phone && <p className="mt-1 text-xs text-destructive">{lang === "ar" ? "أدخل رقم هاتف صحيح، مثل 01012345678" : "Enter a valid phone number, e.g. 01012345678"}</p>}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="teacher-email">{lang === "ar" ? "البريد الإلكتروني (اختياري)" : "Email (optional)"}</label>
        <input
          id="teacher-email" {...register("email")}
          type="text"
          inputMode="email"
          autoComplete="email"
          dir="ltr"
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-right text-base outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        {errors.email && <p className="mt-1 text-xs text-destructive">{lang === "ar" ? "أدخل بريداً إلكترونياً صحيحاً" : "Enter a valid email address"}</p>}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-foreground" htmlFor="teacher-cv">
          {lang === "ar" ? "السيرة الذاتية (ملف PDF أو Word، اختياري)" : "CV (PDF or Word, optional)"}
        </label>
        <input
          id="teacher-cv"
          type="file"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
          className="sr-only"
        />
        <label
          htmlFor="teacher-cv"
          className="flex min-h-11 w-full cursor-pointer items-center justify-center rounded-2xl border border-border bg-white px-4 py-3 text-sm font-semibold text-primary transition hover:bg-muted"
        >
          {lang === "ar" ? "اختيار ملف" : "Choose file"}
        </label>
        {uploading && <p className="mt-1 text-xs text-muted-foreground">{lang === "ar" ? "جارٍ الرفع..." : "Uploading..."}</p>}
        {uploadError && <p className="mt-1 text-xs text-destructive">{uploadError}</p>}
        {cvUrl && !uploading && (
          <div className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/40 px-3 py-2 text-xs">
            <span className="min-w-0 truncate text-foreground">{fileName || (lang === "ar" ? "السيرة الذاتية" : "CV")}</span>
            <button
              type="button"
              onClick={() => {
                setValue("cvUrl", "", { shouldDirty: true });
                setFileName("");
                const input = document.getElementById("teacher-cv") as HTMLInputElement | null;
                if (input) input.value = "";
              }}
              className="shrink-0 font-semibold text-destructive hover:underline"
            >
              {lang === "ar" ? "إزالة" : "Remove"}
            </button>
          </div>
        )}
        <input type="hidden" {...register("cvUrl")} />
        <p className="mt-1 text-xs text-muted-foreground">
          {lang === "ar" ? "أو أرسلها على واتساب: " : "Or send it on WhatsApp: "}
          <span dir="ltr" className="inline-block">+20 102 498 8972</span>
        </p>
      </div>
    </div>
  );
}
