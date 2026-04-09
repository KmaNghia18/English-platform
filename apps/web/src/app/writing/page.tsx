"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import {
  CheckCircle, XCircle, AlertCircle, Sparkles,
  Loader2, RotateCcw, BookOpen, Lightbulb, Star,
  ChevronRight, PenLine, Copy, Check,
} from "lucide-react";

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
type Level = typeof LEVELS[number];

const LEVEL_META: Record<Level, { color: string; badge: string; label: string }> = {
  A1: { color: "hsl(var(--level-a1))", badge: "badge-a1", label: "Beginner" },
  A2: { color: "hsl(var(--level-a2))", badge: "badge-a2", label: "Elementary" },
  B1: { color: "hsl(var(--level-b1))", badge: "badge-b1", label: "Intermediate" },
  B2: { color: "hsl(var(--level-b2))", badge: "badge-b2", label: "Upper-Intermediate" },
  C1: { color: "hsl(var(--level-c1))", badge: "badge-c1", label: "Advanced" },
  C2: { color: "hsl(var(--level-c2))", badge: "badge-c2", label: "Mastery" },
};

const TOPICS_BY_LEVEL: Record<Level, { title: string; prompt: string }[]> = {
  A1: [
    { title: "Giới thiệu bản thân", prompt: "Write about yourself: your name, age, where you live, and your family." },
    { title: "Màu yêu thích", prompt: "Write about your favourite colour and why you like it." },
    { title: "Thú cưng", prompt: "Do you have a pet? Write about your pet or a pet you want." },
    { title: "Đồ ăn yêu thích", prompt: "Write about your favourite food and when you eat it." },
  ],
  A2: [
    { title: "Cuối tuần của tôi", prompt: "Describe what you did last weekend. Use past tense." },
    { title: "Kỳ nghỉ hè", prompt: "Write about your last summer holiday or a holiday you want to take." },
    { title: "Tả bạn thân", prompt: "Describe your best friend — what do they look like and what do they like to do?" },
    { title: "Nhà tôi", prompt: "Describe your home. Write about the rooms and your favourite place in the house." },
  ],
  B1: [
    { title: "Mạng xã hội", prompt: "What are the advantages and disadvantages of social media? Write your opinion." },
    { title: "Công việc mơ ước", prompt: "Describe your dream job and explain why you want it." },
    { title: "Bảo vệ môi trường", prompt: "What can we do to help protect the environment? Give 3 suggestions." },
    { title: "Thành phố vs Nông thôn", prompt: "Is it better to live in a city or the countryside? Give reasons for your opinion." },
  ],
  B2: [
    { title: "Trí tuệ nhân tạo", prompt: "How will artificial intelligence change our lives in the next 20 years? Discuss benefits and risks." },
    { title: "Du học nước ngoài", prompt: "What are the benefits and challenges of studying abroad? Should more Vietnamese students study overseas?" },
    { title: "Làm việc từ xa", prompt: "Discuss the pros and cons of remote work. Do you think it should become the new norm?" },
    { title: "Văn hoá tiêu dùng", prompt: "Has consumerism become too extreme in modern society? Write a balanced argument." },
  ],
  C1: [
    { title: "Biến đổi khí hậu", prompt: "Critically evaluate the effectiveness of international agreements in addressing climate change. What alternative approaches should be considered?" },
    { title: "Bất bình đẳng giáo dục", prompt: "Analyze the systemic factors contributing to educational inequality and propose evidence-based solutions." },
    { title: "Đạo đức công nghệ", prompt: "To what extent should technology companies be held accountable for the societal impact of their platforms?" },
    { title: "Toàn cầu hóa", prompt: "Critically assess the claim that globalisation has done more harm than good to developing nations." },
  ],
  C2: [
    { title: "Tự do ngôn luận", prompt: "In a post-truth era, how should democracies balance free speech with the need to combat misinformation? Present a nuanced, evidence-based argument." },
    { title: "Triết học về ý thức", prompt: "Critically engage with the 'hard problem of consciousness'. To what extent do current scientific frameworks adequately address subjective experience?" },
    { title: "Quyền lực và năng lực", prompt: "Analyze the paradox that positions of power often attract individuals least suited to hold them. What structural reforms might address this?" },
    { title: "Nghệ thuật và AI", prompt: "Does AI-generated art represent a genuine creative act or a sophisticated form of imitation? Construct a rigorous philosophical argument." },
  ],
};

