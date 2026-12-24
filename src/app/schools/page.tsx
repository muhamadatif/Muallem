import type { Metadata } from "next";
import NeedTeacherSection from "@/features/landing/components/sections/NeedTeacherSection";

const TITLE = "سجّل مؤسستك وابدأ تدوّر على مدرس | مُعلِّم";
const DESCRIPTION = "سجّل مدرستك أو كليتك أو حضانتك وحدّد المواد والمراحل اللي محتاجها. مُعلِّم بيرشّحلك مدرسين مناسبين في محافظتك.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/schools" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/schools", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.jpg"] },
};

export default function SchoolsPage() {
  return <NeedTeacherSection />;
}
