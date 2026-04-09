"use client";
import { useState, useRef, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import {
  Headphones, Sparkles, Loader2, Play, Pause, RotateCcw,
  Volume2, CheckCircle, XCircle, ChevronDown, BookOpen, Square
} from "lucide-react";

const LEVELS = ["A1","A2","B1","B2","C1","C2"] as const;
type Level = typeof LEVELS[number];
const LEVEL_META: Record<Level,{color:string;badge:string;label:string}> = {
  A1:{color:"hsl(var(--level-a1))",badge:"badge-a1",label:"Beginner"},
  A2:{color:"hsl(var(--level-a2))",badge:"badge-a2",label:"Elementary"},
  B1:{color:"hsl(var(--level-b1))",badge:"badge-b1",label:"Intermediate"},
  B2:{color:"hsl(var(--level-b2))",badge:"badge-b2",label:"Upper-Intermediate"},
  C1:{color:"hsl(var(--level-c1))",badge:"badge-c1",label:"Advanced"},
  C2:{color:"hsl(var(--level-c2))",badge:"badge-c2",label:"Mastery"},
};

const SPEED_OPTIONS = [0.7, 0.85, 1.0, 1.15, 1.3] as const;

interface VocabItem  { word:string; definitionVi:string; timestamp:string; }
interface Question   { question:string; options:string[]; correctIndex:number; explanationVi:string; }
interface ListeningResult {
  title:string; topic:string; type:string;
  speakers:string[]; transcript:string; summary:string;
  vocabulary:VocabItem[]; questions:Question[];
}

// ── Text-to-Speech helper ────────────────────────────────────────
function useTTS() {
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [playing, setPlaying] = useState(false);

  const speak = (text: string, rate = 1.0) => {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US"; u.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const v = voices.find(v => v.lang.startsWith("en") && v.name.includes("Google"))
           || voices.find(v => v.lang.startsWith("en"));
    if (v) u.voice = v;
    u.onstart  = () => setPlaying(true);
    u.onend    = () => setPlaying(false);
    u.onerror  = () => setPlaying(false);
    utterRef.current = u;
    window.speechSynthesis.speak(u);
  };

  const stop = () => { window.speechSynthesis.cancel(); setPlaying(false); };

  return { speak, stop, playing };
}

export default function ListeningPage() {
  const getCookie = (n:string) => typeof document !== "undefined"
    ? decodeURIComponent(document.cookie.split("; ").find(r=>r.startsWith(n+"="))?.split("=")[1]??"") : "";
  const cookieLevel = (getCookie("user_level") || "A1") as Level;
  const navUser     = getCookie("user_name") ? { name: getCookie("user_name"), email: "", currentLevel: cookieLevel } : null;

  const [level,     setLevel]     = useState<Level>(cookieLevel);
  const [exercise,  setExercise]  = useState<ListeningResult | null>(null);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState("");
  const [speed,     setSpeed]     = useState<number>(0.85);
  const [answers,   setAnswers]   = useState<Record<number,number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [vocabOpen, setVocabOpen] = useState(false);
  const [scriptOpen,setScriptOpen]= useState(false);
  const [listened,  setListened]  = useState(false);

  const { speak, stop, playing } = useTTS();
  const lm = LEVEL_META[level];

  const generate = async () => {
    setLoading(true); setError(""); setExercise(null);
    setAnswers({}); setSubmitted(false); setVocabOpen(false);
    setScriptOpen(false); setListened(false); stop();
    try {
      const res = await fetch("/api/listening-generate", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ level }),
      });
      const d = await res.json();
      if (!d.ok) throw new Error(d.error);
      setExercise(d.result);
    } catch (e: any) { setError(e.message); }
    finally { setLoading(false); }
  };

  const playAudio = () => {
    if (!exercise) return;
    if (playing) { stop(); return; }
    speak(exercise.transcript, speed);
    setListened(true);
  };

  const score   = submitted ? Object.entries(answers).filter(([qi,ai]) => exercise?.questions[+qi]?.correctIndex === ai).length : 0;
  const total   = exercise?.questions.length || 4;
  const pct     = Math.round((score / total) * 100);
  const sc      = (p:number) => p>=80?"hsl(var(--accent))":p>=60?"hsl(var(--level-b1))":p>=40?"hsl(var(--level-b2))":"hsl(var(--error))";
  const allDone = exercise && Object.keys(answers).length === exercise.questions.length;

  // Format transcript with speaker labels
  const renderTranscript = (text: string) => {
    const lines = text.split("\n").filter(Boolean);
    return lines.map((line, i) => {
      const match = line.match(/^([^:]+):\s*(.+)/);
      if (match) return (
        <div key={i} style={{ marginBottom: "0.625rem" }}>
          <span style={{ fontWeight: 700, color: "hsl(var(--primary))", fontSize: "0.78rem", display: "block", marginBottom: "0.1rem" }}>{match[1]}</span>
          <span style={{ fontSize: "0.875rem", lineHeight: 1.7 }}>{match[2]}</span>
        </div>
      );
      return <p key={i} style={{ fontSize: "0.875rem", lineHeight: 1.8, marginBottom: "0.5rem" }}>{line}</p>;
    });
  };

  if (loading) return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar user={navUser} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "70vh", gap: "1rem" }}>
        <Headphones size={42} style={{ color: "hsl(var(--primary))", animation: "pulse 1.5s ease-in-out infinite" }} />
        <div style={{ fontWeight: 700 }}>AI đang tạo bài nghe cấp {level}...</div>
        <div style={{ fontSize: "0.82rem", color: "hsl(var(--text-muted))" }}>Đang viết hội thoại + câu hỏi</div>
      </div>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}`}</style>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar user={navUser} />
      <div style={{ maxWidth: "820px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ fontSize: "2.75rem", marginBottom: "0.5rem" }}>🎧</div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.375rem" }}>Luyện Nghe Tiếng Anh</h1>
          <p style={{ fontSize: "0.88rem", color: "hsl(var(--text-muted))" }}>
            AI tạo hội thoại theo cấp → Nghe → Trả lời câu hỏi
          </p>
        </div>

        {!exercise && (
          <>
            {/* Level */}
            <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.125rem 1.5rem", marginBottom: "1.25rem" }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "hsl(var(--text-muted))", marginBottom: "0.5rem" }}>📊 Cấp độ:</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: "0.4rem" }}>
                {LEVELS.map(lvl => { const m = LEVEL_META[lvl]; const sel = level === lvl; return (
                  <button key={lvl} onClick={() => setLevel(lvl)}
                    style={{ padding: "0.375rem 0.25rem", borderRadius: "var(--radius-sm)", border: `2px solid ${sel ? m.color : "hsl(var(--border))"}`, background: sel ? `${m.color}18` : "transparent", cursor: "pointer", transition: "all 0.15s" }}>
                    <span className={m.badge} style={{ display: "block", fontSize: "0.78rem", fontWeight: 800 }}>{lvl}</span>
                    <div style={{ fontSize: "0.56rem", color: "hsl(var(--text-muted))", marginTop: "0.15rem" }}>{m.label.split("-")[0]}</div>
                  </button>
                ); })}
              </div>
            </div>

            {/* Generate */}
            <div style={{ textAlign: "center" }}>
              <button onClick={generate} className="btn-primary" style={{ padding: "0.875rem 2.5rem", fontSize: "1rem" }}>
                <Sparkles size={18} /> Tạo bài nghe cấp {level}
              </button>
              {error && <div style={{ marginTop: "0.75rem", color: "hsl(var(--error))", fontSize: "0.82rem" }}>{error}</div>}
            </div>
          </>
        )}

        {exercise && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.125rem" }}>

            {/* Audio player card */}
            <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.75rem", textAlign: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", justifyContent: "center", marginBottom: "0.5rem" }}>
                <span className={lm.badge} style={{ padding: "0.15rem 0.5rem", borderRadius: "9999px", fontSize: "0.7rem", fontWeight: 800 }}>{level}</span>
                <span style={{ fontSize: "0.78rem", color: "hsl(var(--text-muted))", fontWeight: 600 }}>
                  {exercise.type === "dialogue" ? `💬 Hội thoại` : `🗣️ Độc thoại`}
                </span>
              </div>
              <h2 style={{ fontSize: "1.15rem", fontWeight: 800, marginBottom: "0.375rem" }}>{exercise.title}</h2>
              <p style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))", marginBottom: "1.5rem" }}>{exercise.summary}</p>

              {/* Big play button */}
              <button onClick={playAudio}
                style={{ width: 80, height: 80, borderRadius: "50%", border: "none", cursor: "pointer",
                  background: playing ? "hsl(var(--error))" : "linear-gradient(135deg,hsl(var(--primary)),hsl(var(--secondary)))",
                  color: "white", display: "inline-flex", alignItems: "center", justifyContent: "center",
                  boxShadow: playing ? "0 0 0 8px hsl(var(--error)/0.2)" : "var(--shadow-primary)",
                  transition: "all 0.2s", marginBottom: "1rem" }}>
                {playing ? <Square size={30} /> : <Play size={30} style={{ marginLeft: 4 }} />}
              </button>

              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", justifyContent: "center", marginBottom: "0.75rem" }}>
                <Volume2 size={14} style={{ color: "hsl(var(--text-muted))" }} />
                <span style={{ fontSize: "0.72rem", color: "hsl(var(--text-muted))", marginRight: "0.25rem" }}>Tốc độ:</span>
                {SPEED_OPTIONS.map(s => (
                  <button key={s} onClick={() => { setSpeed(s); if (playing) { stop(); setTimeout(() => speak(exercise.transcript, s), 100); } }}
                    style={{ padding: "0.2rem 0.5rem", borderRadius: "var(--radius-sm)", border: `1px solid ${speed === s ? "hsl(var(--accent))" : "hsl(var(--border))"}`, background: speed === s ? "hsl(var(--accent)/0.15)" : "transparent", cursor: "pointer", fontSize: "0.72rem", fontWeight: speed === s ? 700 : 400, color: speed === s ? "hsl(var(--accent))" : "hsl(var(--text-muted))" }}>
                    {s}×
                  </button>
                ))}
              </div>

              {listened && !playing && (
                <div style={{ fontSize: "0.75rem", color: "hsl(var(--accent))" }}>✅ Bạn đã nghe xong — hãy trả lời câu hỏi bên dưới!</div>
              )}
            </div>

            {/* Vocabulary accordion */}
            {exercise.vocabulary.length > 0 && (
              <div className="glass" style={{ borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
                <button onClick={() => setVocabOpen(v => !v)}
                  style={{ width: "100%", padding: "0.875rem 1.25rem", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", color: "hsl(var(--text))" }}>
                  <span style={{ fontWeight: 700, fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <BookOpen size={14} /> Từ vựng quan trọng ({exercise.vocabulary.length})
                  </span>
                  <ChevronDown size={16} style={{ transition: "all 0.2s", transform: vocabOpen ? "rotate(180deg)" : "none" }} />
                </button>
                {vocabOpen && (
                  <div style={{ padding: "0 1.25rem 1rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    {exercise.vocabulary.map((v, i) => (
                      <div key={i} style={{ padding: "0.5rem 0.75rem", background: "hsl(var(--bg-hover))", borderRadius: "var(--radius-sm)", display: "flex", gap: "0.875rem", alignItems: "center" }}>
                        <span style={{ fontWeight: 800, color: "hsl(var(--primary))", minWidth: "100px", flexShrink: 0, fontSize: "0.85rem" }}>{v.word}</span>
                        <span style={{ fontSize: "0.78rem", color: "hsl(var(--text-muted))" }}>{v.definitionVi}</span>
                        <span style={{ fontSize: "0.68rem", color: "hsl(var(--text-dim))", marginLeft: "auto", flexShrink: 0 }}>{v.timestamp}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Transcript (hidden by default — no peeking!) */}
            <div className="glass" style={{ borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
              <button onClick={() => setScriptOpen(s => !s)}
                style={{ width: "100%", padding: "0.875rem 1.25rem", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", color: "hsl(var(--text))" }}>
                <span style={{ fontWeight: 700, fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  📄 Script {!scriptOpen && "— (ẩn để luyện nghe tốt hơn)"}
                </span>
                <ChevronDown size={16} style={{ transition: "all 0.2s", transform: scriptOpen ? "rotate(180deg)" : "none" }} />
              </button>
              {scriptOpen && (
                <div style={{ padding: "0 1.25rem 1.25rem" }}>
                  {renderTranscript(exercise.transcript)}
                </div>
              )}
            </div>

            {/* Score banner */}
            {submitted && (
              <div style={{ borderRadius: "var(--radius-lg)", padding: "1.25rem 1.5rem", background: `${sc(pct)}18`, border: `1px solid ${sc(pct)}40`, display: "flex", alignItems: "center", gap: "1.25rem" }}>
                <div style={{ textAlign: "center", flexShrink: 0 }}>
                  <div style={{ fontSize: "1.8rem", fontWeight: 900, color: sc(pct), lineHeight: 1 }}>{score}/{total}</div>
                  <div style={{ fontSize: "0.65rem", color: "hsl(var(--text-muted))" }}>câu đúng</div>
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: sc(pct) }}>
                    {pct >= 80 ? "Xuất sắc! 🏆" : pct >= 60 ? "Tốt lắm! 👍" : pct >= 40 ? "Cần nghe lại 📚" : "Nghe lại nhiều lần nhé 💪"}
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "hsl(var(--text-muted))" }}>{pct}% — Cấp {level}</div>
                </div>
              </div>
            )}

            {/* Questions */}
            <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.25rem 1.5rem" }}>
              <div style={{ fontWeight: 700, fontSize: "0.88rem", marginBottom: "1rem" }}>❓ Câu hỏi ({total} câu)</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.125rem" }}>
                {exercise.questions.map((q, qi) => {
                  const chosen   = answers[qi];
                  const isCorrect = submitted && chosen === q.correctIndex;
                  return (
                    <div key={qi}>
                      <div style={{ fontWeight: 600, fontSize: "0.875rem", marginBottom: "0.5rem", display: "flex", gap: "0.5rem" }}>
                        <span style={{ color: "hsl(var(--primary))", flexShrink: 0 }}>{qi + 1}.</span>{q.question}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                        {q.options.map((opt, oi) => {
                          const isChosen      = chosen === oi;
                          const isCorrectOpt  = submitted && oi === q.correctIndex;
                          const isWrongChosen = submitted && isChosen && oi !== q.correctIndex;
                          return (
                            <button key={oi} onClick={() => { if (!submitted) setAnswers(a => ({ ...a, [qi]: oi })); }}
                              style={{ padding: "0.5rem 0.875rem", borderRadius: "var(--radius-sm)", textAlign: "left", cursor: submitted ? "default" : "pointer", fontSize: "0.83rem", transition: "all 0.15s",
                                border: `1px solid ${isCorrectOpt ? "hsl(var(--accent))" : isWrongChosen ? "hsl(var(--error))" : isChosen ? "hsl(var(--primary))" : "hsl(var(--border))"}`,
                                background: isCorrectOpt ? "hsl(var(--accent)/0.15)" : isWrongChosen ? "hsl(var(--error)/0.12)" : isChosen ? "hsl(var(--primary)/0.12)" : "transparent",
                                color: isCorrectOpt ? "hsl(var(--accent))" : isWrongChosen ? "hsl(var(--error))" : isChosen ? "hsl(var(--primary))" : "hsl(var(--text))",
                                fontWeight: (isChosen || isCorrectOpt) ? 700 : 400,
                              }}>{opt}</button>
                          );
                        })}
                      </div>
                      {submitted && (
                        <div style={{ marginTop: "0.4rem", padding: "0.4rem 0.7rem", borderRadius: "var(--radius-sm)", background: isCorrect ? "hsl(var(--accent)/0.1)" : "hsl(var(--error)/0.1)", border: `1px solid ${isCorrect ? "hsl(var(--accent)/0.3)" : "hsl(var(--error)/0.3)"}`, fontSize: "0.76rem", color: "hsl(var(--text-muted))", display: "flex", gap: "0.35rem" }}>
                          {isCorrect
                            ? <CheckCircle size={12} style={{ color: "hsl(var(--accent))", flexShrink: 0 }} />
                            : <XCircle    size={12} style={{ color: "hsl(var(--error))",   flexShrink: 0 }} />}
                          {q.explanationVi}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.25rem", justifyContent: "center" }}>
                {!submitted ? (
                  <button onClick={() => setSubmitted(true)} disabled={!allDone} className="btn-primary" style={{ padding: "0.75rem 2rem" }}>
                    <CheckCircle size={15} /> Nộp bài ({Object.keys(answers).length}/{total})
                  </button>
                ) : (
                  <>
                    <button onClick={generate} className="btn-primary"  style={{ padding: "0.625rem 1.5rem" }}><Sparkles size={15} /> Bài mới</button>
                    <button onClick={() => { setSubmitted(false); setAnswers({}); }} className="btn-ghost" style={{ padding: "0.625rem 1.25rem" }}><RotateCcw size={14} /> Làm lại</button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
