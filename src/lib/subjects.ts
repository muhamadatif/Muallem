import { REQUEST_STAGES } from "./stages";

export type Lang = "ar" | "en";

export type SubjectOption = {
  key: string;
  ar: string;
  en: string;
  aliases?: string[];
};

/** Canonical subject catalog shared by the school/vacancy form, teacher form, and dashboard filters. */
export const SUBJECTS: SubjectOption[] = [
  { key: "arabic", ar: "اللغة العربية", en: "Arabic", aliases: ["لغة عربية", "عربي", "Arabic Language"] },
  { key: "english", ar: "اللغة الإنجليزية", en: "English", aliases: ["لغة إنجليزية", "إنجليزي", "English Language"] },
  { key: "french", ar: "اللغة الفرنسية", en: "French", aliases: ["لغة فرنسية", "فرنسي", "Français"] },
  { key: "german", ar: "اللغة الألمانية", en: "German", aliases: ["لغة ألمانية", "ألماني", "Deutsch"] },
  { key: "spanish", ar: "اللغة الإسبانية", en: "Spanish", aliases: ["لغة إسبانية", "إسباني", "Español"] },
  { key: "italian", ar: "اللغة الإيطالية", en: "Italian", aliases: ["لغة إيطالية", "إيطالي"] },
  { key: "russian", ar: "اللغة الروسية", en: "Russian", aliases: ["لغة روسية", "روسي"] },
  { key: "chinese", ar: "اللغة الصينية", en: "Chinese", aliases: ["لغة صينية", "صيني", "Mandarin"] },
  { key: "japanese", ar: "اللغة اليابانية", en: "Japanese", aliases: ["لغة يابانية", "ياباني"] },
  { key: "turkish", ar: "اللغة التركية", en: "Turkish", aliases: ["لغة تركية", "تركي"] },
  {
    key: "arabic-non-native",
    ar: "العربية لغير الناطقين بها",
    en: "Arabic for Non-Native Speakers",
    aliases: ["عربي لغير الناطقين", "Arabic for foreigners"],
  },
  { key: "quran", ar: "القرآن الكريم والتجويد", en: "Quran & Tajweed", aliases: ["القرآن", "تحفيظ القرآن", "تجويد", "Quran", "Tajweed"] },
  {
    key: "math",
    ar: "الرياضيات",
    en: "Mathematics",
    aliases: ["رياضيات", "الرياضيات", "رياضة", "Math", "Maths", "Mathematics"],
  },
  { key: "physics", ar: "الفيزياء", en: "Physics", aliases: ["فيزياء", "الفيزياء"] },
  { key: "chemistry", ar: "الكيمياء", en: "Chemistry", aliases: ["كيمياء", "الكيمياء"] },
  { key: "biology", ar: "الأحياء", en: "Biology", aliases: ["أحياء", "الأحياء"] },
  { key: "science", ar: "العلوم", en: "General Science", aliases: ["علوم", "العلوم", "العلوم (عام)", "Science"] },
  { key: "astronomy", ar: "الفلك", en: "Astronomy", aliases: ["فلك", "Astronomy"] },
  { key: "geology", ar: "الجيولوجيا", en: "Geology", aliases: ["جيولوجيا"] },
  { key: "environmental-science", ar: "العلوم البيئية", en: "Environmental Science", aliases: ["علوم بيئية"] },
  { key: "history", ar: "التاريخ", en: "History", aliases: ["تاريخ", "التاريخ"] },
  { key: "geography", ar: "الجغرافيا", en: "Geography", aliases: ["جغرافيا", "الجغرافيا"] },
  { key: "civics", ar: "التربية المدنية", en: "Civics & Citizenship", aliases: ["تربية مدنية", "Civics", "Citizenship"] },
  { key: "philosophy", ar: "الفلسفة", en: "Philosophy", aliases: ["فلسفة"] },
  { key: "psychology", ar: "علم النفس", en: "Psychology" },
  { key: "sociology", ar: "علم الاجتماع", en: "Sociology" },
  { key: "economics", ar: "الاقتصاد", en: "Economics", aliases: ["اقتصاد"] },
  { key: "political-science", ar: "العلوم السياسية", en: "Political Science", aliases: ["علوم سياسية"] },
  { key: "islamic-studies", ar: "التربية الإسلامية", en: "Islamic Studies", aliases: ["تربية إسلامية", "دين إسلامي", "Islamic"] },
  { key: "christian-studies", ar: "التربية المسيحية", en: "Christian Studies", aliases: ["تربية مسيحية", "Christian"] },
  { key: "ethics", ar: "الأخلاق والقيم", en: "Ethics & Values", aliases: ["أخلاق", "التربية الأخلاقية", "Ethics"] },
  {
    key: "computer-science",
    ar: "الحاسوب وتكنولوجيا المعلومات",
    en: "Computer Science & ICT",
    aliases: ["حاسوب", "كمبيوتر", "تكنولوجيا المعلومات", "الحاسوب", "الحاسب الآلي", "حاسوب / ICT", "Computer", "ICT", "IT"],
  },
  { key: "data-science", ar: "علم البيانات", en: "Data Science" },
  { key: "ai", ar: "الذكاء الاصطناعي", en: "Artificial Intelligence", aliases: ["AI"] },
  { key: "robotics", ar: "الروبوتات", en: "Robotics", aliases: ["روبوتات"] },
  { key: "electronics", ar: "الإلكترونيات", en: "Electronics", aliases: ["إلكترونيات"] },
  { key: "engineering", ar: "الهندسة", en: "Engineering", aliases: ["هندسة"] },
  { key: "art", ar: "التربية الفنية", en: "Art", aliases: ["فن", "فنون", "الفنون", "Fine Arts"] },
  { key: "music", ar: "التربية الموسيقية", en: "Music", aliases: ["موسيقى"] },
  { key: "drama", ar: "التمثيل والمسرح", en: "Drama & Theatre", aliases: ["دراما", "مسرح", "تمثيل", "Theatre"] },
  { key: "pe", ar: "التربية البدنية", en: "Physical Education", aliases: ["تربية بدنية", "التربية الرياضية", "PE"] },
  { key: "swimming", ar: "السباحة", en: "Swimming", aliases: ["سباحة"] },
  { key: "home-economics", ar: "الاقتصاد المنزلي", en: "Home Economics", aliases: ["اقتصاد منزلي"] },
  { key: "early-childhood", ar: "رياض الأطفال والحضانة", en: "Early Childhood & KG", aliases: ["رياض أطفال", "KG", "Kindergarten", "Preschool"] },
  { key: "primary-literacy", ar: "القراءة والكتابة", en: "Reading & Writing", aliases: ["قراءة", "كتابة", "محو أمية", "Literacy"] },
  { key: "handwriting", ar: "الخط والجمال", en: "Calligraphy & Handwriting", aliases: ["خط", "خط عربي", "Calligraphy"] },
  { key: "special-education", ar: "التربية الخاصة", en: "Special Education", aliases: ["تربية خاصة", "SEN"] },
  { key: "gifted-education", ar: "رعاية الموهوبين", en: "Gifted Education", aliases: ["موهوبين"] },
  { key: "study-skills", ar: "مهارات الدراسة", en: "Study Skills", aliases: ["مهارات دراسية"] },
  { key: "exam-prep", ar: "التحضير للامتحانات", en: "Exam Preparation", aliases: ["تحضير امتحانات", "ثانوية عامة", "Exam Prep", "Test Prep"] },
  { key: "international-curriculum", ar: "المناهج الدولية (IGCSE / IB)", en: "International Curriculum (IGCSE / IB)", aliases: ["IGCSE", "IB", "دولية"] },
  { key: "sat", ar: "التحضير لـ SAT", en: "SAT Preparation", aliases: ["SAT"] },
  { key: "ielts-toefl", ar: "التحضير لـ IELTS / TOEFL", en: "IELTS / TOEFL Preparation", aliases: ["IELTS", "TOEFL"] },
  {
    key: "classroom-teacher",
    ar: "مدرس فصل",
    en: "Classroom Teacher",
    aliases: ["مدرس الفصل", "مدرس فصل ابتدائي", "معلم فصل", "class teacher", "homeroom teacher", "Homeroom"],
  },
  { key: "multimedia", ar: "الوسائط المتعددة", en: "Multimedia", aliases: ["وسائط متعددة", "ميديا", "Media"] },
  {
    key: "design-manufacturing",
    ar: "التصميم والتصنيع",
    en: "Design & Manufacturing",
    aliases: ["تصميم", "تصنيع", "تصميم وتصنيع", "Design", "Manufacturing"],
  },
  {
    key: "business-studies",
    ar: "إدارة الأعمال",
    en: "Business Studies",
    aliases: ["دراسات الأعمال", "بيزنس", "أعمال", "إدارة أعمال", "إدارة أعمال (اقتصاد)", "Business", "Business Administration"],
  },
  { key: "other", ar: "أخرى (حدّد)", en: "Other (specify)", aliases: ["أخرى", "Other"] },
];

