import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { parseBody, statusPatchSchema } from "@/lib/validation";

export async function GET(req: Request) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;
  const records = await prisma.collectedRecord.findMany({ orderBy: { scrapedAt: "desc" } });
  return NextResponse.json(records);
}

export async function PATCH(req: Request) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;
  const { data: b, response } = await parseBody(req, statusPatchSchema);
  if (response) return response;
  const record = await prisma.collectedRecord.update({ where: { id: b.id }, data: { status: b.status } });
  return NextResponse.json(record);
}
