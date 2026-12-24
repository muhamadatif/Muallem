import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { encodeSubjects } from "@/lib/subjects";
import { parseBody, teacherSubmitSchema, verifyPatchSchema } from "@/lib/validation";

export async function GET(req: Request) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;
  const teachers = await prisma.teacher.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(teachers);
}

export async function POST(req: Request) {
  const { data: b, response } = await parseBody(req, teacherSubmitSchema);
  if (response) return response;
  const teacher = await prisma.teacher.create({
    data: {
      fullName: b.fullName,
      phone: b.phone,
      email: b.email || null,
      subjects: encodeSubjects(b.subjects),
      educationStage: b.educationStage,
      city: b.city,
      district: b.district || null,
      yearsExperience: parseInt(String(b.yearsExperience ?? "0")) || 0,
      salaryMin: b.salaryMin ? parseInt(String(b.salaryMin)) : null,
      salaryMax: b.salaryMax ? parseInt(String(b.salaryMax)) : null,
      availability: b.availability || "Immediate",
      verified: false,
    },
  });
  return NextResponse.json(teacher);
}

export async function PATCH(req: Request) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;
  const { data: b, response } = await parseBody(req, verifyPatchSchema);
  if (response) return response;
  const teacher = await prisma.teacher.update({ where: { id: b.id }, data: { verified: b.verified } });
  return NextResponse.json(teacher);
}
