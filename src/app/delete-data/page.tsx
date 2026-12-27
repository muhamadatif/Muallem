import type { Metadata } from "next";
import LegalDocument from "@/features/legal/LegalDocument";
import { SITE_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "طلب مسح البيانات | مُعلِّم",
  description: "كيف تطلب مسح بياناتك وسيرتك الذاتية من منصّة مُعلِّم.",
  alternates: { canonical: "/delete-data", languages: { ar: "/delete-data", en: "/delete-data?lang=en" } },
  openGraph: { url: "/delete-data", images: ["/og.jpg"] },
};

export default function DeleteDataPage() {
  return (
    <LegalDocument
      title={{ ar: "طلب مسح البيانات", en: "Request data deletion" }}
      updated={{ ar: "آخر تحديث: ديسمبر 2026", en: "Last updated: December 2026" }}
      sections={[
        {
          title: { ar: "إزاي تطلب المسح", en: "How to request deletion" },
          body: [
            {
              ar: `ابعت إيميل على ${SITE_EMAIL} واكتب فيه اسمك ورقم الهاتف اللي سجّلت بيه، واطلب مسح بياناتك وسيرتك الذاتية من مُعلِّم.`,
              en: `Email ${SITE_EMAIL} with your name and the phone number you registered with, and ask us to delete your data and CV from Muallem.`,
            },
          ],
        },
        {
          title: { ar: "إيه اللي بيتم مسحه", en: "What gets deleted" },
          body: [
            {
              ar: "بنمسح بيانات ملفك (الاسم، رقم الهاتف، البريد الإلكتروني، المحافظة والمنطقة، المواد والمراحل، سنوات الخبرة، والراتب المتوقّع) والسيرة الذاتية المرفوعة، وكمان التقديمات المرتبطة بملفك.",
              en: "We delete your profile details (name, phone, email, governorate and area, subjects and stages, years of experience, expected salary), your uploaded CV, and the applications linked to your profile.",
            },
          ],
        },
        {
          title: { ar: "الرد والتأكيد", en: "Response and confirmation" },
          body: [
            {
              ar: "بنرد على طلبك خلال 30 يومًا، وبنأكد لك لما المسح يتنفّذ. ولو عندك أي استفسار، تواصل معنا على نفس البريد.",
              en: "We will reply within 30 days and confirm once deletion is complete. If you have any questions, contact us at the same email address.",
            },
          ],
        },
      ]}
    />
  );
}