export const SUBJECT_KEYS = SUBJECTS.map((s) => s.key);
export const SUBJECT_LABELS_AR = SUBJECTS.map((s) => s.ar);

/** Stage names must never appear in the subject list or its alias lookup. */
const STAGE_LABEL_KEYS = new Set(
  REQUEST_STAGES.flatMap((s) => [s.ar, s.en]).map((label) => normalizeText(label)),
);
const isStageName = (label: string) => STAGE_LABEL_KEYS.has(normalizeText(label));

const byKey = new Map(SUBJECTS.map((s) => [s.key, s]));
const byAlias = new Map<string, string>();
for (const s of SUBJECTS) {
  for (const alias of [s.ar, s.en, ...(s.aliases ?? [])]) {
    if (isStageName(alias)) continue;
    byAlias.set(normalizeText(alias), s.key);
  }
}

export function normalizeText(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[\s\-_]+/g, " ")
    .trim();
}

export const isValidSubjectKey = (key: string): boolean => byKey.has(key);

export const CUSTOM_SUBJECT_PREFIX = "custom:";

export const subjectLabel = (key: string, lang: Lang = "ar"): string => {
  if (key.startsWith(CUSTOM_SUBJECT_PREFIX)) return key.slice(CUSTOM_SUBJECT_PREFIX.length);
  const found = byKey.get(key);
  return found ? (lang === "ar" ? found.ar : found.en) : key;
};

