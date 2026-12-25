import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Providers } from "@/components/providers";
import { SITE_EMAIL, SITE_NAME, SITE_NAME_AR, SITE_PHONE, SITE_URL } from "@/lib/site";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap", weight: ["300", "400", "500", "600", "700"] });

const TITLE = `وظائف تدريس ومدرّسون للمدارس الخاصة والحضانات في مصر | ${SITE_NAME_AR}`;
const DESCRIPTION =
  "منصّة تربط المدارس الخاصة والكليّات والحضانات بمدرّسين مؤهّلين في جميع محافظات مصر. التسجيل مجاني للمدرّسين، وضمان استبدال لمدة شهر للمؤسسات.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["مدرس خصوصي", "مدرسين للمدارس", "مدرس حضانة", "مدرس ابتدائي", "مدرس ثانوي", "مدرس كلية", "Muallem", "مُعلِّم"],
  alternates: { canonical: "/", languages: { ar: "/", en: "/?lang=en" } },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Muallem — Teachers for schools in Egypt" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.jpg"] },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  alternateName: SITE_NAME_AR,
  url: SITE_URL,
  email: SITE_EMAIL,
  telephone: SITE_PHONE,
  areaServed: { "@type": "Country", name: "Egypt" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" data-scroll-behavior="smooth" className={cairo.variable}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
