import { SITE_NAME_AR } from "@/lib/site";
import NotFoundContent from "@/components/NotFoundContent";

export const metadata = {
  title: `صفحة غير موجودة | ${SITE_NAME_AR}`,
  robots: { index: false },
};

export default function NotFound() {
  return <NotFoundContent />;
}
