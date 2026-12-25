import type { Metadata } from "next";
import NeedTeacherSection from "@/features/landing/components/sections/NeedTeacherSection";

const TITLE = "اطلب مدرّسًا لمدرستك أو كليّتك أو حضانتك | مُعلِّم";
const DESCRIPTION = "أرسل احتياجك من المواد والمراحل ونرشّح لك مدرّسين مؤهّلين في محافظتك، مع ضمان استبدال لمدة شهر. التسجيل مجاني للمؤسسات.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/schools", languages: { ar: "/schools", en: "/schools?lang=en" } },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/schools", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.jpg"] },
};

export default function SchoolsPage() {
  return <NeedTeacherSection />;
}
