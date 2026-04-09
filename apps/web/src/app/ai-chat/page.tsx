"use client";

import { useState, useRef, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import {
  Send, RotateCcw, Sparkles, Globe, Loader2,
  Mic, MicOff, Volume2, ChevronDown, MessageSquare,
} from "lucide-react";

// ── CEFR level definitions ────────────────────────────────────────
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
type Level = typeof LEVELS[number];

const LEVEL_META: Record<Level, { label: string; color: string; badge: string; desc: string }> = {
  A1: { label: "Beginner",          color: "hsl(var(--level-a1))", badge: "badge-a1", desc: "Chào hỏi, tự giới thiệu, câu đơn giản" },
  A2: { label: "Elementary",        color: "hsl(var(--level-a2))", badge: "badge-a2", desc: "Mua sắm, đặt phòng, kể chuyện quá khứ" },
  B1: { label: "Intermediate",      color: "hsl(var(--level-b1))", badge: "badge-b1", desc: "Ý kiến, trải nghiệm, phỏng vấn xin việc" },
  B2: { label: "Upper-Intermediate",color: "hsl(var(--level-b2))", badge: "badge-b2", desc: "Tranh luận, thuyết trình, email doanh nghiệp" },
  C1: { label: "Advanced",          color: "hsl(var(--level-c1))", badge: "badge-c1", desc: "Lập luận phức tạp, ngôn ngữ học thuật" },
  C2: { label: "Mastery",           color: "hsl(var(--level-c2))", badge: "badge-c2", desc: "Tương đương người bản ngữ, tu từ nâng cao" },
};

// ── Scenario definitions ──────────────────────────────────────────
const SCENARIOS = [
  { id: "daily",        icon: "☕", labelVi: "Hội thoại hàng ngày",  labelEn: "Daily Chat" },
  { id: "job_interview",icon: "💼", labelVi: "Phỏng vấn xin việc",   labelEn: "Job Interview" },
  { id: "travel",       icon: "✈️", labelVi: "Du lịch & Đi đường",   labelEn: "Travel" },
  { id: "business",     icon: "📊", labelVi: "Kinh doanh & Công sở", labelEn: "Business" },
  { id: "academic",     icon: "🎓", labelVi: "Học thuật & Nghiên cứu",labelEn: "Academic" },
  { id: "debate",       icon: "🗣️", labelVi: "Tranh luận ý kiến",    labelEn: "Debate" },
];

// ── CEFR-aware system prompts ─────────────────────────────────────
function buildSystemPrompt(scenario: string, level: Level): string {
  const lm = LEVEL_META[level];

  const levelInstructions: Record<Level, string> = {
    A1: `The learner is at A1 (Beginner). Use ONLY: simple present tense, basic vocabulary (300-500 common words), very short sentences (max 8 words). Avoid contractions. Speak slowly and clearly. After every response, add a "📝 Gợi ý:" section in Vietnamese explaining 1 grammar point from the conversation using simple Vietnamese.`,
    A2: `The learner is at A2 (Elementary). Use simple past and present tenses, common vocabulary (~1000 words), short to medium sentences. After every response, add "📝 Gợi ý:" in Vietnamese correcting any errors and teaching 1 useful phrase from the conversation.`,
    B1: `The learner is at B1 (Intermediate). Use a full range of common tenses, standard vocabulary (~2000 words). After every response, add "📝 Feedback:" with: (1) any grammar corrections, (2) a better vocabulary suggestion, (3) a short Vietnamese explanation.`,
    B2: `The learner is at B2 (Upper-Intermediate). Use sophisticated vocabulary, passive voice, conditionals, and complex sentences naturally. After every response, add "📝 Coach:" with: corrections, 1 advanced phrase suggestion, and explanation in Vietnamese for difficult points only.`,
    C1: `The learner is at C1 (Advanced). Use nuanced, idiomatic English. Engage as a peer in intelligent discussion. After every response, add "📝 Polish:" suggesting 1 more sophisticated way to express what they said, with brief Vietnamese note if needed.`,
    C2: `The learner is at C2 (Mastery). Engage fully as a native speaker peer with rich vocabulary, rhetoric, and cultural references. Only add "📝 Nuance:" if you detect something that a native speaker would phrase differently. Vietnamese explanation only if critical.`,
  };

  const scenarioInstructions: Record<string, string> = {
    daily: "Scenario: Casual daily conversation. Talk about everyday topics: family, hobbies, food, weather, weekend plans etc.",
    job_interview: "Scenario: Job interview practice. You are the interviewer. Ask structured interview questions. Evaluate answers professionally.",
    travel: "Scenario: Travel situations. Play roles: airline check-in, hotel receptionist, restaurant waiter, tourist guide or local resident.",
    business: "Scenario: Business/workplace English. Topics: meetings, emails, presentations, negotiations, reports.",
    academic: "Scenario: Academic discussion. Topics: research, essays, university life, scientific concepts, reading comprehension.",
    debate: "Scenario: Debate/discussion. Present a topic position, challenge the learner to argue their viewpoint. Push for reasoning and evidence.",
  };

  return `You are an expert English conversation tutor for Vietnamese learners.
${levelInstructions[level]}
${scenarioInstructions[scenario] || scenarioInstructions.daily}
Keep responses engaging, encouraging, and appropriately challenging for ${lm.label} level.
Never switch to Vietnamese in your conversational reply — only use Vietnamese in the feedback/tips section.`;
}

const OPENING_MESSAGES: Record<string, Record<Level, string>> = {
  daily: {
    A1: "Hello! 👋 I am your English teacher.\n\nPlease tell me: **What is your name?** 😊\n\n*(Xin chào! Hãy nói cho tôi biết tên của bạn nhé!)*",
    A2: "Hi there! 👋 Great to meet you!\n\nLet's start with something fun: **Can you tell me about your favourite hobby?**\n\n*(Hay nói về sở thích của bạn đi!)*",
    B1: "Hello! 👋 I'm glad you're here to practice!\n\nLet's jump in: **Tell me about something interesting that happened to you recently.** Don't worry about mistakes — I'll help! 😊",
    B2: "Good to see you! 👋\n\nLet's have a meaningful conversation: **What's a topic you feel strongly about these days — something in society, technology, or your field?**",
    C1: "Welcome! 👋 Let's engage in a stimulating conversation today.\n\n**Share your thoughts on a complex issue you've been thinking about recently** — could be professional, philosophical, or current affairs.",
    C2: "Delighted to have a conversation with you! 👋\n\n**What's been occupying your intellectual curiosity lately?** I'd love to explore it with you at depth.",
  },
  job_interview: {
    A1: "Hello! I am the interviewer. 💼\n\nFirst question: **What is your name?**",
    A2: "Good morning! Welcome to the interview. 💼\n\nFirst: **Can you tell me a little about yourself?**",
    B1: "Welcome! Please have a seat. 💼\n\nLet's begin: **Could you walk me through your background and why you're interested in this position?**",
    B2: "Good afternoon. Thank you for coming in. 💼\n\nTo start: **Give me an overview of your professional experience and what makes you a strong candidate for this role.**",
    C1: "Welcome. Let's get started. 💼\n\n**Describe a high-stakes professional challenge you've navigated and the strategic decisions you made.**",
    C2: "Good to meet you. 💼\n\n**I'd like to begin with a situational question: How would you approach building cross-functional alignment in a highly ambiguous, fast-paced organization?**",
  },
  travel: {
    A1: "Hello! ✈️ Welcome to the airport!\n\nI am the airport staff. **Can I see your passport, please?**",
    A2: "Good day! ✈️ Welcome to the Grand Hotel!\n\nI'm the receptionist. **Do you have a reservation with us?**",
    B1: "Welcome aboard! ✈️ I'm your flight attendant today.\n\nWe're on a long-haul flight to London. **Is this your first time visiting Europe?**",
    B2: "Good evening and welcome to The Meridian. ✈️\n\nI'm the concierge. **How may I assist you this evening? Are you looking for dining recommendations or local experiences?**",
    C1: "Welcome! ✈️ I'm a local guide specializing in cultural and historical tours.\n\n**What aspects of the local culture are you most intrigued by — architecture, cuisine, art, or perhaps the political history?**",
    C2: "Delightful to meet a fellow traveler! ✈️\n\n**I find that the most revealing aspect of any culture lies in its relationship with time — do you agree, and how has your travels shaped that view?**",
  },
  business: {
    A1: "Good morning! 📊 We have a meeting today.\n\n**What is your job?**",
    A2: "Hi! 📊 Welcome to the team meeting.\n\n**Can you tell us about your work this week?**",
    B1: "Good morning everyone. 📊 Let's start our weekly sync.\n\n**Can you give us a brief update on your current projects and any blockers you're facing?**",
    B2: "Good afternoon. 📊 Let's review last quarter's performance.\n\n**Walk us through your department's key metrics and what strategic adjustments you're proposing for Q3.**",
    C1: "Welcome to the board briefing. 📊\n\n**Present your analysis of the competitive landscape and your recommended market positioning strategy.**",
    C2: "Let's get straight to business. 📊\n\n**I'd like your assessment of the geopolitical risk factors affecting our APAC expansion strategy and your recommended mitigation framework.**",
  },
  academic: {
    A1: "Hello student! 🎓\n\n**What is your favourite school subject?**",
    A2: "Hi! 🎓 Let's study together!\n\n**What are you studying at school or university?**",
    B1: "Hello! 🎓 I'm your academic tutor.\n\n**What's a topic from your studies that you find challenging or fascinating right now?**",
    B2: "Welcome to our academic discussion session. 🎓\n\n**I'd like you to summarize the key arguments of a paper or book you've read recently.**",
    C1: "Good to engage with you academically. 🎓\n\n**Let's discuss methodology: What research paradigm do you find most compelling — qualitative, quantitative, or mixed methods — and why?**",
    C2: "Excellent to speak with you. 🎓\n\n**I'd like to explore the epistemological foundations of your field. What do you see as the most significant unresolved questions?**",
  },
  debate: {
    A1: "Hello! 🗣️ Let's talk!\n\n**Do you like summer or winter? Why?**",
    A2: "Hi! 🗣️ Let's share opinions!\n\n**Do you think it is better to live in a city or in the countryside? Why?**",
    B1: "Hello! 🗣️ Time for a debate!\n\n**Topic: 'Social media does more harm than good.' What is your opinion?** I'll take the opposite side!",
    B2: "Welcome to our debate session! 🗣️\n\n**Motion: 'Artificial intelligence will replace most human jobs within 20 years.'** Please argue FOR or AGAINST — I'll take the opposite side.",
    C1: "Good debate session ahead! 🗣️\n\n**Motion: 'Democratic institutions are inadequately equipped to address the pace of technological change.'** Choose your position and make your opening statement.",
    C2: "Let's engage in substantive discourse. 🗣️\n\n**Proposition: 'The Enlightenment model of progress is fundamentally incompatible with ecological sustainability.'** I'd welcome your opening argument — I'll steelman the opposing view.",
  },
};

interface Message { role: "user" | "assistant"; content: string; }

async function callGroqChat(messages: Message[], scenario: string, level: Level): Promise<string> {
  const res = await fetch("/api/ai-chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages,
      systemPrompt: buildSystemPrompt(scenario, level),
    }),
  });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error ?? "AI không phản hồi. Thử lại nhé!");
  return data.content;
}

