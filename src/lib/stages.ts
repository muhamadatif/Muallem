export type StageLang = "ar" | "en";

export type StageOption = { key: string; ar: string; en: string };

/** Education stages a school request can target, including the "all" and "unspecified" choices. */
export const REQUEST_STAGES: StageOption[] = [
  { key: "nursery", ar: "حضانة", en: "Nursery" },
  { key: "primary", ar: "ابتدائي", en: "Primary" },
  { key: "prep", ar: "إعدادي", en: "Prep" },
  { key: "secondary", ar: "ثانوي", en: "Secondary" },
  { key: "college", ar: "كلية", en: "College" },
  { key: "all", ar: "كل المراحل", en: "All stages" },
  { key: "unspecified", ar: "المرحلة غير محددة", en: "Not specified" },
];

export const REQUEST_STAGE_KEYS = REQUEST_STAGES.map((s) => s.key);

const EXCLUSIVE_KEYS = ["all", "unspecified"];
const DELIMITER = "|";

const isStageKey = (key: string) => REQUEST_STAGE_KEYS.includes(key);

/** Store stage keys as delimited tokens (`|primary|prep|`), so `contains("|primary|")` matches exactly. */
export const encodeStages = (keys: string[]): string => {
  const unique = [...new Set(keys.filter(isStageKey))];
  const exclusive = unique.find((key) => EXCLUSIVE_KEYS.includes(key));
  const chosen = exclusive ? [exclusive] : unique;
  const ordered = REQUEST_STAGE_KEYS.filter((key) => chosen.includes(key));
  return ordered.length ? `${DELIMITER}${ordered.join(DELIMITER)}${DELIMITER}` : "";
};

/** Decode stored stages. Older single-value rows ("Secondary", "ثانوي") are resolved by label. */
export const decodeStages = (raw?: string | null): string[] => {
  if (!raw) return [];
  const value = raw.trim();
  if (value.startsWith(DELIMITER)) {
    return [...new Set(value.split(DELIMITER).filter(isStageKey))];
  }
  const match = REQUEST_STAGES.find((s) => s.ar === value || s.en === value);
  return match ? [match.key] : [];
};

export const stageOptionLabel = (key: string, lang: StageLang = "ar"): string => {
  const option = REQUEST_STAGES.find((s) => s.key === key);
  return option ? (lang === "ar" ? option.ar : option.en) : key;
};

export const formatStages = (raw?: string | null, lang: StageLang = "ar"): string => {
  const keys = decodeStages(raw);
  if (keys.length === 0) return raw ?? "";
  return keys.map((key) => stageOptionLabel(key, lang)).join(lang === "ar" ? "، " : ", ");
};

/** Apply the "all stages" / "not specified" exclusivity when the picker reports a new selection. */
export const selectStages = (current: string[], next: string[]): string[] => {
  const added = next.filter((key) => !current.includes(key));
  const exclusiveAdded = added.find((key) => EXCLUSIVE_KEYS.includes(key));
  if (exclusiveAdded) return [exclusiveAdded];
  return next.filter((key) => !EXCLUSIVE_KEYS.includes(key));
};

/** Vacancy stage filter: matches requests for this stage, requests covering all stages, and legacy single values. */
export const stageMatchKeys = (key: string): string[] => [`${DELIMITER}${key}${DELIMITER}`, `${DELIMITER}all${DELIMITER}`];
