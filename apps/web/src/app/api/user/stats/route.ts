import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { cookies } from "next/headers";

// ── Helper: get or create streak row ──────────────────────────────
async function getOrCreateStreak(userId: string) {
  const existing = await prisma.userStreak.findUnique({ where: { userId } });
  if (existing) return existing;
  return prisma.userStreak.create({
    data: { userId, currentStreak: 0, longestStreak: 0, totalXP: 0, totalMinutes: 0 },
  });
}

// ── Helper: update streak when activity happens ───────────────────
async function updateStreakOnActivity(userId: string, minutesSpent = 5) {
  const streak = await getOrCreateStreak(userId);
  const now = new Date();
  const lastActivity = streak.lastActivityAt;
  let newStreak = streak.currentStreak;

  if (lastActivity) {
    const hoursSince = (now.getTime() - lastActivity.getTime()) / (1000 * 60 * 60);
    if (hoursSince < 24) {
      // Same day — no change to streak
    } else if (hoursSince < 48) {
      // Consecutive day — increment
      newStreak = streak.currentStreak + 1;
    } else {
      // Missed a day — reset
      newStreak = 1;
    }
  } else {
    newStreak = 1;
  }

  return prisma.userStreak.update({
    where: { userId },
    data: {
      currentStreak: newStreak,
      longestStreak: Math.max(newStreak, streak.longestStreak),
      totalMinutes: { increment: minutesSpent },
      lastActivityAt: now,
    },
  });
}

// GET /api/user/stats — returns real XP, streak, recent lessons
export async function GET() {
  try {
    const cookieStore = await cookies();
    const userId = cookieStore.get("user_id")?.value;

    if (!userId) {
      // Return mock data for non-logged-in users
      return NextResponse.json({
        ok: true,
        streak: 0, longestStreak: 0, totalXP: 0, totalMinutes: 0,
        lessonsCompleted: 0, recentLessons: [], flashcardsDue: 0,
        isLoggedIn: false,
      });
    }

    const [streak, xpHistory, progress, flashcardsDue] = await Promise.all([
      getOrCreateStreak(userId),
      prisma.xPHistory.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 10,
      }),
      prisma.userProgress.findMany({
        where: { userId, completed: true },
        include: { lesson: { include: { level: true } } },
        orderBy: { completedAt: "desc" },
        take: 5,
      }),
      prisma.flashcardReview.count({
        where: { userId, nextReview: { lte: new Date() } },
      }),
    ]);

    const totalXP = xpHistory.reduce((sum, h) => sum + h.amount, 0) || streak.totalXP;
    const recentLessons = progress.map((p) => ({
      title: p.lesson.titleEn,
      type: p.lesson.type,
      level: p.lesson.level.code,
      xp: p.lesson.xpReward,
      completed: p.completed,
      completedAt: p.completedAt,
    }));

    return NextResponse.json({
      ok: true,
      streak: streak.currentStreak,
      longestStreak: streak.longestStreak,
      totalXP,
      totalMinutes: streak.totalMinutes,
      lessonsCompleted: await prisma.userProgress.count({ where: { userId, completed: true } }),
      recentLessons,
      flashcardsDue,
      isLoggedIn: true,
    });
  } catch (err: any) {
    console.error("[/api/user/stats] Error:", err.message);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

// POST /api/user/stats — award XP + update streak
export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const userId = cookieStore.get("user_id")?.value;
    if (!userId) return NextResponse.json({ ok: false, error: "Not logged in" }, { status: 401 });

    const { xp, source, sourceId, minutesSpent, lessonId } = await req.json();
    const xpAmount = Math.max(0, parseInt(xp) || 10);

    // Record XP
    await prisma.xPHistory.create({
      data: { userId, amount: xpAmount, source: source || "activity", sourceId: sourceId || null },
    });

    // Update total XP on streak row
    await prisma.userStreak.updateMany({
      where: { userId },
      data: { totalXP: { increment: xpAmount } },
    });

    // Update streak
    const updatedStreak = await updateStreakOnActivity(userId, minutesSpent || 5);

    // Mark lesson complete if provided
    if (lessonId) {
      await prisma.userProgress.upsert({
        where: { userId_lessonId: { userId, lessonId } },
        update: { completed: true, completedAt: new Date() },
        create: { userId, lessonId, completed: true, completedAt: new Date() },
      });
    }

    return NextResponse.json({
      ok: true,
      streak: updatedStreak.currentStreak,
      totalXP: updatedStreak.totalXP + xpAmount,
      xpEarned: xpAmount,
    });
  } catch (err: any) {
    console.error("[/api/user/stats POST] Error:", err.message);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
