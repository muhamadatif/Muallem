import type { Bilingual } from "../server/jobs.queries";
import { decodeSubjects, formatSubjects, resolveSubjectKey, subjectLabel, subjectTokenLabel } from "@/lib/subjects";

type Lang = "ar" | "en";

export const pick = (value: Bilingual, lang: Lang) => (lang === "ar" ? value.ar : value.en);

export const salaryText = (min: number | null, max: number | null, lang: Lang, detailed = false) => {
  if (min === null && max === null) {
    if (lang !== "ar") return "Negotiable";
    return detailed ? "قابل للتفاوض، يُحدَّد بعد المقابلة" : "الراتب قابل للتفاوض";
  }
  const locale = lang === "ar" ? "ar-EG" : "en-US";
  const unit = lang === "ar" ? "جنيه" : "EGP";
  const fmt = (n: number) => n.toLocaleString(locale, { numberingSystem: "latn" });
  if (min !== null && max !== null) return `${fmt(min)} – ${fmt(max)} ${unit}`;
  return `${fmt((min ?? max) as number)} ${unit}`;
};

export const postedText = (iso: string, lang: Lang) =>
  new Date(iso).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { day: "numeric", month: "long", year: "numeric", numberingSystem: "latn" });

/** Latin numerals across both Arabic and English public pages. */
export const formatNumber = (n: number) => n.toLocaleString("en-US");

const JOB_COUNT_ADJECTIVES = {
  open: { singular: "مفتوحة", dual: "مفتوحتان" },
  available: { singular: "متاحة", dual: "متاحتان" },
};

/** Correct Arabic count phrase for jobs: 4 وظائف مفتوحة, 11 وظيفة مفتوحة, 2 وظيفتان مفتوحتان. */
export const arabicJobCount = (count: number, kind: keyof typeof JOB_COUNT_ADJECTIVES) => {
  const adjective = JOB_COUNT_ADJECTIVES[kind];
  const digits = formatNumber(count);
  const lastTwo = count % 100;
  if (count === 0) return `لا وظائف ${adjective.singular}`;
  if (count === 1) return `وظيفة ${adjective.singular} واحدة`;
  if (count === 2) return `وظيفتان ${adjective.dual}`;
  if (count < 100 && lastTwo >= 3 && lastTwo <= 10) return `${digits} وظائف ${adjective.singular}`;
  return `${digits} وظيفة ${adjective.singular}`;
};

const LEVEL_LABELS_AR: Record<string, string> = {
  "Secondary": "ثانوي",
  "Preparatory / secondary": "إعدادي / ثانوي",
  "Whole school": "جميع المراحل",
  "Not stated": "غير محدد",
  "Primary": "ابتدائي",
  "Primary (grades 4-6)": "ابتدائي (صفوف 4-6)",
  "Primary (key stage 1)": "ابتدائي (المرحلة 1)",
  "Primary (PYP)": "ابتدائي (PYP)",
  "KG / EYFS": "حضانة / EYFS",
  "Primary / preparatory": "ابتدائي / إعدادي",
  "Secondary (MYP)": "ثانوي (MYP)",
  "Secondary (MYP/DP)": "ثانوي (MYP/DP)",
  "Primary (MYP)": "ابتدائي (MYP)",
  "Primary (upper primary)": "ابتدائي (المرحلة العليا)",
};

const STAGE_SYNONYMS: Record<string, string> = {
  "جميع المراحل": "all",
  "كل المراحل": "all",
  "all stages": "all",
  "المرحلة غير محددة": "unspecified",
  "غير محدد": "unspecified",
  "not specified": "unspecified",
  "حضانة": "nursery",
  "kg": "nursery",
  "eyfs": "nursery",
  "kg / eyfs": "nursery",
  "حضانة / eyfs": "nursery",
  "ابتدائي": "primary",
  "primary": "primary",
  "إعدادي": "prep",
  "preparatory": "prep",
  "prep": "prep",
  "ثانوي": "secondary",
  "secondary": "secondary",
};

export const sameStage = (levelText: string, stageText: string): boolean => {
  const normalizeToken = (value: string) => {
    const cleaned = value.replace(/\([^)]*\)/g, "").trim().toLowerCase();
    return STAGE_SYNONYMS[cleaned] ?? cleaned.replace(/[^\p{L}\p{N}]+/gu, "");
  };
  const toSet = (value: string) =>
    new Set(value.split(/[\/,،]/).map(normalizeToken).filter(Boolean));
  const a = toSet(levelText);
  const b = toSet(stageText);
  if (a.size === 0 || b.size === 0) return false;
  const [small, large] = a.size <= b.size ? [a, b] : [b, a];
  return [...small].every((token) => large.has(token));
};

