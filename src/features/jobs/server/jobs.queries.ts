import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { citiesByGovernorate, governoratesAr, governoratesEn } from "@/lib/governorates";
import { decodeStages, formatStages } from "@/lib/stages";
import { decodeSubjects, formatSubjects } from "@/lib/subjects";

export type Bilingual = { ar: string; en: string };

/** Public vacancy shape. Built field by field so school name, phone, address, contact and notes never leave the server. */
export type PublicJob = {
  id: string;
  open: boolean;
  subject: Bilingual;
  subjectRaw: string;
  stage: Bilingual;
  institution: Bilingual;
  governorate: Bilingual;
  district: Bilingual | null;
  level: string | null;
  description: string | null;
  requirements: string | null;
  workingHours: string | null;
  startDate: string | null;
  salaryMin: number | null;
  salaryMax: number | null;
  postedAt: string;
};

export type JobFilters = { subject?: string; stage?: string; governorate?: string; district?: string; page?: number };

const JOB_SELECT = {
  id: true,
  status: true,
  subject: true,
  level: true,
  educationStage: true,
  description: true,
  requirements: true,
  workingHours: true,
  startDate: true,
  salaryMin: true,
  salaryMax: true,
  createdAt: true,
  school: { select: { type: true, city: true, district: true } },
} satisfies Prisma.VacancySelect;

type JobRow = Prisma.VacancyGetPayload<{ select: typeof JOB_SELECT }>;

const INSTITUTION_CATEGORIES: [RegExp, Bilingual][] = [
  [/حضان|nursery|kindergarten|preschool/i, { ar: "حضانة", en: "Nursery" }],
  [/دولي|international/i, { ar: "دولية", en: "International" }],
  [/لغ|language/i, { ar: "لغات", en: "Language" }],
  [/خاص|private/i, { ar: "مدرسة خاصة", en: "Private School" }],
];

const institutionOf = (type: string): Bilingual =>
  INSTITUTION_CATEGORIES.find(([pattern]) => pattern.test(type))?.[1] ?? {
    ar: "مؤسسة تعليمية",
    en: "Educational institution",
  };

/** Governorates and cities are stored in Arabic; return both languages where the name is known. */
const localizePlace = (value: string | null): Bilingual | null => {
  if (!value) return null;
  const governorateIndex = governoratesAr.indexOf(value);
  if (value === "أخرى" || value === "Other") return { ar: "منطقة أخرى", en: "Other area" };
  if (governorateIndex >= 0) return { ar: value, en: governoratesEn[governorateIndex] };
  const englishIndex = governoratesEn.indexOf(value);
  if (englishIndex >= 0) return { ar: governoratesAr[englishIndex], en: value };
  for (const cities of Object.values(citiesByGovernorate)) {
    const city = cities.find((c) => c.ar === value || c.en === value);
    if (city) return { ar: city.ar, en: city.en };
  }
  return { ar: value, en: value };
};

const matchesFilters = (row: JobRow, filters: JobFilters) => {
  if (filters.subject && !decodeSubjects(row.subject).includes(filters.subject)) return false;
  if (filters.stage) {
    const stages = decodeStages(row.educationStage);
    const covers = stages.some((s) => s === "all" || s === "unspecified" || s === filters.stage);
    if (!covers) return false;
  }
  if (filters.governorate && localizePlace(row.school.city)?.ar !== filters.governorate) return false;
  if (filters.district && localizePlace(row.school.district)?.ar !== filters.district) return false;
  return true;
};

const toPublicJob = (row: JobRow): PublicJob => ({
  id: row.id,
  open: row.status === "Open",
  subject: { ar: formatSubjects(row.subject, "ar"), en: formatSubjects(row.subject, "en") },
  subjectRaw: row.subject,
  stage: { ar: formatStages(row.educationStage, "ar"), en: formatStages(row.educationStage, "en") },
  institution: institutionOf(row.school.type),
  governorate: localizePlace(row.school.city) ?? { ar: row.school.city, en: row.school.city },
  district: localizePlace(row.school.district),
  level: row.level,
  description: row.description,
  requirements: row.requirements,
  workingHours: row.workingHours,
  startDate: row.startDate ? row.startDate.toISOString() : null,
  salaryMin: row.salaryMin,
  salaryMax: row.salaryMax,
  postedAt: row.createdAt.toISOString(),
});

const PAGE_SIZE = 12;

export const listAllPublicJobs = async (filters: Omit<JobFilters, "page"> = {}): Promise<PublicJob[]> => {
  const rows = await prisma.vacancy.findMany({
    where: { status: "Open" },
    select: JOB_SELECT,
    orderBy: { createdAt: "desc" },
  });
  return rows.filter((row) => matchesFilters(row, filters)).map(toPublicJob);
};

export const listPublicJobs = async (filters: JobFilters = {}): Promise<{ jobs: PublicJob[]; total: number; totalPages: number; page: number }> => {
  const rows = await prisma.vacancy.findMany({
    where: { status: "Open" },
    select: JOB_SELECT,
    orderBy: { createdAt: "desc" },
  });
  const filtered = rows.filter((row) => matchesFilters(row, filters));
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(Math.max(1, filters.page ?? 1), totalPages);
  const start = (page - 1) * PAGE_SIZE;
  const jobs = filtered.slice(start, start + PAGE_SIZE).map(toPublicJob);
  return { jobs, total, totalPages, page };
};

export const getPublicJob = async (id: string): Promise<PublicJob | null> => {
  const row = await prisma.vacancy.findUnique({ where: { id }, select: JOB_SELECT });
  return row ? toPublicJob(row) : null;
};
