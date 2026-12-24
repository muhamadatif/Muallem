import { prisma } from "@/lib/prisma";

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export const getWeeklyMatchedTeachers = async (): Promise<number> => {
  try {
    const rows = await prisma.match.findMany({
      where: { createdAt: { gte: new Date(Date.now() - WEEK_MS) }, status: { not: "Declined" } },
      select: { teacherId: true },
      distinct: ["teacherId"],
    });
    return rows.length;
  } catch {
    return 0;
  }
};
