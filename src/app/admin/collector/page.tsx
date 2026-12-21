export const dynamic = "force-dynamic";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, isAdminToken } from "@/lib/admin-auth";
import AdminLogin from "@/components/AdminLogin";
import AdminCollector from "@/components/AdminCollector";

export default async function CollectorPage() {
  const c = await cookies();
  if (!isAdminToken(c.get(ADMIN_COOKIE)?.value)) return <AdminLogin />;
  return <AdminCollector />;
}

