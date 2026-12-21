import { cookies } from "next/headers";
import { ADMIN_COOKIE, isAdminToken } from "@/lib/admin-auth";
import AdminLogin from "@/components/AdminLogin";
import AdminVacancies from "@/components/AdminVacancies";

export default async function VacanciesPage() {
  const c = await cookies();
  if (!isAdminToken(c.get(ADMIN_COOKIE)?.value)) return <AdminLogin />;
  return <AdminVacancies />;
}
