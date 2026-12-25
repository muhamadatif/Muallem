"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

export default function ReviewForm({ token, valid }: { token: string | null; valid: boolean }) {
  const { lang } = useLang();
  const ar = lang === "ar";
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [consent, setConsent] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!token || !valid) {
    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-foreground">
          {ar ? "الرابط غير صالح أو مستخدم" : "This link is invalid or already used"}
        </h1>
        <p className="mt-3 text-muted-foreground">
          {ar ? "إذا كنت تعتقد أن هذا خطأ، تواصل معنا على واتساب." : "If you think this is a mistake, contact us on WhatsApp."}
        </p>
        <Link href="/" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-primary-dark px-6 text-sm font-semibold text-white">
          {ar ? "الصفحة الرئيسية" : "Home"}
        </Link>
      </main>
    );
  }

  if (done) {
    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-foreground">{ar ? "شكرًا لرأيك!" : "Thank you for your review!"}</h1>
        <p className="mt-3 text-muted-foreground">
          {ar ? "سنراجعه وننشره بعد الموافقة." : "We'll review it and publish it after approval."}
        </p>
      </main>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const formEl = e.currentTarget as HTMLFormElement;
    const consentChecked = (formEl.querySelector('input[type="checkbox"]') as HTMLInputElement | null)?.checked ?? false;
    const bodyValue = (formEl.querySelector("textarea") as HTMLTextAreaElement | null)?.value ?? "";
    const displayNameValue = (formEl.querySelector('input[type="text"]') as HTMLInputElement | null)?.value ?? "";
    const ratingValue = Number(new FormData(formEl).get("rating") ?? rating);
    if (!consentChecked) {
      setError(ar ? "الموافقة على النشر مطلوبة." : "Consent to publish is required.");
      return;
    }
    if (!bodyValue.trim()) {
      setError(ar ? "النص مطلوب." : "Text is required.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, rating: ratingValue, body: bodyValue, displayName: displayNameValue, consentToPublish: consentChecked }),
      });
      if (!res.ok) throw new Error("failed");
      setDone(true);
    } catch {
      setError(ar ? "حدثت مشكلة. حاول مرة أخرى." : "Something went wrong. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-xl px-4 py-16">
      <h1 className="text-3xl font-bold">{ar ? "أرسل رأيك" : "Send your review"}</h1>
      <p className="mt-2 text-muted-foreground">{ar ? "شارك تجربتك مع مُعلِّم." : "Share your experience with Muallem."}</p>
      <form onSubmit={submit} className="mt-8 flex flex-col gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium">{ar ? "التقييم" : "Rating"}</label>
          <select
            name="rating"
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="h-11 w-full rounded-2xl border border-border bg-white px-4 text-sm"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">{ar ? "النص" : "Text"}</label>
          <textarea
            name="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm"
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">{ar ? "اسم المدرسة (اختياري)" : "School name (optional)"}</label>
          <input
            name="displayName"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="h-11 w-full rounded-2xl border border-border bg-white px-4 text-sm"
          />
        </div>
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1" />
          <span>{ar ? "أوافق على نشر رأيي" : "I consent to publishing my review"}</span>
        </label>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-primary-dark px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
        >
          {submitting ? (ar ? "جارٍ الإرسال..." : "Sending...") : (ar ? "إرسال" : "Submit")}
        </button>
      </form>
    </main>
  );
}