const ERROR_TYPE_COLORS: Record<string, { bg: string; text: string; border: string; icon: React.ReactNode }> = {
  Grammar:     { bg: "hsl(var(--error) / 0.1)",   text: "hsl(var(--error))",   border: "hsl(var(--error) / 0.3)",   icon: <XCircle size={13} /> },
  Spelling:    { bg: "hsl(25 100% 60% / 0.12)",    text: "hsl(25 100% 60%)",    border: "hsl(25 100% 60% / 0.3)",    icon: <AlertCircle size={13} /> },
  Vocabulary:  { bg: "hsl(var(--primary) / 0.1)",  text: "hsl(var(--primary))", border: "hsl(var(--primary) / 0.3)", icon: <BookOpen size={13} /> },
  Punctuation: { bg: "hsl(var(--warning) / 0.1)",  text: "hsl(var(--warning))", border: "hsl(var(--warning) / 0.3)", icon: <AlertCircle size={13} /> },
  Style:       { bg: "hsl(var(--accent) / 0.1)",   text: "hsl(var(--accent))",  border: "hsl(var(--accent) / 0.3)",  icon: <Sparkles size={13} /> },
};

interface WriteError {
  original: string;
  correction: string;
  type: string;
  explanationVi: string;
}

interface WriteResult {
  score: number;
  correctedText: string;
  errors: WriteError[];
  overallFeedbackVi: string;
  strengths: string[];
  tips: string[];
}

// ── Highlight helpers ─────────────────────────────────────────────
function highlightErrors(text: string, errorWords: string[]): React.ReactNode {
  if (!errorWords.length) return text;
  // Sort by length descending to match longer phrases first
  const sorted = [...new Set(errorWords)].sort((a, b) => b.length - a.length);
  const pattern = sorted.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  if (!pattern) return text;
  const regex = new RegExp(`(${pattern})`, "gi");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} style={{
            background: "hsl(var(--error) / 0.2)",
            color: "hsl(var(--error))",
            textDecoration: "line-through",
            borderRadius: "3px",
            padding: "0 2px",
          }}>{part}</mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

