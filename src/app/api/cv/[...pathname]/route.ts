import { NextResponse } from "next/server";
import { get } from "@vercel/blob";
import { requireAdminApi } from "@/lib/admin-auth";

type Params = Promise<{ pathname: string[] }>;

export async function GET(_req: Request, { params }: { params: Params }) {
  const unauthorized = requireAdminApi(_req);
  if (unauthorized) return unauthorized;

  const { pathname } = await params;
  const key = pathname.join("/");

  const result = await get(key, { access: "private" });
  if (!result || result.statusCode !== 200 || !result.stream) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  const filename = key.split("/").pop() || "cv";
  return new NextResponse(result.stream, {
    status: 200,
    headers: {
      "Content-Type": result.blob.contentType || "application/octet-stream",
      "Content-Disposition": `inline; filename="${filename}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
