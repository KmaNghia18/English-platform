"use client";

import { useState, useEffect, useCallback } from "react";
import { Navbar } from "@/components/Navbar";
import {
  RotateCcw, ThumbsUp, ThumbsDown, Minus, Star,
  Brain, ChevronRight, Trophy, Zap, CheckCircle, Layers
} from "lucide-react";

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
type Level = typeof LEVELS[number];

const LEVEL_COLORS: Record<Level, { badge: string; color: string; bg: string }> = {
  A1: { badge: "badge-a1", color: "hsl(var(--level-a1))", bg: "hsl(var(--level-a1) / 0.12)" },
  A2: { badge: "badge-a2", color: "hsl(var(--level-a2))", bg: "hsl(var(--level-a2) / 0.12)" },
  B1: { badge: "badge-b1", color: "hsl(var(--level-b1))", bg: "hsl(var(--level-b1) / 0.12)" },
  B2: { badge: "badge-b2", color: "hsl(var(--level-b2))", bg: "hsl(var(--level-b2) / 0.12)" },
  C1: { badge: "badge-c1", color: "hsl(var(--level-c1))", bg: "hsl(var(--level-c1) / 0.12)" },
  C2: { badge: "badge-c2", color: "hsl(var(--level-c2))", bg: "hsl(var(--level-c2) / 0.12)" },
};

const QUALITY_BUTTONS = [
  { quality: 0, label: "Quên", labelEn: "Forgot", icon: ThumbsDown, color: "hsl(var(--error))", bg: "hsl(var(--error) / 0.1)", border: "hsl(var(--error) / 0.3)" },
  { quality: 2, label: "Khó", labelEn: "Hard", icon: Minus, color: "hsl(var(--level-b2))", bg: "hsl(var(--level-b2) / 0.1)", border: "hsl(var(--level-b2) / 0.3)" },
  { quality: 4, label: "Tốt", labelEn: "Good", icon: ThumbsUp, color: "hsl(var(--accent))", bg: "hsl(var(--accent) / 0.1)", border: "hsl(var(--accent) / 0.3)" },
  { quality: 5, label: "Dễ", labelEn: "Easy", icon: Star, color: "hsl(var(--level-a1))", bg: "hsl(var(--level-a1) / 0.1)", border: "hsl(var(--level-a1) / 0.3)" },
];

interface VocabCard {
  id: string;
  word: string;
  meaning: string;
  example: string;
  exampleVi: string;
  phonetic?: string;
  partOfSpeech?: string;
  level: string;
}

