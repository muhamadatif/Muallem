import { z } from "zod";
import { SUBJECT_KEYS } from "@/lib/subjects";
import { REQUEST_STAGE_KEYS } from "@/lib/stages";

export const schoolStep1Schema = z.object({
  applicantType: z.string().min(1, "required"),
  schoolName: z.string().min(1, "required"),
  schoolType: z.string().min(1, "required"),
  city: z.string().min(1, "required"),
  district: z.string().min(1, "required"),
  contactPerson: z.string().optional(),
  phone: z.string().trim().transform((v) => v.replace(/\s+/g, "").replace(/^0020/, "+20")).pipe(z.string().regex(/^(01[0125]\d{8}|\+?201[0125]\d{8})$/, "invalid")),
  email: z.string().optional(),
});

export const schoolStep2Schema = z.object({
  subject: z.array(z.enum(SUBJECT_KEYS)).min(1, "required"),
  subjectOther: z.string().optional(),
  educationStage: z.array(z.enum(REQUEST_STAGE_KEYS)).min(1, "required"),
  location: z.string().min(1, "required"),
  description: z.string().optional(),
  requirements: z.string().optional(),
  workingHours: z.string().optional(),
  startDate: z.string().optional(),
});

export const schoolStep3Schema = z.object({
  salaryMin: z.string().optional(),
  salaryMax: z.string().optional(),
  requirements: z.string().optional(),
  notes: z.string().optional(),
});

export const schoolSchema = schoolStep1Schema
  .merge(schoolStep2Schema)
  .merge(schoolStep3Schema)
  .superRefine((value, ctx) => {
    if (value.subject.includes("other") && !value.subjectOther?.trim()) {
      ctx.addIssue({ code: "custom", message: "required", path: ["subjectOther"], input: value.subjectOther });
    }
  });

export type SchoolFormValues = z.infer<typeof schoolStep1Schema> &
  z.infer<typeof schoolStep2Schema> &
  z.infer<typeof schoolStep3Schema>;

export const SCHOOL_STEP_KEYS = [
  ["applicantType", "schoolName", "schoolType", "city", "district"] as (keyof SchoolFormValues)[],
  ["subject", "subjectOther", "educationStage", "location", "description", "requirements", "workingHours", "startDate"] as (keyof SchoolFormValues)[],
  ["salaryMin", "salaryMax", "requirements", "notes"] as (keyof SchoolFormValues)[],
] as const;
