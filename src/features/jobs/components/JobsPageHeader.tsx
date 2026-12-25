"use client";

import { useLang } from "@/lib/i18n";

export default function JobsPageHeader() {
  const { lang } = useLang();
  const ar = lang === "ar";
  return (
    <header className="mb-10 max-w-2xl">
      <h1 className="text-3xl font-bold sm:text-4xl">{ar ? "الوظايف المفتوحة" : "Open jobs"}</h1>
      <p className="mt-3 text-muted-foreground">
        {ar
          ? "مدارس وكليات وحضانات بتدور على مدرسين دلوقتي. اختار المادة والمرحلة والمحافظة اللي تناسبك."
          : "Schools, colleges and nurseries hiring teachers right now. Filter by subject, stage and governorate."}
      </p>
      <p className="mt-2 text-xs text-muted-foreground">
        {ar ? "مش بنعرض أسماء المؤسسات في الإعلانات." : "We don't show institution names in job ads."}
      </p>
    </header>
  );
}
