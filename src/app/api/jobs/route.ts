import { NextResponse } from "next/server";
import { listAllPublicJobs } from "@/features/jobs/server/jobs.queries";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const governorate = url.searchParams.get("governorate") ?? undefined;
  const city = url.searchParams.get("city") ?? undefined;
  const jobs = await listAllPublicJobs({ governorate, district: city || undefined });
  return NextResponse.json(jobs);
}