import { NextResponse } from "next/server";
import { getPublicJob } from "@/features/jobs/server/jobs.queries";

type Params = Promise<{ id: string }>;

export async function GET(_req: Request, { params }: { params: Params }) {
  const { id } = await params;
  const job = await getPublicJob(id);
  if (!job) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(job);
}
