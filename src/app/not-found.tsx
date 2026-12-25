import Link from "next/link";
import { SITE_NAME_AR } from "@/lib/site";

export const metadata = {
  title: `صفحة غير موجودة | ${SITE_NAME_AR}`,
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center gap-6 px-4 py-16 text-center">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1 className="text-2xl font-bold text-foreground">الصفحة اللي بحثت عنها غير موجودة</h1>
      <p className="max-w-md text-muted-foreground">
        ربما تم تغيير الرابط أو حذف الصفحة. يمكنك العودة إلى الصفحة الرئيسية أو تصفّح الوظائف المفتوحة.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-full bg-primary-dark px-6 text-sm font-semibold text-white transition hover:bg-foreground"
        >
          الصفحة الرئيسية
        </Link>
        <Link
          href="/jobs"
          className="inline-flex min-h-11 items-center rounded-full border border-primary px-6 text-sm font-semibold text-primary transition hover:bg-primary/5"
        >
          تصفّح الوظائف المفتوحة
        </Link>
      </div>
    </main>
  );
}
