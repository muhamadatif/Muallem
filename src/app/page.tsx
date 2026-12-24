import LandingPage from "@/features/landing/components/LandingPage";
import { getWeeklyMatchedTeachers } from "@/lib/stats";

export const revalidate = 3600;

export default async function Home() {
  const weeklyTeachers = await getWeeklyMatchedTeachers();
  return <LandingPage weeklyTeachers={weeklyTeachers} />;
}