function speak(text: string) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/📝[\s\S]*$/, "").replace(/[*_~`#>]/g, "").trim();
  const utt = new SpeechSynthesisUtterance(clean);
  utt.lang = "en-US";
  utt.rate = 0.9;
  utt.pitch = 1;
  const voices = window.speechSynthesis.getVoices();
  const eng = voices.find(v => v.lang.startsWith("en") && v.name.includes("Google")) || voices.find(v => v.lang.startsWith("en"));
  if (eng) utt.voice = eng;
  window.speechSynthesis.speak(utt);
}

// ── Main Component ────────────────────────────────────────────────
export default function AIChatPage() {
  const getCookie = (n: string) =>
    typeof document !== "undefined"
      ? decodeURIComponent(document.cookie.split("; ").find(r => r.startsWith(n + "="))?.split("=")[1] ?? "")
      : "";

  const cookieLevel = (getCookie("user_level") || "A1") as Level;
  const userName = getCookie("user_name") || undefined;
  const navUser = userName ? { name: userName, email: "", currentLevel: cookieLevel } : null;

  const [selectedLevel, setSelectedLevel] = useState<Level>(cookieLevel);
  const [scenario, setScenario] = useState<string | null>(null);
  const [messages, setMessages]   = useState<Message[]>([]);
  const [input, setInput]         = useState("");
  const [loading, setLoading]     = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [showLevelPicker, setShowLevelPicker] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const lm = LEVEL_META[selectedLevel];

  const startScenario = (sc: string) => {
    const opening = OPENING_MESSAGES[sc]?.[selectedLevel] ?? OPENING_MESSAGES.daily[selectedLevel];
    setScenario(sc);
    setMessages([{ role: "assistant", content: opening }]);
    if (autoSpeak) speak(opening);
  };

  const sendMessage = async () => {
    if (!input.trim() || loading || !scenario) return;
    const userMsg: Message = { role: "user", content: input.trim() };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setLoading(true);
    try {
      const reply = await callGroqChat(updated, scenario, selectedLevel);
      setMessages(prev => [...prev, { role: "assistant", content: reply }]);
      if (autoSpeak) speak(reply);
    } catch (e: any) {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: `❌ **Lỗi:** ${e.message}`,
      }]);
    } finally {
      setLoading(false);
    }
  };

  const resetChat = () => { setScenario(null); setMessages([]); };

  // ── LEVEL + SCENARIO SELECTION SCREEN ───────────────────────────
  if (!scenario) {
    return (
      <div style={{ minHeight: "100vh" }}>
        <Navbar user={navUser} />
        <div style={{ maxWidth: "700px", margin: "0 auto", padding: "2rem 1.5rem" }}>

          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>🤖</div>
            <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.5rem" }}>
              Chat AI Luyện Tiếng Anh
            </h1>
            <p style={{ color: "hsl(var(--text-muted))", fontSize: "0.9rem" }}>
              Powered by <strong>Groq · Llama 4 Scout</strong> — Phản hồi siêu nhanh ⚡
            </p>
          </div>

          {/* Level Selector */}
          <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.25rem 1.5rem", marginBottom: "1.5rem" }}>
            <div style={{ fontWeight: 700, fontSize: "0.85rem", marginBottom: "0.875rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Globe size={15} /> Cấp độ của bạn
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "0.5rem" }}>
              {LEVELS.map(lvl => {
                const meta = LEVEL_META[lvl];
                const isSelected = selectedLevel === lvl;
                return (
                  <button
                    key={lvl}
                    onClick={() => setSelectedLevel(lvl)}
                    style={{
                      padding: "0.5rem 0.25rem",
                      borderRadius: "var(--radius)",
                      border: `2px solid ${isSelected ? meta.color : "hsl(var(--border))"}`,
                      background: isSelected ? `${meta.color}18` : "transparent",
                      cursor: "pointer",
                      textAlign: "center",
                      transition: "all 0.15s",
                    }}
                  >
                    <span className={meta.badge} style={{ padding: "0.2rem 0.5rem", borderRadius: "9999px", fontSize: "0.78rem", fontWeight: 800, display: "block" }}>
                      {lvl}
                    </span>
                    <div style={{ fontSize: "0.62rem", color: "hsl(var(--text-muted))", marginTop: "0.25rem", lineHeight: 1.3 }}>
                      {meta.label.split("-")[0]}
                    </div>
                  </button>
                );
              })}
            </div>
            <div style={{ marginTop: "0.75rem", fontSize: "0.78rem", color: "hsl(var(--text-muted))", padding: "0.5rem 0.75rem", background: "hsl(var(--bg-hover))", borderRadius: "var(--radius-sm)" }}>
              📌 <strong style={{ color: lm.color }}>{selectedLevel} — {lm.label}:</strong> {lm.desc}
            </div>
          </div>

          {/* Scenario Grid */}
          <div style={{ fontWeight: 700, fontSize: "0.85rem", marginBottom: "0.75rem" }}>
            Chọn tình huống luyện tập:
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0.75rem", marginBottom: "1.5rem" }}>
            {SCENARIOS.map(sc => (
              <button
                key={sc.id}
                onClick={() => startScenario(sc.id)}
                className="glass card-hover"
                style={{
                  borderRadius: "var(--radius-lg)",
                  padding: "1.125rem 1.25rem",
                  border: "1px solid hsl(var(--border))",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.2s",
                }}
              >
                <div style={{ fontSize: "1.5rem", marginBottom: "0.375rem" }}>{sc.icon}</div>
                <div style={{ fontWeight: 700, fontSize: "0.88rem", marginBottom: "0.125rem" }}>{sc.labelVi}</div>
                <div style={{ fontSize: "0.72rem", color: "hsl(var(--text-muted))" }}>{sc.labelEn}</div>
              </button>
            ))}
          </div>

          {/* Tips */}
          <div className="glass" style={{ borderRadius: "var(--radius)", padding: "1rem 1.25rem", fontSize: "0.8rem" }}>
            <div style={{ fontWeight: 700, marginBottom: "0.5rem" }}>💡 Mẹo học hiệu quả:</div>
            <div style={{ color: "hsl(var(--text-muted))", lineHeight: 1.7 }}>
              • Đừng ngại nói sai — AI sẽ sửa và giải thích cho bạn<br />
              • Mỗi phiên 10-15 phút mỗi ngày hiệu quả hơn 1 giờ/tuần<br />
              • Bật "<strong>🔊 Tự đọc</strong>" để luyện nghe phát âm chuẩn<br />
              • Cấp hiện tại: <strong style={{ color: lm.color }}>{selectedLevel} — {lm.label}</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── CHAT SCREEN ──────────────────────────────────────────────────
  const currentScenario = SCENARIOS.find(sc => sc.id === scenario);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar user={navUser} />

      {/* Chat header bar */}
      <div className="glass-strong" style={{ padding: "0.75rem 1.5rem", display: "flex", alignItems: "center", gap: "0.875rem", borderBottom: "1px solid hsl(var(--border))", position: "sticky", top: "60px", zIndex: 40 }}>
        <button onClick={resetChat} className="btn-ghost" style={{ padding: "0.375rem 0.875rem", fontSize: "0.78rem" }}>← Đổi</button>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span style={{ fontSize: "1.2rem" }}>{currentScenario?.icon}</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: "0.85rem", lineHeight: 1.2 }}>{currentScenario?.labelVi}</div>
            <div style={{ fontSize: "0.7rem", color: "hsl(var(--text-muted))" }}>{currentScenario?.labelEn}</div>
          </div>
        </div>
        <span className={lm.badge} style={{ padding: "0.2rem 0.625rem", borderRadius: "9999px", fontSize: "0.72rem", fontWeight: 800 }}>
          {selectedLevel}
        </span>
        {/* Auto-speak toggle */}
        <button
          onClick={() => setAutoSpeak(v => !v)}
          title={autoSpeak ? "Tắt tự đọc" : "Bật tự đọc"}
          style={{
            background: autoSpeak ? `hsl(var(--accent) / 0.2)` : "transparent",
            border: `1px solid ${autoSpeak ? "hsl(var(--accent))" : "hsl(var(--border))"}`,
            borderRadius: "var(--radius-sm)",
            padding: "0.3rem 0.6rem",
            cursor: "pointer",
            display: "flex", alignItems: "center", gap: "0.3rem",
            fontSize: "0.72rem", color: autoSpeak ? "hsl(var(--accent))" : "hsl(var(--text-muted))",
            transition: "all 0.15s",
          }}
        >
          <Volume2 size={13} /> {autoSpeak ? "ON" : "OFF"}
        </button>
        <div style={{ fontSize: "0.68rem", color: "hsl(var(--text-dim))", display: "flex", alignItems: "center", gap: "0.3rem" }}>
          <Sparkles size={11} style={{ color: "hsl(var(--accent))" }} /> Groq AI
        </div>
      </div>

      {/* Messages */}
      <div
        className="scrollbar-thin"
        style={{ flex: 1, overflowY: "auto", padding: "1.5rem", maxWidth: "760px", width: "100%", margin: "0 auto" }}
      >
        {messages.map((msg, i) => {
          const isAI = msg.role === "assistant";
          const parts = msg.content.split(/(📝[^]*)/);
          const mainText = parts[0];
          const feedbackText = parts[1] || "";

          return (
            <div key={i} style={{ marginBottom: "1.25rem", display: "flex", flexDirection: "column", alignItems: isAI ? "flex-start" : "flex-end" }}>
              {/* Speaker label */}
              <div style={{ fontSize: "0.68rem", color: "hsl(var(--text-dim))", marginBottom: "0.3rem", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                {isAI ? (
                  <><Sparkles size={10} style={{ color: "hsl(var(--accent))" }} /> AI Tutor · {selectedLevel}</>
                ) : (
                  <><MessageSquare size={10} /> Bạn</>
                )}
              </div>

              {/* Main bubble */}
              <div
                style={{
                  maxWidth: "85%",
                  padding: "0.875rem 1.125rem",
                  borderRadius: isAI ? "4px 16px 16px 16px" : "16px 4px 16px 16px",
                  background: isAI
                    ? "hsl(var(--bg-card))"
                    : `linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))`,
                  border: isAI ? "1px solid hsl(var(--border))" : "none",
                  color: isAI ? "hsl(var(--text))" : "white",
                  fontSize: "0.9rem",
                  lineHeight: 1.7,
                  whiteSpace: "pre-wrap",
                }}
              >
                {formatMessage(mainText)}
                {isAI && mainText.trim() && (
                  <button
                    onClick={() => speak(mainText)}
                    style={{ marginTop: "0.5rem", display: "flex", alignItems: "center", gap: "0.3rem", background: "none", border: "none", cursor: "pointer", color: "hsl(var(--text-muted))", fontSize: "0.7rem" }}
                  >
                    <Volume2 size={12} /> Nghe phát âm
                  </button>
                )}
              </div>

              {/* Feedback/tips bubble */}
              {isAI && feedbackText && (
                <div style={{
                  maxWidth: "85%",
                  marginTop: "0.5rem",
                  padding: "0.75rem 1rem",
                  borderRadius: "4px 12px 12px 12px",
                  background: "hsl(var(--accent) / 0.08)",
                  border: "1px solid hsl(var(--accent) / 0.25)",
                  fontSize: "0.8rem",
                  lineHeight: 1.65,
                  whiteSpace: "pre-wrap",
                  color: "hsl(var(--text-muted))",
                }}>
                  {feedbackText.trim()}
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "1rem", color: "hsl(var(--text-muted))", fontSize: "0.82rem" }}>
            <Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} />
            AI đang soạn phản hồi...
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div className="glass-strong" style={{ padding: "1rem 1.5rem", borderTop: "1px solid hsl(var(--border))", position: "sticky", bottom: 0 }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", display: "flex", gap: "0.75rem", alignItems: "flex-end" }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            placeholder="Nhập tin nhắn tiếng Anh... (Enter để gửi, Shift+Enter xuống dòng)"
            className="input-field scrollbar-thin"
            style={{ flex: 1, resize: "none", height: "56px", maxHeight: "120px", lineHeight: 1.5, paddingTop: "0.875rem" }}
            rows={1}
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            className="btn-primary"
            style={{ height: "56px", width: "56px", padding: 0, justifyContent: "center", flexShrink: 0 }}
          >
            {loading ? <Loader2 size={18} style={{ animation: "spin 1s linear infinite" }} /> : <Send size={18} />}
          </button>
        </div>
        <div style={{ maxWidth: "760px", margin: "0.5rem auto 0", fontSize: "0.68rem", color: "hsl(var(--text-dim))", display: "flex", justifyContent: "space-between" }}>
          <span>⚡ Groq · Llama 4 Scout — Phản hồi &lt;1 giây</span>
          <span>Level: <strong style={{ color: lm.color }}>{selectedLevel}</strong> · Ctrl+R để reset</span>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

// ── Markdown-lite formatter ───────────────────────────────────────
function formatMessage(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    const boldified = line.replace(/\*\*(.+?)\*\*/g, (_, m) => `<strong>${m}</strong>`);
    return (
      <span key={i} dangerouslySetInnerHTML={{ __html: boldified + (i < lines.length - 1 ? "<br/>" : "") }} />
    );
  });
}
