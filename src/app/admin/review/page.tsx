export const dynamic = "force-dynamic";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, isAdminToken } from "@/lib/admin-auth";
import AdminLogin from "@/components/AdminLogin";
import AdminReview from "@/components/AdminReview";

export default async function ReviewPage() {
  const c = await cookies();
  if (!isAdminToken(c.get(ADMIN_COOKIE)?.value)) return <AdminLogin />;
  return <AdminReview />;
}

