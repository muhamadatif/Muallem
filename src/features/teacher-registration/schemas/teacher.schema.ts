import { z } from "zod";
import { SUBJECT_KEYS } from "@/lib/subjects";

export const teacherStep1Schema = z.object({
  fullName: z.string().min(1, "required"),
  phone: z.string().trim().transform((v) => v.replace(/\s+/g, "").replace(/^0020/, "+20")).pipe(z.string().regex(/^(01[0125]\d{8}|\+?201[0125]\d{8})$/, "invalid")),
  email: z.string().optional(),
});

export const teacherStep2Schema = z.object({
  subjects: z.array(z.enum(SUBJECT_KEYS)).min(1, "required"),
  educationStage: z.string().min(1, "required"),
});

export const teacherStep3Schema = z.object({
  city: z.string().min(1, "required"),
  district: z.string().min(1, "required"),
  yearsExperience: z.string().optional(),
  availability: z.string().optional(),
});

export const teacherStep4Schema = z.object({
  salaryMin: z.string().optional(),
  salaryMax: z.string().optional(),
  notes: z.string().optional(),
  cvUrl: z.string().optional(),
  vacancyId: z.string().optional(),
});

export const teacherSchema = teacherStep1Schema
  .merge(teacherStep2Schema)
  .merge(teacherStep3Schema)
  .merge(teacherStep4Schema);

export type TeacherFormValues = z.infer<typeof teacherSchema>;

export const TEACHER_STEP_KEYS = [
  Object.keys(teacherStep1Schema.shape) as (keyof TeacherFormValues)[],
  Object.keys(teacherStep2Schema.shape) as (keyof TeacherFormValues)[],
  Object.keys(teacherStep3Schema.shape) as (keyof TeacherFormValues)[],
  Object.keys(teacherStep4Schema.shape) as (keyof TeacherFormValues)[],
] as const;
