"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { ArrowRight, CheckCircle, XCircle, Clock, Target, Star, RotateCcw, ChevronRight } from "lucide-react";

const PLACEMENT_QUESTIONS = [
  // A1 Level (1-5)
  {
    id: "p1", level: "A1", type: "vocab",
    question: "What is the meaning of 'happy'?",
    options: ["Buồn", "Vui vẻ", "Mệt mỏi", "Tức giận"],
    answer: 1,
  },
  {
    id: "p2", level: "A1", type: "grammar",
    question: "Choose the correct sentence:",
    options: ["She go to school.", "She goes to school.", "She going to school.", "She goed to school."],
    answer: 1,
  },
  {
    id: "p3", level: "A1", type: "grammar",
    question: "'I ___ a student.' Fill in the blank:",
    options: ["is", "are", "am", "be"],
    answer: 2,
  },
  // A2 Level (4-7)
  {
    id: "p4", level: "A2", type: "grammar",
    question: "Complete: 'Yesterday, I ___ (go) to the market.'",
    options: ["go", "goes", "went", "going"],
    answer: 2,
  },
  {
    id: "p5", level: "A2", type: "vocab",
    question: "What does 'commute' mean?",
    options: ["Nấu ăn", "Đi lại (nhà-nơi làm)", "Mua sắm", "Đọc sách"],
    answer: 1,
  },
  {
    id: "p6", level: "A2", type: "grammar",
    question: "Which is correct?",
    options: ["I have never been to France before.", "I never have been to France.", "I have been never to France.", "Never I have been to France."],
    answer: 0,
  },
  // B1 Level (7-10)
  {
    id: "p7", level: "B1", type: "grammar",
    question: "She ___ in London for 5 years. (She still lives there)",
    options: ["lived", "has lived", "is living", "lives"],
    answer: 1,
  },
  {
    id: "p8", level: "B1", type: "vocab",
    question: "Which word means 'not clear, can be understood in more than one way'?",
    options: ["Significant", "Efficient", "Ambiguous", "Coherent"],
    answer: 2,
  },
  {
    id: "p9", level: "B1", type: "grammar",
    question: "If I ___ more time, I would learn the piano.",
    options: ["have", "had", "will have", "having"],
    answer: 1,
  },
  // B2 Level (10-13)
  {
    id: "p10", level: "B2", type: "grammar",
    question: "The report ___ by the team before the deadline.",
    options: ["was completed", "completed", "has completing", "were completing"],
    answer: 0,
  },
  {
    id: "p11", level: "B2", type: "vocab",
    question: "Choose the word closest in meaning to 'pragmatic':",
    options: ["Idealistic", "Practical", "Theoretical", "Abstract"],
    answer: 1,
  },
  {
    id: "p12", level: "B2", type: "grammar",
    question: "Despite ___ hard, he failed the exam.",
    options: ["studying", "study", "studied", "to study"],
    answer: 0,
  },
  // C1 Level (13-15)
  {
    id: "p13", level: "C1", type: "vocab",
    question: "The politician's speech was deliberately ___; it meant different things to different audiences.",
    options: ["eloquent", "coherent", "pragmatic", "ambiguous"],
    answer: 3,
  },
  {
    id: "p14", level: "C1", type: "grammar",
    question: "Had I known about the problem, I ___ sooner.",
    options: ["would have acted", "will act", "would act", "had acted"],
    answer: 0,
  },
  {
    id: "p15", level: "C1", type: "vocab",
    question: "The findings of the study ___ previous research, confirming the hypothesis.",
    options: ["contradicted", "corroborated", "fabricated", "undermined"],
    answer: 1,
  },
];