export const subjectOptions = (lang: Lang = "ar"): { value: string; label: string }[] =>
  SUBJECTS.filter((s) => !isStageName(s.ar) && !isStageName(s.en)).map((s) => ({
    value: s.key,
    label: lang === "ar" ? s.ar : s.en,
  }));

/** Resolve a free-text legacy value (single or list) to canonical subject keys. */
export const normalizeSubjectText = (raw: string): string[] => {
  const parts = raw
    .split(/[,،;/|]+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const keys: string[] = [];
  for (const part of parts) {
    const key = byAlias.get(normalizeText(part));
    if (key && !keys.includes(key)) keys.push(key);
  }
  return keys;
};

const DELIMITER = "|";

/**
 * Store canonical keys with delimiters so Prisma `contains("|key|")` never matches partial keys.
 * When "other" is chosen, the typed role is stored as a `custom:` token in place of the key.
 */
export const encodeSubjects = (keys: string[], customLabel?: string | null): string => {
  const unique = [...new Set(keys.filter(isValidSubjectKey))].sort(
    (a, b) => SUBJECT_KEYS.indexOf(a) - SUBJECT_KEYS.indexOf(b),
  );
  const custom = customLabel?.replace(/[|]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
  const tokens = unique.filter((key) => !(custom && key === "other"));
  if (custom) tokens.push(`${CUSTOM_SUBJECT_PREFIX}${custom}`);
  return tokens.length ? `${DELIMITER}${tokens.join(DELIMITER)}${DELIMITER}` : "";
};

const isSubjectToken = (token: string) =>
  isValidSubjectKey(token) || token.startsWith(CUSTOM_SUBJECT_PREFIX);

/** Decode stored canonical tokens, falling back to legacy free-text normalization for old rows. */
export const decodeSubjects = (raw?: string | null): string[] => {
  if (!raw) return [];
  const tokens = raw.split(DELIMITER).filter(Boolean);
  if (tokens.length && tokens.every(isSubjectToken)) return [...new Set(tokens)];
  return normalizeSubjectText(raw);
};

export const subjectContains = (key: string): string => `${DELIMITER}${key}${DELIMITER}`;

/** Find canonical keys whose Arabic/English labels or aliases match a free-text search query. */
export const subjectKeysForSearch = (query: string): string[] => {
  const q = normalizeText(query);
  if (!q) return [];
  const keys: string[] = [];
  for (const s of SUBJECTS) {
    if ([s.ar, s.en, ...(s.aliases ?? [])].some((label) => normalizeText(label).includes(q))) {
      keys.push(s.key);
    }
  }
  return keys;
};

/** Bilingual labels for custom role values imported from institution sheets that aren't in the canonical catalog. */
const CUSTOM_LABELS: Record<string, { ar: string; en: string }> = {
  [normalizeText("دعم تعلّم")]: { ar: "دعم تعلّم", en: "Learning Support" },
  [normalizeText("مساعد معلم")]: { ar: "مساعد معلم", en: "Teaching Assistant" },
  [normalizeText("رئيس قسم")]: { ar: "رئيس قسم", en: "Head of Department" },
  [normalizeText("مونتيسوري")]: { ar: "مونتيسوري", en: "Montessori" },
  [normalizeText("الدراسات الاجتماعية (جغرافيا-تاريخ)")]: { ar: "الدراسات الاجتماعية (جغرافيا-تاريخ)", en: "Social Studies (Geography & History)" },
  [normalizeText("دراسات اجتماعية")]: { ar: "دراسات اجتماعية", en: "Social Studies" },
  [normalizeText("المجال الزراعي")]: { ar: "المجال الزراعي", en: "Agriculture" },
  [normalizeText("المجال الصناعي")]: { ar: "المجال الصناعي", en: "Industrial Technology" },
  [normalizeText("علم نفس وفلسفة")]: { ar: "علم نفس وفلسفة", en: "Psychology & Philosophy" },
  [normalizeText("علم النفس باللغة الإنجليزية")]: { ar: "علم النفس باللغة الإنجليزية", en: "Psychology (English)" },
  [normalizeText("علم الاجتماع باللغة الإنجليزية")]: { ar: "علم الاجتماع باللغة الإنجليزية", en: "Sociology (English)" },
  [normalizeText("محاسبة")]: { ar: "محاسبة", en: "Accounting" },
  [normalizeText("مدير مدرسة")]: { ar: "مدير مدرسة", en: "School Principal" },
  [normalizeText("قرآن وتربية إسلامية")]: { ar: "قرآن وتربية إسلامية", en: "Quran & Islamic Studies" },
};

const ROLE_ONLY_TEXTS = new Set(["مدرس", "مدرّس", "معلم", "معلمه", "teacher"]);

/** Resolve a custom token's Arabic text back to a canonical subject key when one matches. */
export const resolveSubjectKey = (token: string): string | null => {
  if (!token.startsWith(CUSTOM_SUBJECT_PREFIX)) return isValidSubjectKey(token) ? token : null;
  return normalizeSubjectText(token.slice(CUSTOM_SUBJECT_PREFIX.length))[0] ?? null;
};

/** Bilingual label for a stored token; custom Arabic roles are translated to English where known. */
export const subjectTokenLabel = (token: string, lang: Lang = "ar"): string => {
  const canonical = resolveSubjectKey(token);
  if (canonical) return subjectLabel(canonical, lang);
  if (!token.startsWith(CUSTOM_SUBJECT_PREFIX)) return token;
  const text = token.slice(CUSTOM_SUBJECT_PREFIX.length).trim();
  if (ROLE_ONLY_TEXTS.has(normalizeText(text))) return "";
  return CUSTOM_LABELS[normalizeText(text)]?.[lang] ?? text;
};

export const formatSubjects = (raw?: string | null, lang: Lang = "ar"): string =>
  decodeSubjects(raw)
    .map((token) => subjectTokenLabel(token, lang))
    .filter(Boolean)
    .join(lang === "ar" ? "، " : ", ");
