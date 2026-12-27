import { NextResponse } from "next/server";
import { put } from "@vercel/blob";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const ar = form?.get("lang") === "ar";
  const file = form?.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ message: ar ? "لازم تختار ملف سيرة ذاتية" : "Please choose a CV file" }, { status: 400 });
  }
  const extOk = /\.(pdf|doc|docx)$/i.test(file.name);
  const mimeOk = ALLOWED.has(file.type) || (!file.type && extOk);
  if (file.size === 0 || file.size > MAX_BYTES) {
    return NextResponse.json(
      { message: ar ? "الملف كبير جداً؛ الحد الأقصى 5 ميجابايت" : "File is too large; maximum size is 5 MB" },
      { status: 400 },
    );
  }
  if (!extOk || !mimeOk) {
    return NextResponse.json(
      { message: ar ? "نوع الملف مش مدعوم؛ ارفع PDF أو DOC أو DOCX فقط" : "Only PDF, DOC and DOCX files are allowed" },
      { status: 400 },
    );
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const pathname = `cvs/${Date.now()}-${safeName}`;

  const blob = await put(pathname, file, {
    access: "private",
    addRandomSuffix: false,
  });

  return NextResponse.json({ pathname: blob.pathname });
}