export default function FlashcardsPage() {
  // Read user from cookies
  const getCookie = (name: string) => {
    if (typeof document === "undefined") return undefined;
    return document.cookie.split("; ").find((r) => r.startsWith(name + "="))?.split("=")[1];
  };
  const userName = decodeURIComponent(getCookie("user_name") ?? "") || undefined;
  const userLevelCookie = getCookie("user_level") || "A1";
  const navUser = userName ? { name: userName, email: "", currentLevel: userLevelCookie } : null;

  // State
  const [selectedLevel, setSelectedLevel] = useState<Level>((userLevelCookie as Level) || "A1");
  const [cards, setCards] = useState<VocabCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [session, setSession] = useState({ reviewed: 0, correct: 0, xpEarned: 0 });
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);
  const [levelCounts, setLevelCounts] = useState<Record<string, number>>({});

  // Fetch vocab counts per level on mount
  useEffect(() => {
    fetch("/api/vocabulary?limit=1")
      .then((r) => r.json())
      .then((d) => { if (d.ok && d.stats) setLevelCounts(d.stats); })
      .catch(() => {});
  }, []);

  // Load cards for selected level
  const loadCards = useCallback(async (level: Level) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/vocabulary?level=${level}&limit=20`);
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Lỗi tải dữ liệu");

      const mapped: VocabCard[] = (data.data || []).map((v: any) => ({
        id: v.id,
        word: v.word,
        meaning: v.meaningVi || v.meaning || "(chưa có nghĩa)",
        example: v.exampleEn || "",
        exampleVi: v.exampleVi || "",
        phonetic: v.phonetic || "",
        partOfSpeech: v.partOfSpeech || "",
        level: v.level?.code || level,
      }));

      // Shuffle cards
      const shuffled = mapped.sort(() => Math.random() - 0.5);
      setCards(shuffled);
      setCurrentIdx(0);
      setFlipped(false);
      setSession({ reviewed: 0, correct: 0, xpEarned: 0 });
      setDone(false);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleStartSession = () => {
    loadCards(selectedLevel).then(() => setStarted(true));
  };

  const handleLevelChange = (level: Level) => {
    setSelectedLevel(level);
    setStarted(false);
    setDone(false);
  };

  const handleFlip = () => setFlipped((f) => !f);

  const handleQuality = (quality: number) => {
    const isCorrect = quality >= 3;
    setSession((s) => ({
      reviewed: s.reviewed + 1,
      correct: isCorrect ? s.correct + 1 : s.correct,
      xpEarned: s.xpEarned + (isCorrect ? 3 : 0),
    }));
    if (currentIdx + 1 >= cards.length) {
      setDone(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setFlipped(false);
    }
  };

  const restart = () => {
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentIdx(0);
    setFlipped(false);
    setSession({ reviewed: 0, correct: 0, xpEarned: 0 });
    setDone(false);
  };

  const currentCard = cards[currentIdx];
  const progress = cards.length > 0 ? Math.round((session.reviewed / cards.length) * 100) : 0;
  const lc = LEVEL_COLORS[selectedLevel] || LEVEL_COLORS.A1;

  // ─── DONE SCREEN ────────────────────────────────────────────
  if (done) {
    const accuracy = session.reviewed > 0 ? Math.round((session.correct / session.reviewed) * 100) : 0;
    return (
      <div style={{ minHeight: "100vh" }}>
        <Navbar user={navUser} />
        <div style={{ maxWidth: "520px", margin: "4rem auto", padding: "0 1.5rem", textAlign: "center" }}>
          <div className="glass" style={{ borderRadius: "var(--radius-xl)", padding: "3rem 2rem" }}>
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🎉</div>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.25rem" }}>Phiên ôn tập hoàn thành!</h2>
            <p style={{ color: "hsl(var(--text-muted))", marginBottom: "2rem" }}>
              Cấp độ <span style={{ color: lc.color, fontWeight: 700 }}>{selectedLevel}</span> — Tuyệt vời! Hãy tiếp tục duy trì đà học.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", marginBottom: "2rem" }}>
              {[
                { icon: "✅", label: "Đã ôn", value: session.reviewed },
                { icon: "🎯", label: "Chính xác", value: `${accuracy}%` },
                { icon: "⚡", label: "XP kiếm được", value: `+${session.xpEarned}` },
              ].map(({ icon, label, value }) => (
                <div key={label} className="glass" style={{ borderRadius: "var(--radius)", padding: "1rem" }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: "0.3rem" }}>{icon}</div>
                  <div style={{ fontSize: "1.25rem", fontWeight: 800 }}>{value}</div>
                  <div style={{ fontSize: "0.72rem", color: "hsl(var(--text-muted))" }}>{label}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn-primary" onClick={restart} style={{ padding: "0.625rem 1.5rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <RotateCcw size={15} /> Học lại
              </button>
              <button className="btn-ghost" onClick={() => { setStarted(false); setDone(false); }} style={{ padding: "0.625rem 1.5rem" }}>
                Chọn cấp độ khác
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─── LEVEL SELECTION SCREEN ─────────────────────────────────
  if (!started) {
    return (
      <div style={{ minHeight: "100vh" }}>
        <Navbar user={navUser} />
        <div style={{ maxWidth: "680px", margin: "0 auto", padding: "2.5rem 1.5rem" }}>

          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>🧠</div>
            <h1 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: "0.5rem" }}>Thẻ Ghi Nhớ</h1>
            <p style={{ color: "hsl(var(--text-muted))", fontSize: "0.92rem" }}>
              Chọn cấp độ để bắt đầu ôn từ vựng theo phương pháp SRS
            </p>
          </div>

          {/* Level grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "2rem" }}>
            {LEVELS.map((lvl) => {
              const c = LEVEL_COLORS[lvl];
              const count = levelCounts[lvl] || 0;
              const isSelected = selectedLevel === lvl;
              return (
                <button
                  key={lvl}
                  onClick={() => handleLevelChange(lvl)}
                  style={{
                    padding: "1.25rem 1rem",
                    borderRadius: "var(--radius-lg)",
                    border: `2px solid ${isSelected ? c.color : "hsl(var(--border))"}`,
                    background: isSelected ? c.bg : "hsl(var(--bg-card))",
                    cursor: "pointer",
                    transition: "all 0.18s",
                    textAlign: "center",
                    transform: isSelected ? "translateY(-2px)" : "none",
                    boxShadow: isSelected ? `0 6px 20px ${c.color}30` : "none",
                  }}
                >
                  <div
                    className={c.badge}
                    style={{ display: "inline-block", padding: "0.3rem 0.75rem", borderRadius: "9999px", fontSize: "1rem", fontWeight: 800, marginBottom: "0.5rem" }}
                  >
                    {lvl}
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))" }}>
                    {count > 0 ? `${count.toLocaleString()} từ` : "Đang cập nhật"}
                  </div>
                  {isSelected && (
                    <div style={{ marginTop: "0.4rem", fontSize: "0.72rem", color: c.color, fontWeight: 600 }}>
                      ✓ Đã chọn
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Info bar */}
          <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1rem 1.25rem", marginBottom: "1.5rem", display: "flex", gap: "1.5rem", flexWrap: "wrap", justifyContent: "center" }}>
            {[
              { icon: "🃏", label: "20 thẻ / phiên" },
              { icon: "🔀", label: "Xáo trộn ngẫu nhiên" },
              { icon: "⚡", label: "+3 XP / thẻ đúng" },
              { icon: "📊", label: "Theo dõi tiến độ" },
            ].map(({ icon, label }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.8rem", color: "hsl(var(--text-muted))" }}>
                <span>{icon}</span> {label}
              </div>
            ))}
          </div>

          {/* Start button */}
          {error && (
            <div style={{ padding: "0.75rem 1rem", borderRadius: "var(--radius)", background: "hsl(var(--error) / 0.1)", color: "hsl(var(--error))", marginBottom: "1rem", fontSize: "0.85rem" }}>
              ⚠️ {error}
            </div>
          )}

          <button
            className="btn-primary"
            onClick={handleStartSession}
            disabled={loading}
            style={{ width: "100%", padding: "1rem", fontSize: "1rem", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: "0.6rem" }}
          >
            {loading ? (
              <>⏳ Đang tải từ vựng {selectedLevel}...</>
            ) : (
              <><Layers size={18} /> Bắt đầu ôn {selectedLevel} — {levelCounts[selectedLevel] || 0} từ</>
            )}
          </button>
        </div>
      </div>
    );
  }

  // ─── NO CARDS FALLBACK ────────────────────────────────────────
  if (!loading && cards.length === 0) {
    return (
      <div style={{ minHeight: "100vh" }}>
        <Navbar user={navUser} />
        <div style={{ maxWidth: "520px", margin: "4rem auto", padding: "0 1.5rem", textAlign: "center" }}>
          <div className="glass" style={{ borderRadius: "var(--radius-xl)", padding: "3rem 2rem" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📭</div>
            <h2 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.5rem" }}>Chưa có từ vựng {selectedLevel}</h2>
            <p style={{ color: "hsl(var(--text-muted))", marginBottom: "1.5rem" }}>Cấp độ này chưa có từ vựng trong database.</p>
            <button className="btn-ghost" onClick={() => setStarted(false)} style={{ padding: "0.625rem 1.5rem" }}>
              ← Chọn cấp độ khác
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─── FLASHCARD SESSION ────────────────────────────────────────
  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar user={navUser} />

      <div style={{ maxWidth: "640px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem", flexWrap: "wrap", gap: "0.75rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <button
              onClick={() => setStarted(false)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "hsl(var(--text-muted))", fontSize: "0.8rem", padding: "0.25rem 0.5rem", borderRadius: "var(--radius)" }}
            >
              ← Đổi cấp
            </button>
            <span className={lc.badge} style={{ padding: "0.2rem 0.625rem", borderRadius: "9999px", fontSize: "0.75rem", fontWeight: 700 }}>
              {selectedLevel}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.8rem", color: "hsl(var(--text-muted))" }}>
              <Brain size={14} style={{ color: "hsl(var(--secondary))" }} />
              {cards.length - session.reviewed} thẻ còn
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.8rem", color: "hsl(var(--accent))" }}>
              <CheckCircle size={13} /> {session.correct}/{session.reviewed} đúng
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.8rem", color: "hsl(var(--level-b1))", fontWeight: 600 }}>
              <Zap size={13} /> +{session.xpEarned} XP
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ height: "6px", background: "hsl(var(--bg-hover))", borderRadius: "3px", overflow: "hidden", marginBottom: "1.75rem" }}>
          <div style={{ height: "100%", width: `${progress}%`, background: `linear-gradient(90deg, ${lc.color}, ${lc.color}aa)`, borderRadius: "3px", transition: "width 0.4s ease" }} />
        </div>

        {/* Card count */}
        <div style={{ textAlign: "center", fontSize: "0.78rem", color: "hsl(var(--text-muted))", marginBottom: "1rem" }}>
          {currentIdx + 1} / {cards.length}
        </div>

        {/* Flashcard */}
        {currentCard && (
          <div onClick={handleFlip} style={{ cursor: "pointer", marginBottom: "1.5rem", userSelect: "none", minHeight: "260px", position: "relative" }}>
            {!flipped ? (
              /* FRONT */
              <div
                className="glass"
                style={{
                  borderRadius: "var(--radius-xl)",
                  display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                  padding: "2.5rem 2rem", textAlign: "center", minHeight: "260px",
                  border: `1px solid ${lc.color}33`,
                  background: `linear-gradient(135deg, hsl(var(--bg-card)), ${lc.bg})`,
                  animation: "fadeInCard 0.22s ease",
                }}
              >
                <div style={{ marginBottom: "1.25rem" }}>
                  <span className={lc.badge} style={{ padding: "0.2rem 0.625rem", borderRadius: "9999px", fontSize: "0.72rem", fontWeight: 700 }}>
                    {currentCard.level}
                  </span>
                  {currentCard.partOfSpeech && (
                    <span style={{ marginLeft: "0.5rem", fontSize: "0.72rem", color: "hsl(var(--text-muted))", fontStyle: "italic" }}>
                      {currentCard.partOfSpeech}
                    </span>
                  )}
                </div>

                <div style={{ fontSize: "2.6rem", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "0.5rem" }}>
                  {currentCard.word}
                </div>

                {currentCard.phonetic && (
                  <div style={{ fontSize: "1rem", color: "hsl(var(--text-muted))", marginBottom: "0.75rem" }}>
                    {currentCard.phonetic}
                  </div>
                )}

                <div style={{ fontSize: "0.82rem", color: "hsl(var(--text-muted))" }}>
                  Nhấn để xem nghĩa 👆
                </div>
              </div>
            ) : (
              /* BACK */
              <div
                className="glass"
                style={{
                  borderRadius: "var(--radius-xl)",
                  display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                  padding: "2rem", textAlign: "center", minHeight: "260px",
                  border: `1px solid hsl(var(--accent) / 0.3)`,
                  background: `linear-gradient(135deg, hsl(var(--bg-card)), hsl(var(--accent) / 0.05))`,
                  animation: "fadeInCard 0.22s ease",
                }}
              >
                <div style={{ marginBottom: "1rem" }}>
                  <span className={lc.badge} style={{ padding: "0.2rem 0.625rem", borderRadius: "9999px", fontSize: "0.72rem", fontWeight: 700 }}>
                    {currentCard.level}
                  </span>
                </div>

                {/* Meaning */}
                <div style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "1rem", color: "hsl(var(--accent))" }}>
                  {currentCard.meaning}
                </div>

                {/* Example */}
                {currentCard.example && (
                  <div style={{ fontSize: "0.85rem", lineHeight: 1.7, maxWidth: "420px" }}>
                    <div style={{ fontStyle: "italic", color: "hsl(var(--text))", marginBottom: "0.25rem" }}>
                      "{currentCard.example}"
                    </div>
                    {currentCard.exampleVi && (
                      <div style={{ color: "hsl(var(--text-muted))", fontSize: "0.8rem" }}>
                        → {currentCard.exampleVi}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Rating / Show answer */}
        {flipped ? (
          <div>
            <p style={{ textAlign: "center", fontSize: "0.8rem", color: "hsl(var(--text-muted))", marginBottom: "0.875rem" }}>
              Bạn nhớ từ này tốt như thế nào?
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.625rem" }}>
              {QUALITY_BUTTONS.map(({ quality, label, labelEn, icon: Icon, color, bg, border }) => (
                <button
                  key={quality}
                  onClick={() => handleQuality(quality)}
                  style={{
                    padding: "0.75rem 0.5rem", borderRadius: "var(--radius)",
                    border: `1px solid ${border}`, background: bg, color,
                    cursor: "pointer", display: "flex", flexDirection: "column",
                    alignItems: "center", gap: "0.375rem", transition: "all 0.15s",
                    fontWeight: 600, fontSize: "0.78rem",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 12px ${border}`; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.boxShadow = ""; }}
                >
                  <Icon size={18} />
                  {label}
                  <span style={{ fontSize: "0.65rem", opacity: 0.7 }}>{labelEn}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ textAlign: "center" }}>
            <button onClick={handleFlip} className="btn-ghost" style={{ padding: "0.75rem 2rem" }}>
              Xem đáp án <ChevronRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