const LEVEL_RESULT: Record<string, { label: string; vi: string; desc: string; color: string; badge: string }> = {
  A1: { label: "A1 — Beginner", vi: "Sơ cấp", desc: "Bạn hiểu các từ và cụm từ rất cơ bản. Hãy bắt đầu từ nền tảng!", color: "hsl(var(--level-a1))", badge: "badge-a1" },
  A2: { label: "A2 — Elementary", vi: "Tiền trung cấp", desc: "Bạn có thể giao tiếp trong tình huống đơn giản quen thuộc.", color: "hsl(var(--level-a2))", badge: "badge-a2" },
  B1: { label: "B1 — Intermediate", vi: "Trung cấp", desc: "Bạn có thể hiểu các điểm chính trong hội thoại thông thường.", color: "hsl(var(--level-b1))", badge: "badge-b1" },
  B2: { label: "B2 — Upper-Intermediate", vi: "Trung cao cấp", desc: "Bạn có thể hiểu văn bản phức tạp và tương tác trôi chảy.", color: "hsl(var(--level-b2))", badge: "badge-b2" },
  C1: { label: "C1 — Advanced", vi: "Cao cấp", desc: "Bạn có thể diễn đạt ý tưởng trôi chảy và tự nhiên.", color: "hsl(var(--level-c1))", badge: "badge-c1" },
  C2: { label: "C2 — Proficient", vi: "Thành thạo", desc: "Bạn gần như thành thạo tiếng Anh ở mức độ cao nhất!", color: "hsl(var(--level-c2))", badge: "badge-c2" },
};

function calculateLevel(answers: Record<string, number>): string {
  const byLevel: Record<string, { correct: number; total: number }> = {};
  for (const q of PLACEMENT_QUESTIONS) {
    if (!byLevel[q.level]) byLevel[q.level] = { correct: 0, total: 0 };
    byLevel[q.level].total++;
    if (answers[q.id] === q.answer) byLevel[q.level].correct++;
  }

  const levels = ["A1", "A2", "B1", "B2", "C1"];
  let result = "A1";
  for (const lvl of levels) {
    const stat = byLevel[lvl];
    if (!stat) continue;
    const pct = stat.correct / stat.total;
    if (pct >= 0.6) result = lvl;
    else break;
  }

  // Check if mastered C1
  if (byLevel["C1"]?.correct === byLevel["C1"]?.total) return "C2";
  return result;
}