export const levelLabel = (level: string | null, lang: Lang): string | null => {
  if (!level) return null;
  const trimmed = level.trim();
  if (lang !== "ar") return trimmed;
  return LEVEL_LABELS_AR[trimmed] ?? null;
};

const ROLE_NOUNS: Record<string, string> = {
  arabic: "لغة عربية",
  english: "لغة إنجليزية",
  french: "لغة فرنسية",
  german: "لغة ألمانية",
  spanish: "لغة إسبانية",
  italian: "لغة إيطالية",
  russian: "لغة روسية",
  chinese: "لغة صينية",
  japanese: "لغة يابانية",
  turkish: "لغة تركية",
  "arabic-non-native": "العربية لغير الناطقين",
  quran: "القرآن والتجويد",
  math: "رياضيات",
  physics: "فيزياء",
  chemistry: "كيمياء",
  biology: "أحياء",
  science: "علوم",
  astronomy: "فلك",
  geology: "جيولوجيا",
  "environmental-science": "علوم بيئية",
  history: "تاريخ",
  geography: "جغرافيا",
  civics: "تربية مدنية",
  philosophy: "فلسفة",
  psychology: "علم نفس",
  sociology: "علم اجتماع",
  economics: "اقتصاد",
  "political-science": "علوم سياسية",
  "islamic-studies": "تربية إسلامية",
  "christian-studies": "تربية مسيحية",
  ethics: "أخلاقيات",
  "computer-science": "حاسوب",
  "data-science": "علم بيانات",
  ai: "ذكاء اصطناعي",
  robotics: "روبوتات",
  electronics: "إلكترونيات",
  engineering: "هندسة",
  art: "فن",
  music: "تربية موسيقية",
  drama: "مسرح",
  pe: "تربية بدنية",
  swimming: "سباحة",
  "home-economics": "اقتصاد منزلي",
  "early-childhood": "حضانة",
  "primary-literacy": "قراءة وكتابة",
  handwriting: "خط",
  "special-education": "تربية خاصة",
  "gifted-education": "رعاية موهوبين",
  "study-skills": "مهارات دراسية",
  "exam-prep": "تحضير امتحانات",
  "international-curriculum": "مناهج دولية",
  sat: "SAT",
  "ielts-toefl": "IELTS/TOEFL",
  "classroom-teacher": "فصل",
  multimedia: "وسائط متعددة",
  "design-manufacturing": "تصميم وتصنيع",
  "business-studies": "إدارة أعمال",
  other: "أخرى",
};

const ROLE_WORDS = new Set(["مدرس", "مدرّس", "معلم", "teacher"]);

export const jobSubjectTitle = (raw: string | null | undefined, lang: Lang) => {
  const keys = decodeSubjects(raw);
  if (lang !== "ar") return formatSubjects(raw, "en") || "Teacher";
  if (keys.length === 0) return "مدرّس";
  const nouns = keys.map((key) => {
    const canonical = resolveSubjectKey(key);
    if (canonical) return ROLE_NOUNS[canonical] ?? subjectLabel(canonical, "ar");
    return subjectTokenLabel(key, "ar");
  });
  const filtered = nouns.map((n) => n.trim()).filter((n) => n && !ROLE_WORDS.has(n));
  if (filtered.length === 0) return "مدرّس";
  return `مدرّس ${filtered.join(" و ")}`;
};

/** Full heading phrase shared by job page, job card, browser title and og:title. */
export const jobHeading = (raw: string | null | undefined, lang: Lang) => {
  const subject = jobSubjectTitle(raw, lang);
  if (lang !== "ar") return subject === "Teacher" ? "Teacher needed" : `Teacher needed: ${subject}`;
  return `مطلوب ${subject}`;
};

/** Just the subject noun(s) without the role word, for composing titles with stage/area. */
export const jobSubjectNoun = (raw: string | null | undefined, lang: Lang) => {
  const title = jobSubjectTitle(raw, lang);
  if (lang !== "ar") return title;
  return title.replace(/^مدرّس\s*/, "").trim();
};
