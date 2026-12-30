import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { encodeSubjects, formatSubjects } from "@/lib/subjects";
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

  // A teacher who registered first and applies later submits the same phone again.
  // Reuse their existing profile instead of creating a duplicate teacher row.
  const altPhone = b.phone.startsWith("+20") ? `0${b.phone.slice(3)}` : `+20${b.phone.slice(1)}`;
  const existing = await prisma.teacher.findFirst({
    where: { OR: [{ phone: b.phone }, { phone: altPhone }] },
    orderBy: { createdAt: "asc" },
  });

  const teacher = existing ?? await prisma.teacher.create({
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
      cvUrl: b.cvUrl || null,
      verified: false,
    },
  });

  // Record the application both for full wizard signups and for later apply-only submissions.
  let appliedVacancyId: string | null = null;
  if (b.vacancyId) {
    const vacancy = await prisma.vacancy.findUnique({ where: { id: b.vacancyId } });
    if (vacancy) {
      appliedVacancyId = b.vacancyId;
      await prisma.match.upsert({
        where: { teacherId_vacancyId: { teacherId: teacher.id, vacancyId: b.vacancyId } },
        create: { teacherId: teacher.id, vacancyId: b.vacancyId, status: "Applied", score: 0 },
        update: { status: "Applied" },
      }).catch((err) => console.error("match create failed", err));
    }
  }

  // Email notification (fail silently). One email per event.
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://getmuallem.com";
  if (appliedVacancyId) {
    await sendTeacherApplicationEmail(teacher, siteUrl, appliedVacancyId).catch((err) => {
      console.error("teacher application email failed", err);
    });
  } else if (!existing) {
    await sendTeacherSignupEmail(teacher, b.city).catch((err) => {
      console.error("teacher signup email failed", err);
    });
  }

  return NextResponse.json(teacher);
}

async function sendTeacherSignupEmail(
  teacher: { fullName: string; phone: string; subjects: string; educationStage: string },
  governorate: string,
) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;
  const from = process.env.RESEND_FROM || "Muallem <onboarding@resend.dev>";
  const to = process.env.NOTIFY_EMAIL || "muallem.co@gmail.com";
  const subjectList = formatSubjects(teacher.subjects, "ar");
  const lines = [
    `اسم المدرس: ${teacher.fullName}`,
    `رقم التليفون: ${teacher.phone}`,
    `المادة: ${subjectList}`,
    `المرحلة: ${teacher.educationStage}`,
    `المحافظة: ${governorate}`,
  ];
  const text = lines.join("\\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `تسجيل مدرس جديد: ${teacher.fullName}`,
      text,
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Resend ${res.status}: ${body}`);
  }
}

async function sendTeacherApplicationEmail(
  teacher: { fullName: string; phone: string; subjects: string; educationStage: string },
  siteUrl: string,
  vacancyId: string,
) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;
  const from = process.env.RESEND_FROM || "Muallem <onboarding@resend.dev>";
  const to = process.env.NOTIFY_EMAIL || "muallem.co@gmail.com";
  const subjectList = formatSubjects(teacher.subjects, "ar");
  const lines = [
    `اسم المدرس: ${teacher.fullName}`,
    `رقم التليفون: ${teacher.phone}`,
    `المادة: ${subjectList}`,
    `المرحلة: ${teacher.educationStage}`,
    `رابط الوظيفة: ${siteUrl}/jobs/${vacancyId}`,
  ];
  const text = lines.join("\\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `تقديم مدرس على وظيفة: ${teacher.fullName}`,
      text,
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Resend ${res.status}: ${body}`);
  }
}

export async function PATCH(req: Request) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;
  const { data: b, response } = await parseBody(req, verifyPatchSchema);
  if (response) return response;
  const teacher = await prisma.teacher.update({ where: { id: b.id }, data: { verified: b.verified } });
  return NextResponse.json(teacher);
}
