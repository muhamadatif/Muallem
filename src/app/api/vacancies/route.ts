import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { encodeSubjects } from "@/lib/subjects";
import { encodeStages } from "@/lib/stages";
import { parseBody, statusPatchSchema, vacancySubmitSchema } from "@/lib/validation";

export async function GET(req: Request) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;
  const jobs = await prisma.vacancy.findMany({ include: { school: true }, orderBy: { createdAt: "desc" } });
  return NextResponse.json(jobs);
}

export async function POST(req: Request) {
  const { data: b, response } = await parseBody(req, vacancySubmitSchema);
  if (response) return response;
  let school = await prisma.school.findFirst({ where: { phone: b.phone } });
  if (!school) {
    school = await prisma.school.create({
      data: {
        name: b.schoolName,
        type: b.schoolType || "Private School",
        applicantType: b.applicantType || "institution",
        city: b.city,
        district: b.district || null,
        contactPerson: b.contactPerson || null,
        phone: b.phone,
        email: b.email || null,
        verified: false,
      },
    });
  }
  const vacancy = await prisma.vacancy.create({
    data: {
      schoolId: school.id,
      subject: encodeSubjects(b.subject, b.subject.includes("other") ? b.subjectOther : null),
      level: b.level || null,
      educationStage: encodeStages(b.educationStage),
      location: b.location,
      description: b.description || null,
      requirements: b.requirements || null,
      workingHours: b.workingHours || null,
      startDate: b.startDate ? new Date(b.startDate) : null,
      salaryMin: b.salaryMin ? parseInt(String(b.salaryMin)) : null,
      salaryMax: b.salaryMax ? parseInt(String(b.salaryMax)) : null,
      status: "Open",
    },
  });
  return NextResponse.json(vacancy);
}

export async function PATCH(req: Request) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;
  const { data: b, response } = await parseBody(req, statusPatchSchema);
  if (response) return response;
  const vacancy = await prisma.vacancy.update({ where: { id: b.id }, data: { status: b.status } });
  return NextResponse.json(vacancy);
}
