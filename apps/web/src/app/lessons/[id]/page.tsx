import { getNavUser } from "@/lib/auth-cookie";
import { Navbar } from "@/components/Navbar";
import { prisma } from "@/lib/db";
import { BookOpen, Clock, Star, ChevronRight, CheckCircle, Volume2, ArrowLeft, Play, Lightbulb } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SpeakButton } from "@/components/SpeakButton";
import { getPhonetic, extractEnglishWord, extractFirstWord } from "@/lib/phonetics";

const TYPE_COLORS: Record<string, string> = {
  VOCABULARY: "hsl(var(--primary))",
  GRAMMAR: "hsl(var(--secondary))",
  READING: "hsl(var(--accent))",
  LISTENING: "hsl(var(--level-b1))",
  WRITING: "hsl(var(--level-b2))",
  SPEAKING: "hsl(var(--level-c1))",
};

const TYPE_LABELS: Record<string, string> = {
  VOCABULARY: "Từ vựng", GRAMMAR: "Ngữ pháp", READING: "Đọc",
  LISTENING: "Nghe", WRITING: "Viết", SPEAKING: "Nói",
};

const LEVEL_COLORS: Record<string, string> = {
  A1: "badge-a1", A2: "badge-a2", B1: "badge-b1",
  B2: "badge-b2", C1: "badge-c1", C2: "badge-c2",
};

// Parse structured content from DB if available
function parseDbContent(lesson: any): any | null {
  try {
    const raw = lesson.content;
    if (!raw) return null;
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (typeof parsed !== "object" || Array.isArray(parsed)) return null;
    return parsed;
  } catch { return null; }
}

// Render DB content into visual sections
function buildDbSections(dbContent: any, typeColor: string): any[] {
  const sections: any[] = [];
  const c = dbContent;

  const addSection = (title: string, color: string, items: any[]) => {
    if (items && items.length > 0) sections.push({ title, color, items });
  };

  addSection("🎯 Mục tiêu bài học", typeColor, c.objectives);
  addSection("📖 Từ vựng trong bài", "hsl(var(--primary))", c.vocabulary);
  addSection("🏗️ Cấu trúc ngữ pháp", "hsl(var(--secondary))", c.grammar);
  addSection("✅ Cách sử dụng", "hsl(var(--accent))", c.uses);
  addSection("⏰ Trạng từ / Thời gian", "hsl(var(--primary))", c.time_expressions);
  addSection("🔑 Từ/Cụm từ quan trọng", typeColor, c.key_expressions);
  addSection("💬 Mẫu câu thực hành", typeColor, c.key_patterns);
  addSection("🔄 So sánh thì", "hsl(var(--level-b2))", c.vs_past_simple);
  addSection("🗣️ Hội thoại thực tế", "hsl(var(--level-b1))", c.dialogues);
  addSection("🍽️ Hội thoại nhà hàng", "hsl(var(--accent))", c.restaurant_dialogue);
  addSection("💼 Câu phỏng vấn", "hsl(var(--level-b2))", c.interview_phrases);
  addSection("🌿 Từ vựng môi trường", "hsl(var(--accent))", c.vocabulary);
  addSection("📝 Cụm từ mẫu", typeColor, c.key_phrases);
  addSection("⚠️ Lỗi thường gặp", "hsl(217 91% 60%)", c.common_mistakes);
  addSection("📚 Động từ bất quy tắc", "hsl(var(--secondary))", c.common_irregular);
  addSection("🌍 Ghi chú văn hóa", "hsl(var(--level-b1))", c.cultural_note);
  addSection("💡 Điểm chính", "hsl(var(--level-b1))", c.key_points);
  addSection("🧠 Mẹo học hiệu quả", "hsl(var(--level-b1))", c.study_tips);
  addSection("📝 Hoạt động luyện tập", "hsl(var(--accent))", c.practice_activities);

  // Special: mini_dialogues
  if (c.mini_dialogues && c.mini_dialogues.length > 0) {
    sections.push({ title: "🗣️ Hội thoại thực tế", color: "hsl(var(--level-b1))", type: "dialogues", items: c.mini_dialogues });
  }
  // Special: reading_passage
  if (c.reading_passage) {
    sections.push({ title: "📖 Đoạn văn đọc hiểu", color: "hsl(var(--primary))", type: "passage", items: [c.reading_passage] });
  }

  return sections;
}


