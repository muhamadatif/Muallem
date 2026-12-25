import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const schema = z.object({
  token: z.string().min(1),
  rating: z.number().int().min(1).max(5),
  body: z.string().trim().min(1).max(2000),
  displayName: z.string().trim().max(120).optional().nullable(),
  consentToPublish: z.boolean(),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ message: "Invalid payload" }, { status: 400 });

  const match = await prisma.match.findUnique({ where: { reviewToken: parsed.data.token } });
  if (!match) return NextResponse.json({ message: "Invalid token" }, { status: 404 });

  const existing = await prisma.testimonial.findUnique({ where: { token: parsed.data.token } });
  if (existing) return NextResponse.json({ message: "Token already used" }, { status: 409 });

  const vacancy = await prisma.vacancy.findUnique({ where: { id: match.vacancyId }, include: { school: true } });
  if (!vacancy) return NextResponse.json({ message: "Not found" }, { status: 404 });

  await prisma.testimonial.create({
    data: {
      matchId: match.id,
      requestId: match.vacancyId,
      institutionId: vacancy.schoolId,
      rating: parsed.data.rating,
      body: parsed.data.body,
      displayName: parsed.data.displayName || null,
      consentToPublish: parsed.data.consentToPublish,
      status: "pending",
      token: parsed.data.token,
    },
  });

  return NextResponse.json({ ok: true });
}
