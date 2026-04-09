import type { FastifyPluginAsync } from "fastify";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const leaderboardRoutes: FastifyPluginAsync = async (app) => {
  // GET /api/v1/leaderboard?period=weekly&limit=50
  app.get<{ Querystring: { period?: string; limit?: string } }>("/", async (request) => {
    const { period = "alltime", limit = "50" } = request.query;

    let dateFilter: Date | undefined;
    if (period === "weekly") {
      dateFilter = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    } else if (period === "monthly") {
      dateFilter = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    }

    if (dateFilter) {
      // Period-based: sum XP from xp_history
      const xpByUser = await prisma.xPHistory.groupBy({
        by: ["userId"],
        where: { createdAt: { gte: dateFilter } },
        _sum: { amount: true },
        orderBy: { _sum: { amount: "desc" } },
        take: parseInt(limit),
      });

      const userIds = xpByUser.map((x) => x.userId);
      const users = await prisma.user.findMany({
        where: { id: { in: userIds } },
        select: { id: true, name: true, avatar: true, currentLevel: true, streak: { select: { currentStreak: true } } },
      });

      const ranked = xpByUser.map((entry, i) => {
        const user = users.find((u) => u.id === entry.userId);
        return {
          rank: i + 1,
          userId: entry.userId,
          name: user?.name ?? "Unknown",
          avatar: user?.avatar,
          level: user?.currentLevel ?? "A1",
          xp: entry._sum.amount ?? 0,
          streak: user?.streak?.currentStreak ?? 0,
        };
      });

      return { success: true, data: ranked, meta: { period } };
    }

    // All-time: use streak table total XP
    const streaks = await prisma.userStreak.findMany({
      orderBy: { totalXP: "desc" },
      take: parseInt(limit),
      include: {
        user: { select: { name: true, avatar: true, currentLevel: true } },
      },
    });

    const ranked = streaks.map((s, i) => ({
      rank: i + 1,
      userId: s.userId,
      name: s.user.name ?? "Unknown",
      avatar: s.user.avatar,
      level: s.user.currentLevel,
      xp: s.totalXP,
      streak: s.currentStreak,
    }));

    return { success: true, data: ranked, meta: { period } };
  });
};
