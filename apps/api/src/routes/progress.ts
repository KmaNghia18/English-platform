import type { FastifyPluginAsync } from "fastify";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const progressRoutes: FastifyPluginAsync = async (app) => {
  // GET /api/v1/progress/:userId
  app.get<{ Params: { userId: string } }>("/:userId", async (request) => {
    const { userId } = request.params;
    const [streak, achievements, recentProgress, xpHistory] = await Promise.all([
      prisma.userStreak.findUnique({ where: { userId } }),
      prisma.userAchievement.findMany({
        where: { userId },
        include: { achievement: true },
        orderBy: { earnedAt: "desc" },
        take: 5,
      }),
      prisma.userProgress.findMany({
        where: { userId, completed: true },
        include: { lesson: { include: { level: { select: { code: true } } } } },
        orderBy: { completedAt: "desc" },
        take: 10,
      }),
      prisma.xPHistory.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 7,
      }),
    ]);
    return { success: true, data: { streak, achievements, recentProgress, xpHistory } };
  });

  // POST /api/v1/progress/complete — mark lesson complete + award XP
  app.post<{
    Body: { userId: string; lessonId: string; score?: number; timeSpentSec?: number }
  }>("/complete", async (request) => {
    const { userId, lessonId, score, timeSpentSec } = request.body;

    const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
    if (!lesson) return { success: false, error: "Lesson not found" };

    // Upsert progress
    await prisma.userProgress.upsert({
      where: { userId_lessonId: { userId, lessonId } },
      create: { userId, lessonId, completed: true, score, timeSpentSec, completedAt: new Date() },
      update: { completed: true, score, timeSpentSec, completedAt: new Date() },
    });

    // Award XP
    await prisma.xPHistory.create({
      data: { userId, amount: lesson.xpReward, source: "lesson", sourceId: lessonId },
    });

    // Update streak
    await prisma.userStreak.upsert({
      where: { userId },
      create: { userId, currentStreak: 1, longestStreak: 1, totalXP: lesson.xpReward, totalMinutes: timeSpentSec ? Math.round(timeSpentSec / 60) : 0, lastActivityAt: new Date() },
      update: {
        totalXP: { increment: lesson.xpReward },
        totalMinutes: { increment: timeSpentSec ? Math.round(timeSpentSec / 60) : 0 },
        lastActivityAt: new Date(),
      },
    });

    return { success: true, data: { xpEarned: lesson.xpReward } };
  });
};
