import { cookies } from "next/headers";
import { ADMIN_COOKIE, isAdminToken } from "@/lib/admin-auth";
import AdminLogin from "@/components/AdminLogin";
import AdminTeachers from "@/components/AdminTeachers";

export default async function TeachersPage() {
  const c = await cookies();
  if (!isAdminToken(c.get(ADMIN_COOKIE)?.value)) return <AdminLogin />;
  return <AdminTeachers />;
}
