import { getNavUser } from "@/lib/auth-cookie";
import { Navbar } from "@/components/Navbar";
import { Clock, Star, ChevronRight } from "lucide-react";
import Link from "next/link";

const LEVEL_COLORS: Record<string, string> = {
  A1: "badge-a1", A2: "badge-a2", B1: "badge-b1",
  B2: "badge-b2", C1: "badge-c1", C2: "badge-c2",
};

const TYPE_MAP: Record<string, { icon: string; label: string; color: string }> = {
  VOCABULARY: { icon: "📖", label: "Từ vựng", color: "hsl(var(--primary))" },
  GRAMMAR:    { icon: "✏️", label: "Ngữ pháp", color: "hsl(var(--secondary))" },
  READING:    { icon: "📄", label: "Đọc hiểu", color: "hsl(var(--accent))" },
  LISTENING:  { icon: "🎧", label: "Nghe",     color: "hsl(var(--level-b1))" },
  WRITING:    { icon: "📝", label: "Viết",     color: "hsl(var(--level-b2))" },
  SPEAKING:   { icon: "🗣️", label: "Nói",     color: "hsl(var(--level-c1))" },
};

const LEVEL_INFO: Record<string, { label: string; labelVi: string }> = {
  A1: { label: "Beginner",          labelVi: "Sơ cấp" },
  A2: { label: "Elementary",        labelVi: "Tiền trung cấp" },
  B1: { label: "Intermediate",      labelVi: "Trung cấp" },
  B2: { label: "Upper-Intermediate", labelVi: "Trung cao cấp" },
  C1: { label: "Advanced",          labelVi: "Cao cấp" },
  C2: { label: "Proficient",        labelVi: "Thành thạo" },
};

const CEFR_ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"];

const LESSON_TYPES = [
  { type: "VOCABULARY", icon: "📖", label: "Từ vựng" },
  { type: "GRAMMAR",    icon: "✏️", label: "Ngữ pháp" },
  { type: "READING",    icon: "📄", label: "Đọc hiểu" },
  { type: "LISTENING",  icon: "🎧", label: "Nghe" },
  { type: "WRITING",    icon: "📝", label: "Viết" },
  { type: "SPEAKING",   icon: "🗣️", label: "Nói" },
];

export default async function LessonsPage() {
  const navUser = await getNavUser();

  // Fetch real lessons from database API
  let lessons: any[] = [];
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/api/lessons`,
      { cache: "no-store" }
    );
    const json = await res.json();
    lessons = json.data ?? [];
  } catch {
    lessons = [];
  }

  // Group by CEFR level
  const byLevel: Record<string, any[]> = {};
  for (const lesson of lessons) {
    const code: string = lesson.level?.code ?? "A1";
    if (!byLevel[code]) byLevel[code] = [];
    byLevel[code].push(lesson);
  }

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar user={navUser} />

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Page header */}
        <div style={{ marginBottom: "1.5rem" }}>
          <h1 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: "0.375rem" }}>
            Bài học 📚
          </h1>
          <p style={{ color: "hsl(var(--text-muted))" }}>
            {lessons.length} bài học · A1 → C2
          </p>
        </div>

        {/* Type badges */}
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "2rem" }}>
          {LESSON_TYPES.map(({ type, icon, label }) => (
            <span key={type} style={{
              display: "flex", alignItems: "center", gap: "0.35rem",
              padding: "0.35rem 0.8rem", borderRadius: "9999px",
              fontSize: "0.78rem", fontWeight: 500,
              background: "hsl(var(--bg-card))",
              border: "1px solid hsl(var(--border))",
              color: "hsl(var(--text-muted))",
            }}>
              {icon} {label}
            </span>
          ))}
        </div>

        {/* Empty state */}
        {lessons.length === 0 && (
          <div style={{ textAlign: "center", padding: "4rem", color: "hsl(var(--text-muted))" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📚</div>
            <p>Chưa có bài học nào trong database.</p>
          </div>
        )}

        {/* Lessons grouped by level */}
        {CEFR_ORDER.map((code) => {
          const levelLessons = byLevel[code];
          if (!levelLessons || levelLessons.length === 0) return null;
          const info = LEVEL_INFO[code];

          return (
            <div key={code} style={{ marginBottom: "2.5rem" }}>
              {/* Level header */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                <span
                  className={LEVEL_COLORS[code]}
                  style={{ padding: "0.3rem 0.8rem", borderRadius: "9999px", fontWeight: 800, fontSize: "0.85rem" }}
                >
                  {code}
                </span>
                <span style={{ fontWeight: 700, fontSize: "1rem" }}>{info.label}</span>
                <span style={{ color: "hsl(var(--text-muted))", fontSize: "0.82rem" }}>— {info.labelVi}</span>
                <span style={{ fontSize: "0.75rem", color: "hsl(var(--text-muted))", marginLeft: "auto" }}>
                  {levelLessons.length} bài
                </span>
              </div>

              {/* Lesson grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "0.75rem" }}>
                {levelLessons.map((lesson: any) => {
                  const typeInfo = TYPE_MAP[lesson.type] ?? { icon: "📖", label: lesson.type, color: "hsl(var(--primary))" };
                  return (
                    <Link
                      key={lesson.id}
                      href={`/lessons/${lesson.id}`}
                      className="glass card-hover"
                      style={{
                        borderRadius: "var(--radius-lg)", padding: "1.25rem",
                        textDecoration: "none", display: "flex",
                        alignItems: "flex-start", gap: "1rem",
                      }}
                    >
                      {/* Type icon */}
                      <div style={{
                        width: "44px", height: "44px", borderRadius: "12px",
                        background: `${typeInfo.color}22`,
                        display: "grid", placeItems: "center",
                        fontSize: "1.3rem", flexShrink: 0,
                      }}>
                        {typeInfo.icon}
                      </div>

                      {/* Text */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: "0.9rem", marginBottom: "0.2rem" }}>
                          {lesson.titleEn}
                        </div>
                        <div style={{ fontSize: "0.78rem", color: "hsl(var(--text-muted))", marginBottom: "0.625rem" }}>
                          {lesson.titleVi}
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                          <span style={{ fontSize: "0.72rem", color: "hsl(var(--text-muted))", display: "flex", alignItems: "center", gap: "0.2rem" }}>
                            <Clock size={11} /> {lesson.durationMin} phút
                          </span>
                          <span style={{ fontSize: "0.72rem", color: "hsl(var(--level-b1))", display: "flex", alignItems: "center", gap: "0.2rem", fontWeight: 600 }}>
                            <Star size={11} /> +{lesson.xpReward} XP
                          </span>
                          <span style={{ fontSize: "0.7rem", color: typeInfo.color, fontWeight: 500 }}>
                            {typeInfo.label}
                          </span>
                        </div>
                      </div>

                      <ChevronRight size={16} style={{ color: "hsl(var(--text-muted))", flexShrink: 0, marginTop: "0.25rem" }} />
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
}
