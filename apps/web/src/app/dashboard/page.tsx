import { cookies } from "next/headers";
import { Navbar } from "@/components/Navbar";
import {
  Flame, Star, Clock, Brain, Trophy,
  ArrowRight, TrendingUp, Zap, Target, CheckCircle2,
  PlayCircle, RotateCcw, BookOpen, Mic, Gamepad2, PenLine, Settings
} from "lucide-react";
import { prisma } from "@/lib/db";

const QUICK_ACCESS = [
  { icon: "📚", label: "Bài học", href: "/lessons" },
  { icon: "🎧", label: "Nghe", href: "/listening" },
  { icon: "✍️", label: "Luyện Viết", href: "/writing" },
  { icon: "📖", label: "Đọc Hiểu", href: "/reading" },
  { icon: "🎤", label: "Phát Âm", href: "/pronunciation" },
  { icon: "🎮", label: "Vocab Game", href: "/vocab-game" },
  { icon: "💬", label: "Chat AI", href: "/ai-chat" },
  { icon: "🃏", label: "Flashcard", href: "/flashcards" },
];

const LEVEL_COLORS: Record<string, string> = {
  A1: "badge-a1", A2: "badge-a2", B1: "badge-b1",
  B2: "badge-b2", C1: "badge-c1", C2: "badge-c2",
};

const LEVEL_LABELS: Record<string, string> = {
  A1: "Beginner", A2: "Elementary", B1: "Intermediate",
  B2: "Upper Intermediate", C1: "Advanced", C2: "Mastery",
};

const XP_TO_NEXT: Record<string, { next: string; xp: number }> = {
  A1: { next: "A2", xp: 500 }, A2: { next: "B1", xp: 1200 },
  B1: { next: "B2", xp: 2500 }, B2: { next: "C1", xp: 4500 },
  C1: { next: "C2", xp: 7000 }, C2: { next: "C2", xp: 9999 },
};