export default function PlacementTestPage() {
  const [phase, setPhase] = useState<"intro" | "test" | "result">("intro");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [startTime, setStartTime] = useState<number>(0);

  // Read user from cookies client-side
  const getCookie = (name: string) => {
    if (typeof document === "undefined") return undefined;
    return document.cookie.split("; ").find((r) => r.startsWith(name + "="))?.split("=")[1];
  };
  const userName = decodeURIComponent(getCookie("user_name") ?? "") || undefined;
  const userLevel = getCookie("user_level") || undefined;
  const navUser = userName ? { name: userName, email: "", currentLevel: userLevel } : null;

  const question = PLACEMENT_QUESTIONS[currentIdx];
  const total = PLACEMENT_QUESTIONS.length;
  const isCorrect = selected === question?.answer;
  const progress = Math.round((currentIdx / total) * 100);
  const elapsed = startTime ? Math.round((Date.now() - startTime) / 1000) : 0;

  const handleConfirm = () => {
    if (selected === null) return;
    setConfirmed(true);
    setAnswers((a) => ({ ...a, [question.id]: selected }));
  };

  const handleNext = () => {
    if (currentIdx + 1 >= total) {
      setPhase("result");
    } else {
      setCurrentIdx((i) => i + 1);
      setSelected(null);
      setConfirmed(false);
    }
  };

  const restart = () => {
    setPhase("intro");
    setCurrentIdx(0);
    setSelected(null);
    setConfirmed(false);
    setAnswers({});
    setStartTime(0);
  };

  const correctCount = Object.entries(answers).filter(([id, ans]) => {
    const q = PLACEMENT_QUESTIONS.find((q) => q.id === id);
    return q?.answer === ans;
  }).length;
  const scorePercent = Math.round((correctCount / total) * 100);
  const resultLevel = calculateLevel(answers);
  const levelInfo = LEVEL_RESULT[resultLevel];

  if (phase === "result") {
    return (
      <div style={{ minHeight: "100vh" }}>
        <Navbar user={navUser} />
        <div style={{ maxWidth: "640px", margin: "2rem auto", padding: "0 1.5rem" }}>
          <div className="glass" style={{ borderRadius: "var(--radius-xl)", padding: "2.5rem 2rem", textAlign: "center" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>🎯</div>
            <h1 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.5rem" }}>Kết quả xếp loại</h1>
            <p style={{ color: "hsl(var(--text-muted))", marginBottom: "2rem" }}>Dựa trên {total} câu hỏi trải đều từ A1 đến C1</p>

            {/* Level badge */}
            <div
              style={{
                display: "inline-flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.625rem",
                padding: "1.5rem 3rem",
                borderRadius: "var(--radius-xl)",
                background: `${levelInfo.color}15`,
                border: `2px solid ${levelInfo.color}40`,
                marginBottom: "2rem",
              }}
            >
              <span className={levelInfo.badge} style={{ padding: "0.4rem 1rem", borderRadius: "9999px", fontSize: "1.2rem", fontWeight: 900 }}>
                {resultLevel}
              </span>
              <div style={{ fontSize: "1.1rem", fontWeight: 700, color: levelInfo.color }}>{levelInfo.label}</div>
              <div style={{ fontSize: "0.85rem", color: "hsl(var(--text-muted))" }}>{levelInfo.vi}</div>
            </div>

            <p style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "hsl(var(--text-muted))", marginBottom: "2rem" }}>
              {levelInfo.desc}
            </p>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "2rem" }}>
              {[
                { icon: "✅", label: "Đúng", value: `${correctCount}/${total}` },
                { icon: "📊", label: "Điểm số", value: `${scorePercent}%` },
                { icon: "⏱️", label: "Thời gian", value: `${Math.floor(elapsed / 60)}m${elapsed % 60}s` },
              ].map(({ icon, label, value }) => (
                <div key={label} className="glass" style={{ borderRadius: "var(--radius)", padding: "0.875rem" }}>
                  <div style={{ fontSize: "1.3rem", marginBottom: "0.25rem" }}>{icon}</div>
                  <div style={{ fontSize: "1.1rem", fontWeight: 800 }}>{value}</div>
                  <div style={{ fontSize: "0.7rem", color: "hsl(var(--text-muted))" }}>{label}</div>
                </div>
              ))}
            </div>

            {/* Level breakdown */}
            <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.25rem", marginBottom: "2rem", textAlign: "left" }}>
              <div style={{ fontSize: "0.82rem", fontWeight: 700, marginBottom: "0.75rem", color: "hsl(var(--text-muted))" }}>Kết quả theo cấp độ:</div>
              {["A1", "A2", "B1", "B2", "C1"].map((lvl) => {
                const qs = PLACEMENT_QUESTIONS.filter((q) => q.level === lvl);
                const correct = qs.filter((q) => answers[q.id] === q.answer).length;
                const pct = Math.round((correct / qs.length) * 100);
                const badge = LEVEL_RESULT[lvl].badge;
                return (
                  <div key={lvl} style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
                    <span className={badge} style={{ fontSize: "0.7rem", fontWeight: 700, padding: "0.1rem 0.4rem", borderRadius: "4px", width: "26px", textAlign: "center" }}>{lvl}</span>
                    <div style={{ flex: 1, height: "8px", background: "hsl(var(--bg-hover))", borderRadius: "4px", overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: LEVEL_RESULT[lvl].color, borderRadius: "4px", transition: "width 0.6s ease" }} />
                    </div>
                    <span style={{ fontSize: "0.78rem", fontWeight: 600, minWidth: "45px" }}>{correct}/{qs.length}</span>
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={restart} className="btn-ghost" style={{ padding: "0.75rem 1.5rem" }}>
                <RotateCcw size={15} /> Làm lại
              </button>
              <a
                href={`/lessons?level=${resultLevel}`}
                className="btn-primary"
                style={{ textDecoration: "none", padding: "0.75rem 1.5rem" }}
              >
                Bắt đầu học {resultLevel} <ChevronRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "intro") {
    return (
      <div style={{ minHeight: "100vh" }}>
        <Navbar user={navUser} />
        <div style={{ maxWidth: "580px", margin: "4rem auto", padding: "0 1.5rem", textAlign: "center" }}>
          <div className="glass" style={{ borderRadius: "var(--radius-xl)", padding: "3rem 2rem" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>🧩</div>
            <h1 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.5rem" }}>Bài kiểm tra xếp loại</h1>
            <p style={{ color: "hsl(var(--text-muted))", marginBottom: "2rem", lineHeight: 1.6 }}>
              Trả lời {total} câu hỏi từ dễ đến khó để xác định cấp độ tiếng Anh của bạn từ <strong>A1 đến C2</strong>.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "2rem" }}>
              {[
                { icon: <Target size={20} />, label: "Câu hỏi", value: total },
                { icon: <Clock size={20} />, label: "Thời gian", value: "~15 phút" },
                { icon: <Star size={20} />, label: "Cấp độ", value: "A1 → C2" },
              ].map(({ icon, label, value }) => (
                <div key={label} className="glass" style={{ borderRadius: "var(--radius)", padding: "1rem" }}>
                  <div style={{ color: "hsl(var(--primary))", display: "flex", justifyContent: "center", marginBottom: "0.375rem" }}>{icon}</div>
                  <div style={{ fontSize: "1rem", fontWeight: 800 }}>{value}</div>
                  <div style={{ fontSize: "0.7rem", color: "hsl(var(--text-muted))" }}>{label}</div>
                </div>
              ))}
            </div>

            <div className="glass" style={{ borderRadius: "var(--radius)", padding: "1rem", marginBottom: "1.5rem", textAlign: "left" }}>
              <div style={{ fontWeight: 700, fontSize: "0.82rem", marginBottom: "0.5rem" }}>Bài test bao gồm:</div>
              {["Từ vựng theo cấp độ CEFR", "Ngữ pháp từ cơ bản đến nâng cao", "Câu hỏi được xắp xếp từ dễ đến khó", "Kết quả chi tiết theo từng cấp độ"].map((item) => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.375rem", fontSize: "0.82rem", color: "hsl(var(--text-muted))" }}>
                  <CheckCircle size={13} style={{ color: "hsl(var(--accent))", flexShrink: 0 }} /> {item}
                </div>
              ))}
            </div>

            <button
              className="btn-primary"
              style={{ padding: "0.875rem 2.5rem", fontSize: "1rem", width: "100%", justifyContent: "center" }}
              onClick={() => { setPhase("test"); setStartTime(Date.now()); }}
            >
              Bắt đầu kiểm tra <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Test phase
  const levelOrder = ["A1", "A2", "B1", "B2", "C1"];
  const levelColors: Record<string, string> = { A1: "badge-a1", A2: "badge-a2", B1: "badge-b1", B2: "badge-b2", C1: "badge-c1" };

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar user={navUser} />
      <div style={{ maxWidth: "640px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Progress */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
          <div style={{ flex: 1, height: "8px", background: "hsl(var(--bg-hover))", borderRadius: "4px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)))", borderRadius: "4px", transition: "width 0.4s ease" }} />
          </div>
          <span style={{ fontSize: "0.78rem", color: "hsl(var(--text-muted))", whiteSpace: "nowrap" }}>{currentIdx + 1}/{total}</span>
        </div>

        {/* Level indicator */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", marginBottom: "1.5rem" }}>
          <span style={{ fontSize: "0.72rem", color: "hsl(var(--text-muted))" }}>Cấp độ câu hỏi:</span>
          <span className={levelColors[question.level]} style={{ fontSize: "0.7rem", fontWeight: 700, padding: "0.1rem 0.5rem", borderRadius: "4px" }}>
            {question.level}
          </span>
          <span style={{ fontSize: "0.72rem", color: "hsl(var(--text-muted))" }}>·</span>
          <span style={{ fontSize: "0.72rem", color: "hsl(var(--text-muted))" }}>{question.type === "grammar" ? "Ngữ pháp" : "Từ vựng"}</span>
        </div>

        {/* Question */}
        <div className="glass" style={{ borderRadius: "var(--radius-xl)", padding: "2rem", marginBottom: "1.25rem" }}>
          <div style={{ fontSize: "0.72rem", color: "hsl(var(--text-muted))", marginBottom: "1rem" }}>Câu {currentIdx + 1}</div>
          <h2 style={{ fontSize: "1.15rem", fontWeight: 700, lineHeight: 1.5 }}>{question.question}</h2>
        </div>

        {/* Options */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", marginBottom: "1.25rem" }}>
          {question.options.map((opt, oi) => {
            const isSelected = selected === oi;
            const isCorrectOpt = confirmed && oi === question.answer;
            const isWrong = confirmed && isSelected && !isCorrect;

            let border = "hsl(var(--border))";
            let bg = "hsl(var(--bg-card))";
            let color = "hsl(var(--text))";
            if (!confirmed && isSelected) { border = "hsl(var(--primary)/0.6)"; bg = "hsl(var(--primary)/0.1)"; }
            if (isCorrectOpt) { border = "hsl(var(--accent))"; bg = "hsl(var(--accent)/0.1)"; color = "hsl(var(--accent))"; }
            if (isWrong) { border = "hsl(var(--error))"; bg = "hsl(var(--error)/0.1)"; color = "hsl(var(--error))"; }

            return (
              <button key={oi} disabled={confirmed} onClick={() => setSelected(oi)}
                style={{ width: "100%", padding: "0.875rem 1.125rem", borderRadius: "var(--radius)", border: `1.5px solid ${border}`, background: bg, color, cursor: confirmed ? "default" : "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: "0.75rem", fontSize: "0.9rem", fontWeight: isSelected || isCorrectOpt ? 600 : 400, transition: "all 0.15s ease" }}
              >
                <span style={{ width: "26px", height: "26px", borderRadius: "50%", border: `1.5px solid ${border}`, display: "grid", placeItems: "center", fontSize: "0.72rem", fontWeight: 700, flexShrink: 0, background: isCorrectOpt ? "hsl(var(--accent))" : isWrong ? "hsl(var(--error))" : "transparent", color: (isCorrectOpt || isWrong) ? "white" : color }}>
                  {String.fromCharCode(65 + oi)}
                </span>
                {opt}
                {isCorrectOpt && <CheckCircle size={15} style={{ marginLeft: "auto" }} />}
                {isWrong && <XCircle size={15} style={{ marginLeft: "auto" }} />}
              </button>
            );
          })}
        </div>

        {/* Feedback & buttons */}
        {confirmed && (
          <div style={{ borderRadius: "var(--radius)", padding: "0.875rem 1.125rem", marginBottom: "1rem", background: isCorrect ? "hsl(var(--accent)/0.1)" : "hsl(var(--error)/0.1)", border: `1px solid ${isCorrect ? "hsl(var(--accent)/0.3)" : "hsl(var(--error)/0.3)"}`, fontWeight: 600, fontSize: "0.88rem", color: isCorrect ? "hsl(var(--accent))" : "hsl(var(--error))" }}>
            {isCorrect ? "✅ Chính xác!" : `❌ Đáp án đúng là: ${question.options[question.answer]}`}
          </div>
        )}

        {!confirmed ? (
          <button className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "0.875rem" }} disabled={selected === null} onClick={handleConfirm}>
            Xác nhận đáp án
          </button>
        ) : (
          <button className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "0.875rem" }} onClick={handleNext}>
            {currentIdx + 1 >= total ? "Xem kết quả 🎯" : "Câu tiếp theo"} <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
