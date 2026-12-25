export const SITE_NAME = "Muallem";
export const SITE_NAME_AR = "مُعلِّم";
export const SITE_EMAIL = "muallem.co@gmail.com";
export const SITE_PHONE = "+20 102 498 8972";
export const WEEKLY_MATCH_THRESHOLD = 10;

export const SITE_URL = (() => {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return "https://www.getmuallem.com";
  if (process.env.NODE_ENV === "production") return "https://www.getmuallem.com";
  return "http://localhost:3000";
})();
