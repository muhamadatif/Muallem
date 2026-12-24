import LandingPage from "@/features/landing/components/LandingPage";
import LatestJobs from "@/features/jobs/components/LatestJobs";
import { listPublicJobs } from "@/features/jobs/server/jobs.queries";
import { getWeeklyMatchedTeachers } from "@/lib/stats";

export const revalidate = 3600;

export default async function Home() {
  const weeklyTeachers = await getWeeklyMatchedTeachers();
  const { jobs } = await listPublicJobs();
  return <LandingPage weeklyTeachers={weeklyTeachers} jobs={<LatestJobs jobs={jobs} />} />;
}
