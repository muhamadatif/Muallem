import type { Metadata } from "next";
import ReviewForm from "@/features/reviews/ReviewForm";

export const metadata: Metadata = {
  title: "أرسل رأيك | مُعلِّم",
  description: "شارك تجربتك مع مُعلِّم.",
  robots: { index: false },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function NewReviewPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const raw = Array.isArray(sp.t) ? sp.t[0] : sp.t;
  const token = raw && /^[a-zA-Z0-9-]{16,80}$/.test(raw) ? raw : null;

  let valid = false;
  if (token) {
    const match = await (await import("@/lib/prisma")).prisma.match.findUnique({ where: { reviewToken: token } });
    const existing = match ? await (await import("@/lib/prisma")).prisma.testimonial.findUnique({ where: { token } }) : null;
    valid = !!match && !existing;
  }

  return <ReviewForm token={token} valid={valid} />;
}