// Generic lesson content based on type
function buildContent(lesson: any) {
  const type = lesson.type as string;
  const level = lesson.level?.code ?? "A1";

  const intro = lesson.descriptionEn || `Welcome to ${lesson.titleEn}. This lesson will help you improve your ${TYPE_LABELS[type]?.toLowerCase() ?? "skills"} at the ${level} level.`;

  // Generic sections based on lesson type
  const sections: any[] = [];

  if (type === "VOCABULARY") {
    sections.push({
      title: "Key Words & Phrases",
      icon: "📖",
      items: [
        { en: `${lesson.titleEn} — core vocabulary`, vi: `${lesson.titleVi} — từ vựng cốt lõi`, note: "Study these words carefully", audio: false },
        { en: "Practice using in sentences", vi: "Luyện tập dùng trong câu", note: "Context helps memorization", audio: false },
        { en: "Use flashcards to reinforce", vi: "Dùng flashcard để củng cố", note: "Review every day", audio: false },
      ],
    });
  } else if (type === "GRAMMAR") {
    sections.push({
      title: "Grammar Rules",
      icon: "✏️",
      items: [
        { en: "Study the structure carefully", vi: "Học cấu trúc cẩn thận", note: "Pattern recognition is key", audio: false },
        { en: "Notice positive, negative, question forms", vi: "Chú ý dạng khẳng định, phủ định, nghi vấn", note: "All three forms are important", audio: false },
        { en: "Practice with real examples", vi: "Luyện tập với ví dụ thực tế", note: "Production > Recognition", audio: false },
      ],
    });
    sections.push({
      title: "Common Mistakes",
      icon: "⚠️",
      items: [
        { en: "Don't confuse similar structures", vi: "Đừng nhầm lẫn cấu trúc tương tự", note: "Comparison helps", audio: false },
        { en: "Always check subject-verb agreement", vi: "Luôn kiểm tra sự hòa hợp chủ-vị", note: "Very common error", audio: false },
      ],
    });
  } else if (type === "READING") {
    sections.push({
      title: "Reading Strategies",
      icon: "📄",
      items: [
        { en: "Skim for main idea first", vi: "Đọc lướt để nắm ý chính", note: "Don't read word by word", audio: false },
        { en: "Scan for specific information", vi: "Đọc tìm thông tin cụ thể", note: "Keywords help", audio: false },
        { en: "Infer meaning from context", vi: "Suy luận nghĩa từ ngữ cảnh", note: "Don't look up every word", audio: false },
      ],
    });
  } else if (type === "LISTENING") {
    sections.push({
      title: "Listening Tips",
      icon: "🎧",
      items: [
        { en: "Focus on keywords, not every word", vi: "Tập trung vào từ khóa, không phải mọi từ", note: "This reduces anxiety", audio: false },
        { en: "Predict content before listening", vi: "Đoán nội dung trước khi nghe", note: "Use visual / text clues", audio: false },
        { en: "Listen for stressed words", vi: "Nghe để nhận biết từ được nhấn mạnh", note: "Stressed = important", audio: false },
      ],
    });
  } else if (type === "WRITING") {
    sections.push({
      title: "Writing Structure",
      icon: "📝",
      items: [
        { en: "Plan before you write", vi: "Lên kế hoạch trước khi viết", note: "Outline saves time", audio: false },
        { en: "Topic sentence → Supporting ideas → Conclusion", vi: "Câu chủ đề → Ý hỗ trợ → Kết luận", note: "Standard paragraph structure", audio: false },
        { en: "Use linking words", vi: "Dùng từ nối", note: "however, therefore, moreover...", audio: false },
      ],
    });
  } else if (type === "SPEAKING") {
    sections.push({
      title: "Speaking Tips",
      icon: "🗣️",
      items: [
        { en: "Don't worry about perfection", vi: "Đừng lo lắng về sự hoàn hảo", note: "Communication > Accuracy", audio: false },
        { en: "Use fillers naturally", vi: "Dùng từ đệm tự nhiên", note: "well, you know, I mean...", audio: false },
        { en: "Ask for clarification if needed", vi: "Hỏi lại nếu cần rõ ràng hơn", note: "Could you repeat that?", audio: false },
      ],
    });
  }

  const tips = [
    `Practice ${TYPE_LABELS[type]?.toLowerCase() ?? "this skill"} for at least 15 minutes each day.`,
    `At level ${level}, focus on building a strong foundation before advancing.`,
    "Use the flashcard feature to reinforce what you learn in this lesson.",
    "Revisit this lesson after 3 days to check retention (spaced repetition).",
  ];

  const exercises = [
    {
      q: `This lesson focuses on ${lesson.titleEn}. What level is it for?`,
      options: ["A1", "A2", "B1", level],
      answer: 3,
    },
    {
      q: `How long should you study for this lesson?`,
      options: ["5 minutes", `${lesson.durationMin} minutes (recommended)`, "2 hours", "All day"],
      answer: 1,
    },
    {
      q: `What type of skill does this lesson focus on?`,
      options: ["Vocabulary", "Grammar", "Reading", TYPE_LABELS[type] ?? type],
      answer: 3,
    },
    {
      q: `Completing this lesson earns you how many XP?`,
      options: ["5 XP", "50 XP", `${lesson.xpReward} XP`, "100 XP"],
      answer: 2,
    },
  ];

  return { intro, sections, tips, exercises };
}