function highlightCorrections(text: string, corrections: string[]): React.ReactNode {
  if (!corrections.length) return text;
  const sorted = [...new Set(corrections)].sort((a, b) => b.length - a.length);
  const pattern = sorted.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  if (!pattern) return text;
  const regex = new RegExp(`(${pattern})`, "gi");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} style={{
            background: "hsl(var(--accent) / 0.22)",
            color: "hsl(var(--accent))",
            fontWeight: 700,
            borderRadius: "3px",
            padding: "0 2px",
          }}>{part}</mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export default function WritingPage() {

  const getCookie = (n: string) =>
    typeof document !== "undefined"
      ? decodeURIComponent(document.cookie.split("; ").find(r => r.startsWith(n + "="))?.split("=")[1] ?? "")
      : "";
  const cookieLevel = (getCookie("user_level") || "A1") as Level;
  const userName = getCookie("user_name") || undefined;
  const navUser = userName ? { name: userName, email: "", currentLevel: cookieLevel } : null;

  const [level, setLevel]           = useState<Level>(cookieLevel);
  const [selectedTopic, setTopic]   = useState<{ title: string; prompt: string } | null>(null);
  const [text, setText]             = useState("");
  const [loading, setLoading]       = useState(false);
  const [result, setResult]         = useState<WriteResult | null>(null);
  const [error, setError]           = useState("");
  const [copied, setCopied]         = useState(false);

  const lm = LEVEL_META[level];
  const topics = TOPICS_BY_LEVEL[level];
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  const checkWriting = async () => {
    if (!text.trim() || text.trim().split(/\s+/).length < 5) {
      setError("Hãy viết ít nhất 5 từ trước khi kiểm tra.");
      return;
    }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/writing-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, level, topic: selectedTopic?.title }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      setResult(data.result);
    } catch (e: any) {
      setError(e.message ?? "Đã có lỗi xảy ra. Thử lại nhé!");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setResult(null); setText(""); setTopic(null); setError(""); };

  const copyText = (t: string) => {
    navigator.clipboard.writeText(t);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const scoreColor = (s: number) =>
    s >= 8 ? "hsl(var(--level-a1))" : s >= 6 ? "hsl(var(--level-b1))" : s >= 4 ? "hsl(var(--level-b2))" : "hsl(var(--error))";

  const minWords: Record<Level, number> = { A1: 20, A2: 40, B1: 80, B2: 150, C1: 200, C2: 250 };

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar user={navUser} />
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ fontSize: "2.75rem", marginBottom: "0.75rem" }}>✍️</div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.4rem" }}>
            Luyện Viết Tiếng Anh
          </h1>
          <p style={{ color: "hsl(var(--text-muted))", fontSize: "0.88rem" }}>
            AI kiểm tra lỗi, sửa văn và giải thích từng lỗi bằng tiếng Việt
          </p>
        </div>

        {/* Level selector */}
        <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.125rem 1.5rem", marginBottom: "1.25rem" }}>
          <div style={{ fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.625rem", color: "hsl(var(--text-muted))" }}>
            📊 Cấp độ của bạn:
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "0.4rem" }}>
            {LEVELS.map(lvl => {
              const m = LEVEL_META[lvl];
              const sel = level === lvl;
              return (
                <button key={lvl} onClick={() => { setLevel(lvl); setTopic(null); setResult(null); }}
                  style={{
                    padding: "0.4rem 0.25rem",
                    borderRadius: "var(--radius-sm)",
                    border: `2px solid ${sel ? m.color : "hsl(var(--border))"}`,
                    background: sel ? `${m.color}18` : "transparent",
                    cursor: "pointer", transition: "all 0.15s",
                  }}>
                  <span className={m.badge} style={{ display: "block", padding: "0.15rem 0", borderRadius: "4px", fontSize: "0.78rem", fontWeight: 800 }}>{lvl}</span>
                  <div style={{ fontSize: "0.58rem", color: "hsl(var(--text-muted))", marginTop: "0.2rem" }}>{m.label.split("-")[0]}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Topic picker */}
        <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.125rem 1.5rem", marginBottom: "1.25rem" }}>
          <div style={{ fontSize: "0.8rem", fontWeight: 700, marginBottom: "0.625rem", color: "hsl(var(--text-muted))" }}>
            💡 Gợi ý chủ đề ({level}):
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0.5rem", marginBottom: "0.75rem" }}>
            {topics.map(t => (
              <button key={t.title} onClick={() => setTopic(selectedTopic?.title === t.title ? null : t)}
                style={{
                  padding: "0.6rem 0.875rem",
                  borderRadius: "var(--radius)",
                  border: `1.5px solid ${selectedTopic?.title === t.title ? lm.color : "hsl(var(--border))"}`,
                  background: selectedTopic?.title === t.title ? `${lm.color}18` : "hsl(var(--bg-card))",
                  cursor: "pointer", textAlign: "left", transition: "all 0.15s",
                  fontSize: "0.8rem", fontWeight: 600,
                  color: selectedTopic?.title === t.title ? lm.color : "hsl(var(--text))",
                }}>
                {selectedTopic?.title === t.title ? "✓ " : ""}{t.title}
              </button>
            ))}
          </div>
          {selectedTopic && (
            <div style={{ fontSize: "0.78rem", color: "hsl(var(--text-muted))", padding: "0.625rem 0.875rem", background: "hsl(var(--bg-hover))", borderRadius: "var(--radius-sm)", lineHeight: 1.6 }}>
              📌 <strong>Đề bài:</strong> {selectedTopic.prompt}
            </div>
          )}
          {!selectedTopic && (
            <div style={{ fontSize: "0.75rem", color: "hsl(var(--text-dim))" }}>
              Hoặc viết tự do về chủ đề bất kỳ — không cần chọn đề bài.
            </div>
          )}
        </div>

        {/* Writing area */}
        {!result && (
          <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.25rem 1.5rem", marginBottom: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "hsl(var(--text-muted))", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <PenLine size={14} /> Viết của bạn:
              </div>
              <div style={{ fontSize: "0.72rem", color: wordCount >= minWords[level] ? "hsl(var(--accent))" : "hsl(var(--text-muted))" }}>
                {wordCount} / {minWords[level]}+ từ
              </div>
            </div>
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder={selectedTopic
                ? `Viết về: "${selectedTopic.title}"\n\n${selectedTopic.prompt}\n\n(Ít nhất ${minWords[level]} từ)`
                : `Viết tiếng Anh của bạn ở đây...\n\nGợi ý: Ít nhất ${minWords[level]} từ để có phân tích chi tiết.`}
              className="input-field scrollbar-thin"
              style={{ width: "100%", minHeight: "220px", resize: "vertical", fontSize: "0.92rem", lineHeight: 1.7, fontFamily: "inherit" }}
            />
            {error && (
              <div style={{ marginTop: "0.625rem", fontSize: "0.8rem", color: "hsl(var(--error))", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <XCircle size={14} /> {error}
              </div>
            )}
            <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem", alignItems: "center" }}>
              <button
                onClick={checkWriting}
                disabled={loading || !text.trim()}
                className="btn-primary"
                style={{ flex: 1, justifyContent: "center", padding: "0.875rem", fontSize: "0.95rem" }}
              >
                {loading
                  ? <><Loader2 size={17} style={{ animation: "spin 1s linear infinite" }} /> AI đang chấm bài...</>
                  : <><Sparkles size={17} /> Kiểm tra & Chấm bài</>}
              </button>
              {text && (
                <button onClick={() => setText("")} className="btn-ghost" style={{ padding: "0.875rem 1rem" }}>
                  <RotateCcw size={15} />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Results */}
        {result && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

            {/* Score card */}
            <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.5rem", display: "flex", gap: "1.5rem", alignItems: "center" }}>
              <div style={{ textAlign: "center", flexShrink: 0 }}>
                <div style={{
                  width: "80px", height: "80px", borderRadius: "50%",
                  border: `4px solid ${scoreColor(result.score)}`,
                  display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                  boxShadow: `0 0 24px ${scoreColor(result.score)}40`,
                }}>
                  <div style={{ fontSize: "1.6rem", fontWeight: 900, color: scoreColor(result.score), lineHeight: 1 }}>{result.score}</div>
                  <div style={{ fontSize: "0.6rem", color: "hsl(var(--text-muted))" }}>/10</div>
                </div>
                <div style={{ fontSize: "0.7rem", marginTop: "0.375rem", color: "hsl(var(--text-muted))" }}>
                  {result.score >= 8 ? "Xuất sắc 🏆" : result.score >= 6 ? "Tốt 👍" : result.score >= 4 ? "Cần cải thiện 📚" : "Cần luyện thêm 💪"}
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <span className={lm.badge} style={{ padding: "0.15rem 0.5rem", borderRadius: "9999px", fontSize: "0.7rem", fontWeight: 800 }}>{level}</span>
                  <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "hsl(var(--text))" }}>Nhận xét tổng quan</span>
                </div>
                <p style={{ fontSize: "0.84rem", color: "hsl(var(--text-muted))", lineHeight: 1.65 }}>{result.overallFeedbackVi}</p>
              </div>
            </div>

            {/* Stats row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem" }}>
              {[
                { label: "Lỗi tìm thấy", value: result.errors.length, icon: <XCircle size={15} />, color: result.errors.length === 0 ? "hsl(var(--accent))" : "hsl(var(--error))" },
                { label: "Điểm mạnh", value: result.strengths.length, icon: <Star size={15} />, color: "hsl(var(--level-b1))" },
                { label: "Mẹo cải thiện", value: result.tips.length, icon: <Lightbulb size={15} />, color: "hsl(var(--primary))" },
              ].map(({ label, value, icon, color }) => (
                <div key={label} className="glass" style={{ borderRadius: "var(--radius)", padding: "0.875rem", textAlign: "center" }}>
                  <div style={{ color, display: "flex", justifyContent: "center", marginBottom: "0.25rem" }}>{icon}</div>
                  <div style={{ fontSize: "1.4rem", fontWeight: 800, color }}>{value}</div>
                  <div style={{ fontSize: "0.7rem", color: "hsl(var(--text-muted))" }}>{label}</div>
                </div>
              ))}
            </div>

            {/* Side-by-side comparison */}
            <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.25rem 1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <div style={{ fontWeight: 700, fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  <CheckCircle size={15} style={{ color: "hsl(var(--accent))" }} />
                  So sánh bản gốc &amp; bản đã sửa
                </div>
                <button onClick={() => copyText(result.correctedText)}
                  style={{ background: "none", border: "1px solid hsl(var(--border))", borderRadius: "var(--radius-sm)", cursor: "pointer", fontSize: "0.72rem", padding: "0.25rem 0.625rem", color: "hsl(var(--text-muted))", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                  {copied ? <><Check size={12} /> Đã sao chép</> : <><Copy size={12} /> Sao chép bản sửa</>}
                </button>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.875rem" }}>
                {/* Original */}
                <div>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "hsl(var(--error))", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                    <XCircle size={12} /> BẢN GỐC (của bạn)
                  </div>
                  <div style={{
                    fontSize: "0.875rem", lineHeight: 1.8,
                    background: "hsl(var(--error) / 0.06)",
                    border: "1px solid hsl(var(--error) / 0.2)",
                    borderRadius: "var(--radius)",
                    padding: "0.875rem 1rem",
                    whiteSpace: "pre-wrap",
                    minHeight: "120px",
                    color: "hsl(var(--text-muted))",
                  }}>
                    {/* Highlight error words */}
                    {highlightErrors(text, result.errors.map(e => e.original))}
                  </div>
                </div>

                {/* Corrected */}
                <div>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "hsl(var(--accent))", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                    <CheckCircle size={12} /> BẢN ĐÃ SỬA (AI)
                  </div>
                  <div style={{
                    fontSize: "0.875rem", lineHeight: 1.8,
                    background: "hsl(var(--accent) / 0.06)",
                    border: "1px solid hsl(var(--accent) / 0.2)",
                    borderRadius: "var(--radius)",
                    padding: "0.875rem 1rem",
                    whiteSpace: "pre-wrap",
                    minHeight: "120px",
                    color: "hsl(var(--text))",
                  }}>
                    {/* Highlight corrected words */}
                    {highlightCorrections(result.correctedText, result.errors.map(e => e.correction))}
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div style={{ display: "flex", gap: "1.25rem", marginTop: "0.75rem", fontSize: "0.7rem", color: "hsl(var(--text-dim))" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                  <span style={{ background: "hsl(var(--error) / 0.25)", padding: "0 4px", borderRadius: "3px", textDecoration: "line-through" }}>từ sai</span> = lỗi
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                  <span style={{ background: "hsl(var(--accent) / 0.25)", padding: "0 4px", borderRadius: "3px", fontWeight: 700 }}>từ đúng</span> = đã sửa
                </span>
              </div>
            </div>


            {/* Error list */}
            {result.errors.length > 0 && (
              <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.25rem 1.5rem" }}>
                <div style={{ fontWeight: 700, fontSize: "0.85rem", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  <XCircle size={15} style={{ color: "hsl(var(--error))" }} /> Chi tiết lỗi ({result.errors.length})
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                  {result.errors.map((err, i) => {
                    const tc = ERROR_TYPE_COLORS[err.type] || ERROR_TYPE_COLORS.Grammar;
                    return (
                      <div key={i} style={{ borderRadius: "var(--radius)", border: `1px solid ${tc.border}`, overflow: "hidden" }}>
                        <div style={{ background: tc.bg, padding: "0.5rem 0.875rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                          <span style={{ color: tc.text, display: "flex", alignItems: "center" }}>{tc.icon}</span>
                          <span style={{ fontSize: "0.72rem", fontWeight: 700, color: tc.text }}>{err.type}</span>
                          <span style={{ fontSize: "0.8rem", marginLeft: "auto", color: "hsl(var(--text))" }}>
                            <span style={{ textDecoration: "line-through", color: "hsl(var(--text-muted))", marginRight: "0.5rem" }}>{err.original}</span>
                            <ChevronRight size={12} style={{ display: "inline", verticalAlign: "middle" }} />
                            <span style={{ color: tc.text, fontWeight: 700, marginLeft: "0.5rem" }}>{err.correction}</span>
                          </span>
                        </div>
                        <div style={{ padding: "0.5rem 0.875rem", fontSize: "0.78rem", color: "hsl(var(--text-muted))", lineHeight: 1.55 }}>
                          💬 {err.explanationVi}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {result.errors.length === 0 && (
              <div style={{ borderRadius: "var(--radius-lg)", padding: "1.125rem 1.5rem", background: "hsl(var(--accent) / 0.1)", border: "1px solid hsl(var(--accent) / 0.3)", textAlign: "center" }}>
                <div style={{ fontSize: "1.5rem", marginBottom: "0.25rem" }}>🎉</div>
                <div style={{ fontWeight: 700, color: "hsl(var(--accent))" }}>Không có lỗi!</div>
                <div style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))" }}>Bài viết của bạn rất tốt ở cấp độ {level}!</div>
              </div>
            )}

            {/* Strengths & Tips */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.875rem" }}>
              {result.strengths.length > 0 && (
                <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.125rem 1.25rem" }}>
                  <div style={{ fontWeight: 700, fontSize: "0.82rem", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.4rem", color: "hsl(var(--level-b1))" }}>
                    <Star size={14} /> Điểm mạnh
                  </div>
                  {result.strengths.map((s, i) => (
                    <div key={i} style={{ fontSize: "0.78rem", color: "hsl(var(--text-muted))", display: "flex", gap: "0.4rem", marginBottom: "0.375rem", lineHeight: 1.5 }}>
                      <span style={{ color: "hsl(var(--accent))", flexShrink: 0 }}>✓</span> {s}
                    </div>
                  ))}
                </div>
              )}
              {result.tips.length > 0 && (
                <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.125rem 1.25rem" }}>
                  <div style={{ fontWeight: 700, fontSize: "0.82rem", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.4rem", color: "hsl(var(--primary))" }}>
                    <Lightbulb size={14} /> Mẹo cải thiện
                  </div>
                  {result.tips.map((t, i) => (
                    <div key={i} style={{ fontSize: "0.78rem", color: "hsl(var(--text-muted))", display: "flex", gap: "0.4rem", marginBottom: "0.375rem", lineHeight: 1.5 }}>
                      <span style={{ color: "hsl(var(--primary))", flexShrink: 0 }}>→</span> {t}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", paddingBottom: "1rem" }}>
              <button onClick={reset} className="btn-primary" style={{ padding: "0.75rem 2rem", fontSize: "0.9rem" }}>
                <PenLine size={16} /> Viết bài mới
              </button>
              <button onClick={() => { setResult(null); }} className="btn-ghost" style={{ padding: "0.75rem 2rem" }}>
                <RotateCcw size={15} /> Sửa lại bài này
              </button>
            </div>
          </div>
        )}
      </div>
      <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
    </div>
  );
}
