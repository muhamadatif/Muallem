import { z } from "zod";
import { SUBJECT_KEYS } from "@/lib/subjects";

export const schoolStep1Schema = z.object({
  applicantType: z.string().min(1, "required"),
  schoolName: z.string().min(1, "required"),
  schoolType: z.string().optional(),
  city: z.string().min(1, "required"),
  district: z.string().min(1, "required"),
  contactPerson: z.string().optional(),
  phone: z.string().min(1, "required"),
  email: z.string().optional(),
});

export const schoolStep2Schema = z.object({
  subject: z.array(z.enum(SUBJECT_KEYS)).min(1, "required"),
  educationStage: z.string().min(1, "required"),
  location: z.string().min(1, "required"),
});

export const schoolStep3Schema = z.object({
  salaryMin: z.string().optional(),
  salaryMax: z.string().optional(),
  requirements: z.string().optional(),
  notes: z.string().optional(),
});

export const schoolSchema = schoolStep1Schema
  .merge(schoolStep2Schema)
  .merge(schoolStep3Schema);

export type SchoolFormValues = z.infer<typeof schoolSchema>;

export const SCHOOL_STEP_KEYS = [
  ["applicantType", "schoolName", "schoolType", "city", "district"] as (keyof SchoolFormValues)[],
  ["subject", "educationStage", "location"] as (keyof SchoolFormValues)[],
  ["salaryMin", "salaryMax", "requirements", "notes"] as (keyof SchoolFormValues)[],
] as const;