const TYPE_ICON: Record<string, string> = {
  VOCABULARY: "📖", GRAMMAR: "✏️", READING: "📝",
  LISTENING: "🎧", WRITING: "✍️", SPEAKING: "🎤",
};

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const userName   = cookieStore.get("user_name")?.value  ?? "Học viên";
  const userLevel  = cookieStore.get("user_level")?.value ?? "A1";
  const userId     = cookieStore.get("user_id")?.value;

  // ── Fetch real stats if logged in ────────────────────────────
  let streak = 0, longestStreak = 0, totalXP = 0, flashcardsDue = 0;
  let todayMinutes = 0, lessonsCompleted = 0;
  let recentLessons: { title: string; type: string; level: string; xp: number; completed: boolean }[] = [];
  let dailyGoalMinutes = 15;

  if (userId) {
    try {
      const [streakRow, xpRows, progressRows, fcDue, user] = await Promise.all([
        prisma.userStreak.findUnique({ where: { userId } }),
        prisma.xPHistory.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 100 }),
        prisma.userProgress.findMany({
          where: { userId, completed: true },
          include: { lesson: { include: { level: true } } },
          orderBy: { completedAt: "desc" }, take: 5,
        }),
        prisma.flashcardReview.count({ where: { userId, nextReview: { lte: new Date() } } }),
        prisma.user.findUnique({ where: { id: userId }, select: { dailyGoalMinutes: true } }),
      ]);

      streak         = streakRow?.currentStreak   ?? 0;
      longestStreak  = streakRow?.longestStreak   ?? 0;
      totalXP        = xpRows.reduce((s, r) => s + r.amount, 0) || (streakRow?.totalXP ?? 0);
      todayMinutes   = streakRow?.totalMinutes    ?? 0;
      flashcardsDue  = fcDue;
      lessonsCompleted = progressRows.length;
      dailyGoalMinutes = user?.dailyGoalMinutes   ?? 15;
      recentLessons  = progressRows.map(p => ({
        title: p.lesson.titleEn, type: p.lesson.type,
        level: p.lesson.level.code, xp: p.lesson.xpReward, completed: p.completed,
      }));
    } catch { /* silently fall through to defaults */ }
  }

  const user        = { name: userName, currentLevel: userLevel, email: "" };
  const xpInfo      = XP_TO_NEXT[userLevel] ?? XP_TO_NEXT.A1;
  const xpProgress  = Math.min(100, Math.round((totalXP / xpInfo.xp) * 100));
  const dailyPct    = Math.min(100, Math.round((Math.min(todayMinutes, dailyGoalMinutes) / dailyGoalMinutes) * 100));

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar user={user} />

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Welcome */}
        <div style={{ marginBottom: "2rem", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h1 style={{ fontSize: "1.6rem", fontWeight: 800, marginBottom: "0.25rem" }}>
              Chào {user.name}! 👋
            </h1>
            <p style={{ color: "hsl(var(--text-muted))", fontSize: "0.88rem" }}>
              {userId ? "Hãy tiếp tục hành trình học tiếng Anh của bạn." : "Đăng nhập để lưu tiến độ học tập."}
            </p>
          </div>
          <a href="/settings" className="btn-ghost" style={{ textDecoration: "none", padding: "0.5rem 0.875rem", fontSize: "0.8rem", display: "flex", alignItems: "center", gap: "0.35rem" }}>
            <Settings size={14} /> Cài đặt
          </a>
        </div>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(195px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>

          {/* Streak */}
          <div className="glass card-hover" style={{ borderRadius: "var(--radius-lg)", padding: "1.25rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "hsl(25 95% 53% / 0.15)", display: "grid", placeItems: "center" }}>
                <Flame size={18} style={{ color: "hsl(25 95% 53%)" }} />
              </div>
              <span style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))", fontWeight: 500 }}>Chuỗi ngày</span>
            </div>
            <div style={{ fontSize: "2rem", fontWeight: 800, lineHeight: 1 }}>{streak}</div>
            <div style={{ fontSize: "0.72rem", color: "hsl(var(--text-muted))", marginTop: "0.25rem" }}>
              ngày liên tiếp 🔥 · Kỷ lục: {longestStreak}
            </div>
          </div>

          {/* XP */}
          <div className="glass card-hover" style={{ borderRadius: "var(--radius-lg)", padding: "1.25rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "hsl(var(--level-b1) / 0.15)", display: "grid", placeItems: "center" }}>
                <Star size={18} style={{ color: "hsl(var(--level-b1))" }} />
              </div>
              <span style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))", fontWeight: 500 }}>Tổng XP</span>
            </div>
            <div style={{ fontSize: "2rem", fontWeight: 800, lineHeight: 1 }}>{totalXP.toLocaleString()}</div>
            <div style={{ fontSize: "0.72rem", color: "hsl(var(--text-muted))", marginTop: "0.25rem" }}>
              <span style={{ color: "hsl(var(--accent))" }}>{Math.max(0, xpInfo.xp - totalXP).toLocaleString()} XP</span> lên {xpInfo.next}
            </div>
          </div>

          {/* Level */}
          <div className="glass card-hover" style={{ borderRadius: "var(--radius-lg)", padding: "1.25rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "hsl(var(--primary) / 0.15)", display: "grid", placeItems: "center" }}>
                <TrendingUp size={18} style={{ color: "hsl(var(--primary))" }} />
              </div>
              <span style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))", fontWeight: 500 }}>Cấp độ</span>
            </div>
            <span style={{ fontSize: "2rem", fontWeight: 800, lineHeight: 1 }} className={LEVEL_COLORS[userLevel] ?? "badge-a1"}>
              {userLevel}
            </span>
            <div style={{ fontSize: "0.72rem", color: "hsl(var(--text-muted))", marginTop: "0.25rem" }}>{LEVEL_LABELS[userLevel]}</div>
          </div>

          {/* Flashcards */}
          <div className="glass card-hover" style={{ borderRadius: "var(--radius-lg)", padding: "1.25rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "hsl(var(--secondary) / 0.15)", display: "grid", placeItems: "center" }}>
                <Brain size={18} style={{ color: "hsl(var(--secondary))" }} />
              </div>
              <span style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))", fontWeight: 500 }}>Ôn tập hôm nay</span>
            </div>
            <div style={{ fontSize: "2rem", fontWeight: 800, lineHeight: 1 }}>{flashcardsDue}</div>
            <div style={{ fontSize: "0.72rem", color: "hsl(var(--text-muted))", marginTop: "0.25rem" }}>
              {lessonsCompleted} bài đã hoàn thành
            </div>
          </div>
        </div>

        {/* Daily goal + XP progress */}
        <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.5rem", marginBottom: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Target size={17} style={{ color: "hsl(var(--primary))" }} />
              <span style={{ fontWeight: 700, fontSize: "0.9rem" }}>Mục tiêu hôm nay</span>
            </div>
            <span style={{ fontSize: "0.82rem", color: "hsl(var(--text-muted))" }}>
              {Math.min(todayMinutes, dailyGoalMinutes)}/{dailyGoalMinutes} phút
            </span>
          </div>
          <div style={{ height: 10, background: "hsl(var(--bg-hover))", borderRadius: 5, overflow: "hidden", marginBottom: "1rem" }}>
            <div style={{ height: "100%", width: `${dailyPct}%`, borderRadius: 5, background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)))", transition: "width 0.6s" }} />
          </div>

          {/* XP to next level */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
            <span style={{ fontSize: "0.78rem", color: "hsl(var(--text-muted))" }}>Tiến tới {xpInfo.next}</span>
            <span style={{ fontSize: "0.78rem", color: "hsl(var(--accent))", fontWeight: 700 }}>{xpProgress}%</span>
          </div>
          <div style={{ height: 6, background: "hsl(var(--bg-hover))", borderRadius: 5, overflow: "hidden", marginBottom: "1rem" }}>
            <div style={{ height: "100%", width: `${xpProgress}%`, borderRadius: 5, background: "linear-gradient(90deg, hsl(var(--accent)), hsl(var(--level-b1)))", transition: "width 0.6s" }} />
          </div>

          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <a href="/lessons" className="btn-primary" style={{ padding: "0.5rem 1.25rem", textDecoration: "none" }}>
              <PlayCircle size={15} /> Tiếp tục học
            </a>
            {flashcardsDue > 0 && (
              <a href="/flashcards" className="btn-ghost" style={{ padding: "0.5rem 1.25rem", textDecoration: "none" }}>
                <RotateCcw size={15} /> Ôn {flashcardsDue} thẻ
              </a>
            )}
          </div>
        </div>

        {/* 2-col: Quick access + Recent */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>

          {/* Quick access */}
          <div>
            <h2 style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Zap size={16} style={{ color: "hsl(var(--primary))" }} /> Truy cập nhanh
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
              {QUICK_ACCESS.map(({ icon, label, href }) => (
                <a key={href} href={href} className="glass card-hover"
                  style={{ borderRadius: "var(--radius)", padding: "0.75rem 0.875rem", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ fontSize: "1.15rem" }}>{icon}</span>
                  <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "hsl(var(--text))" }}>{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Recent lessons */}
          <div>
            <h2 style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Clock size={16} style={{ color: "hsl(var(--primary))" }} /> Bài học gần đây
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {recentLessons.length === 0 ? (
                <div className="glass" style={{ borderRadius: "var(--radius)", padding: "1.25rem", textAlign: "center", color: "hsl(var(--text-muted))", fontSize: "0.82rem" }}>
                  😊 Chưa có bài học nào. Bắt đầu ngay!
                </div>
              ) : recentLessons.map((lesson, i) => (
                <div key={i} className="glass card-hover"
                  style={{ borderRadius: "var(--radius)", padding: "0.75rem 0.875rem", display: "flex", alignItems: "center", gap: "0.625rem" }}>
                  <div style={{ width: 30, height: 30, borderRadius: 8, background: lesson.completed ? "hsl(var(--accent) / 0.15)" : "hsl(var(--bg-hover))", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    {lesson.completed
                      ? <CheckCircle2 size={15} style={{ color: "hsl(var(--accent))" }} />
                      : <PlayCircle size={15} style={{ color: "hsl(var(--text-muted))" }} />}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: "0.8rem", fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{lesson.title}</div>
                    <div style={{ fontSize: "0.7rem", color: "hsl(var(--text-muted))" }}>
                      {TYPE_ICON[lesson.type]} {lesson.type} · <span className={LEVEL_COLORS[lesson.level]}>{lesson.level}</span>
                    </div>
                  </div>
                  <span style={{ fontSize: "0.72rem", color: "hsl(var(--level-b1))", fontWeight: 700, flexShrink: 0 }}>+{lesson.xp} XP</span>
                </div>
              ))}
              <a href="/lessons" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.3rem", padding: "0.625rem", fontSize: "0.78rem", color: "hsl(var(--primary))", textDecoration: "none", fontWeight: 600 }}>
                Xem tất cả bài học <ArrowRight size={13} />
              </a>
            </div>
          </div>
        </div>

        {/* Level up CTA */}
        <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.25rem 1.5rem", marginTop: "1.5rem", background: "linear-gradient(135deg, hsl(var(--primary) / 0.08), hsl(var(--secondary) / 0.05))", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
            <Trophy size={26} style={{ color: "hsl(var(--level-b1))" }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>Tiến tới cấp {xpInfo.next}</div>
              <div style={{ fontSize: "0.78rem", color: "hsl(var(--text-muted))" }}>
                Còn {Math.max(0, xpInfo.xp - totalXP).toLocaleString()} XP · {xpProgress}% hoàn thành
              </div>
            </div>
          </div>
          <a href="/settings" className="btn-ghost" style={{ textDecoration: "none", whiteSpace: "nowrap", fontSize: "0.82rem" }}>
            Cài đặt mục tiêu <ArrowRight size={13} />
          </a>
        </div>

      </div>
    </div>
  );
}
