import { z } from "zod";
import { NextResponse } from "next/server";
import { normalizeSubjectText, SUBJECT_KEYS } from "@/lib/subjects";
import { REQUEST_STAGE_KEYS } from "@/lib/stages";

const text = (max: number) => z.string().trim().max(max);
const required = (max: number) => z.string().trim().min(1).max(max);
const optional = (max: number) => z.union([text(max), z.literal("")]).optional().nullable();
const money = z.union([z.string().regex(/^\d{0,9}$/), z.number().int().nonnegative()]).optional().nullable();
const phone = z.string().trim().min(7).max(20).regex(/^[+\d\s()-]+$/);
const email = z.union([z.string().trim().email().max(120), z.literal("")]).optional().nullable();

const subjectKey = z.enum(SUBJECT_KEYS);
const subjectsList = z.preprocess(
  (value) => (typeof value === "string" ? normalizeSubjectText(value) : value),
  z.array(subjectKey).min(1).max(SUBJECT_KEYS.length),
);

export const teacherSubmitSchema = z.object({
  fullName: required(120),
  phone,
  email,
  subjects: subjectsList,
  educationStage: required(50),
  city: required(100),
  district: optional(100),
  yearsExperience: z.union([z.string(), z.number()]).optional().nullable(),
  salaryMin: money,
  salaryMax: money,
  availability: optional(50),
  cvUrl: optional(500),
  vacancyId: optional(64).nullable(),
});

export const vacancySubmitSchema = z
  .object({
    applicantType: z.enum(["institution", "individual"]).optional().nullable(),
    schoolName: required(150),
    schoolType: optional(60),
    city: required(100),
    district: required(100),
    contactPerson: optional(120),
    phone,
    email,
    subject: subjectsList,
    subjectOther: text(60).optional().nullable(),
    level: optional(50),
    educationStage: z.array(z.enum(REQUEST_STAGE_KEYS)).min(1).max(REQUEST_STAGE_KEYS.length),
    location: required(200),
    salaryMin: money,
    salaryMax: money,
    requirements: optional(1000),
  })
  .superRefine((value, ctx) => {
    if (value.subject.includes("other") && !value.subjectOther) {
      ctx.addIssue({ code: "custom", message: "required", path: ["subjectOther"], input: value.subjectOther });
    }
  });

export const statusPatchSchema = z.object({
  id: required(64),
  status: z.string().trim().min(1).max(20),
});

export const verifyPatchSchema = z.object({
  id: required(64),
  verified: z.boolean(),
});

export const badRequest = (issues: unknown) =>
  NextResponse.json({ error: "Invalid input", issues }, { status: 400 });

export const parseBody = async <T extends z.ZodTypeAny>(req: Request, schema: T) => {
  const json = await req.json().catch(() => null);
  const result = schema.safeParse(json);
  if (!result.success) return { data: null, response: badRequest(result.error.issues) };
  return { data: result.data as z.infer<T>, response: null };
};