export default async function LessonDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const navUser = await getNavUser();

  // Fetch real lesson from DB
  let lesson: any = null;
  try {
    lesson = await prisma.lesson.findUnique({
      where: { id },
      include: { level: true },
    });
  } catch {
    lesson = null;
  }

  if (!lesson) return notFound();

  const content = buildContent(lesson);
  const typeColor = TYPE_COLORS[lesson.type] ?? "hsl(var(--primary))";
  const levelCode = lesson.level?.code ?? "A1";

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar user={navUser} />

      <div style={{ maxWidth: "820px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem", fontSize: "0.82rem", color: "hsl(var(--text-muted))" }}>
          <Link href="/lessons" style={{ display: "flex", alignItems: "center", gap: "0.25rem", color: "hsl(var(--text-muted))", textDecoration: "none" }}>
            <ArrowLeft size={14} /> Bài học
          </Link>
          <ChevronRight size={12} />
          <span className={LEVEL_COLORS[levelCode]} style={{ fontSize: "0.7rem", padding: "0.1rem 0.4rem", borderRadius: "4px", fontWeight: 700 }}>{levelCode}</span>
          <ChevronRight size={12} />
          <span style={{ color: "hsl(var(--text))" }}>{lesson.titleEn}</span>
        </div>

        {/* Header card */}
        <div className="glass" style={{ borderRadius: "var(--radius-xl)", padding: "2rem", marginBottom: "1.5rem", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "4px", background: `linear-gradient(90deg, ${typeColor}, ${typeColor}88)` }} />
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
                <span className={LEVEL_COLORS[levelCode]} style={{ padding: "0.25rem 0.625rem", borderRadius: "9999px", fontSize: "0.75rem", fontWeight: 700 }}>{levelCode}</span>
                <span style={{ fontSize: "0.78rem", color: typeColor, fontWeight: 600, background: `${typeColor}15`, padding: "0.2rem 0.6rem", borderRadius: "9999px" }}>
                  {TYPE_LABELS[lesson.type] ?? lesson.type}
                </span>
              </div>
              <h1 style={{ fontSize: "1.6rem", fontWeight: 800, marginBottom: "0.375rem", lineHeight: 1.2 }}>{lesson.titleEn}</h1>
              <p style={{ color: "hsl(var(--text-muted))", fontSize: "0.9rem", marginBottom: "1rem" }}>{lesson.titleVi}</p>
              <p style={{ fontSize: "0.85rem", lineHeight: 1.6 }}>{lesson.descriptionEn}</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", flexShrink: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.82rem", color: "hsl(var(--text-muted))" }}>
                <Clock size={14} /> {lesson.durationMin} phút
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.82rem", color: "hsl(var(--level-b1))", fontWeight: 600 }}>
                <Star size={14} /> +{lesson.xpReward} XP
              </div>
            </div>
          </div>
        </div>

        {/* Intro */}
        <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.25rem 1.5rem", marginBottom: "1.5rem", borderLeft: `4px solid ${typeColor}` }}>
          <div style={{ display: "flex", gap: "0.625rem", alignItems: "flex-start" }}>
            <BookOpen size={18} style={{ color: typeColor, flexShrink: 0, marginTop: "2px" }} />
            <p style={{ fontSize: "0.88rem", lineHeight: 1.7 }}>{content.intro}</p>
          </div>
        </div>

        {/* DB-enriched content sections */}
        {(() => {
          const dbContent = parseDbContent(lesson);
          const dbSections = dbContent ? buildDbSections(dbContent, typeColor) : [];

          if (dbSections.length > 0) {
            return dbSections.map((section: any, si: number) => (
              <div key={si} style={{ marginBottom: "1.75rem" }}>
                <h2 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.875rem", paddingBottom: "0.5rem", borderBottom: `2px solid ${section.color}33` }}>
                  {section.title}
                </h2>

                {/* DIALOGUE section */}
                {section.type === "dialogues" ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                    {section.items.map((dlg: any, di: number) => (
                      <div key={di} style={{ borderRadius: "var(--radius-lg)", border: `1px solid ${section.color}30`, overflow: "hidden" }}>
                        <div style={{ padding: "0.6rem 1rem", background: `${section.color}18`, fontSize: "0.8rem", fontWeight: 700, color: section.color }}>
                          {dlg.title}
                        </div>
                        <div style={{ padding: "0.75rem" }}>
                          {(dlg.turns || []).map((turn: any, ti: number) => (
                            <div key={ti} style={{ display: "flex", gap: "0.75rem", marginBottom: "0.625rem", alignItems: "flex-start" }}>
                              <span style={{ fontSize: "0.72rem", fontWeight: 700, color: section.color, background: `${section.color}18`, padding: "0.2rem 0.5rem", borderRadius: "9999px", flexShrink: 0, marginTop: "2px", minWidth: "56px", textAlign: "center" }}>
                                {turn.speaker}
                              </span>
                              <div style={{ flex: 1 }}>
                                <div style={{ fontSize: "0.86rem", fontWeight: 500, lineHeight: 1.6, display: "flex", alignItems: "flex-start", gap: "0.4rem" }}>
                                  <SpeakButton text={turn.en?.replace(/\(.*?\)/g, '').split(/[—\-]/)[0].trim()} size="sm" />
                                  <span>{turn.en}</span>
                                </div>
                                <div style={{ fontSize: "0.78rem", color: "hsl(var(--text-muted))", fontStyle: "italic", marginTop: "0.15rem", paddingLeft: "2rem" }}>→ {turn.vi}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : section.type === "passage" ? (
                  /* READING PASSAGE section */
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {section.items.map((passage: any, pi: number) => (
                      <div key={pi} style={{ borderRadius: "var(--radius-lg)", border: `1px solid ${section.color}30`, overflow: "hidden" }}>
                        <div style={{ padding: "0.6rem 1rem", background: `${section.color}18` }}>
                          <div style={{ fontSize: "0.88rem", fontWeight: 700, color: section.color }}>{passage.title_en}</div>
                          <div style={{ fontSize: "0.78rem", color: "hsl(var(--text-muted))" }}>{passage.title_vi}</div>
                        </div>
                        <div style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                          {(passage.lines || []).map((line: any, li: number) => (
                            <div key={li} style={{ padding: "0.625rem 0.875rem", borderRadius: "var(--radius)", background: `${section.color}08`, borderLeft: `3px solid ${section.color}40` }}>
                              <div style={{ fontSize: "0.87rem", fontWeight: 500, lineHeight: 1.65, display: "flex", alignItems: "flex-start", gap: "0.4rem" }}>
                                <SpeakButton text={line.en?.replace(/\(.*?\)/g, '').split(/[—\-]/)[0].trim() || line.en} size="sm" />
                                <span>{line.en}</span>
                              </div>
                              <div style={{ fontSize: "0.79rem", color: "hsl(var(--text-muted))", fontStyle: "italic", marginTop: "0.2rem", paddingLeft: "2rem" }}>→ {line.vi}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* DEFAULT: bilingual list */
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                    {section.items.map((item: any, ii: number) => {
                      const isObj = item && typeof item === "object" && (item.en || item.vi);
                      // For vocabulary items: extract word for TTS + phonetic
                      const isVocabSection = section.title?.includes("vựng") || section.title?.includes("Vocab");
                      const speakText = isObj ? extractEnglishWord(item.en || "") : null;
                      const phonetic = isVocabSection && isObj ? getPhonetic(extractFirstWord(item.en || "")) : null;
                      return (
                        <div key={ii} style={{ borderRadius: "var(--radius)", padding: "0.875rem 1.125rem", background: `${section.color}0d`, border: `1px solid ${section.color}25` }}>
                          {isObj ? (
                            <>
                              <div style={{ fontSize: "0.88rem", fontWeight: 600, lineHeight: 1.6, marginBottom: "0.25rem", display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                                {speakText && <SpeakButton text={speakText} size="sm" />}
                                <span>🇬🇧 {item.en}</span>
                              </div>
                              {phonetic && (
                                <div style={{ fontSize: "0.78rem", color: "hsl(var(--level-b1))", fontWeight: 600, paddingLeft: "1.2rem", marginBottom: "0.2rem", letterSpacing: "0.02em" }}>
                                  📖 Đọc: /{phonetic}/
                                </div>
                              )}
                              <div style={{ fontSize: "0.82rem", lineHeight: 1.5, color: "hsl(var(--text-muted))", paddingLeft: "1.2rem" }}>
                                🇻🇳 {item.vi}
                              </div>
                            </>
                          ) : (
                            <div style={{ fontSize: "0.86rem", lineHeight: 1.6 }}>{String(item)}</div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ));
          }


          // Fallback to generic type-based sections
          return content.sections.map((section: any, si: number) => (
            <div key={si} style={{ marginBottom: "1.5rem" }}>
              <h2 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.875rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                {section.icon} {section.title}
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {section.items.map((item: any, ii: number) => (
                  <div key={ii} className="glass" style={{ borderRadius: "var(--radius)", padding: "0.875rem 1.125rem" }}>
                    <div style={{ fontWeight: 600, fontSize: "0.9rem", marginBottom: "0.2rem" }}>{item.en}</div>
                    <div style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))" }}>🇻🇳 {item.vi}</div>
                  </div>
                ))}
              </div>
            </div>
          ));
        })()}


        {/* Tips */}
        <div style={{ marginBottom: "1.5rem" }}>
          <h2 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.875rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Lightbulb size={18} style={{ color: "hsl(var(--level-b1))" }} /> Mẹo học
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {content.tips.map((tip: string, ti: number) => (
              <div key={ti} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", padding: "0.75rem 1rem", borderRadius: "var(--radius)", background: "hsl(var(--level-b1) / 0.08)", border: "1px solid hsl(var(--level-b1) / 0.2)" }}>
                <span style={{ color: "hsl(var(--level-b1))", fontWeight: 800, fontSize: "0.8rem", flexShrink: 0 }}>#{ti + 1}</span>
                <span style={{ fontSize: "0.85rem", lineHeight: 1.5 }}>{tip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mini Quiz */}
        <div style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.875rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            🧠 Kiểm tra nhanh
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
            {content.exercises.map((ex: any, ei: number) => (
              <div key={ei} className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.25rem" }}>
                <div style={{ fontWeight: 600, fontSize: "0.88rem", marginBottom: "0.75rem" }}>{ei + 1}. {ex.q}</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
                  {ex.options.map((opt: string, oi: number) => (
                    <button key={oi} style={{ padding: "0.625rem 0.875rem", borderRadius: "var(--radius)", border: `1.5px solid ${oi === ex.answer ? "hsl(var(--accent))" : "hsl(var(--border))"}`, background: oi === ex.answer ? "hsl(var(--accent) / 0.1)" : "hsl(var(--bg-card))", color: oi === ex.answer ? "hsl(var(--accent))" : "hsl(var(--text))", fontSize: "0.82rem", fontWeight: oi === ex.answer ? 600 : 400, cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                      {oi === ex.answer && <CheckCircle size={13} />}{opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "space-between", flexWrap: "wrap" }}>
          <Link href="/lessons" className="btn-ghost" style={{ textDecoration: "none", padding: "0.75rem 1.5rem" }}>
            <ArrowLeft size={15} /> Danh sách bài học
          </Link>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <Link href={`/quiz?lesson=${lesson.id}`} className="btn-ghost" style={{ textDecoration: "none", padding: "0.75rem 1.5rem" }}>
              <Play size={15} /> Làm quiz
            </Link>
            <button className="btn-primary" style={{ padding: "0.75rem 1.5rem" }}>
              <CheckCircle size={15} /> Hoàn thành (+{lesson.xpReward} XP)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
