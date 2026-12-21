import { z } from "zod";
import { NextResponse } from "next/server";

const text = (max: number) => z.string().trim().max(max);
const required = (max: number) => z.string().trim().min(1).max(max);
const optional = (max: number) => z.union([text(max), z.literal("")]).optional().nullable();
const money = z.union([z.string().regex(/^\d{0,9}$/), z.number().int().nonnegative()]).optional().nullable();
const phone = z.string().trim().min(7).max(20).regex(/^[+\d\s()-]+$/);
const email = z.union([z.string().trim().email().max(120), z.literal("")]).optional().nullable();

export const teacherSubmitSchema = z.object({
  fullName: required(120),
  phone,
  email,
  subjects: required(300),
  educationStage: required(50),
  city: required(100),
  district: optional(100),
  yearsExperience: z.union([z.string(), z.number()]).optional().nullable(),
  salaryMin: money,
  salaryMax: money,
  availability: optional(50),
});

export const vacancySubmitSchema = z.object({
  applicantType: z.enum(["institution", "individual"]).optional().nullable(),
  schoolName: required(150),
  schoolType: optional(60),
  city: required(100),
  district: required(100),
  contactPerson: optional(120),
  phone,
  email,
  subject: required(100),
  level: optional(50),
  educationStage: required(50),
  location: required(200),
  salaryMin: money,
  salaryMax: money,
  requirements: optional(1000),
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
