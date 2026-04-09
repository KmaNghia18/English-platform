"use client";
import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Volume2, ChevronDown } from "lucide-react";

const LEVEL_COLORS: Record<string, string> = {
  A1: "badge-a1", A2: "badge-a2", B1: "badge-b1",
  B2: "badge-b2", C1: "badge-c1", C2: "badge-c2",
};

const POS_COLORS: Record<string, string> = {
  noun: "hsl(var(--primary))", verb: "hsl(var(--accent))",
  adjective: "hsl(var(--secondary))", adverb: "hsl(var(--level-b1))",
  phrase: "hsl(var(--level-b2))", exclamation: "hsl(var(--level-c1))",
};

export default function VocabularyPage() {
  const [vocab, setVocab] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [stats, setStats] = useState<Record<string, number>>({});
  const [level, setLevel] = useState("");
  const [pos, setPos] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const PAGE_SIZE = 12;

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (level) params.set("level", level);
    if (pos) params.set("pos", pos);
    if (search) params.set("q", search);
    params.set("page", String(page));
    params.set("limit", String(PAGE_SIZE));

    fetch(`/api/vocabulary?${params}`)
      .then((r) => r.json())
      .then((data) => {
        if (page === 1) setVocab(data.data ?? []);
        else setVocab((prev) => [...prev, ...(data.data ?? [])]);
        setTotal(data.total ?? 0);
        if (data.stats) setStats(data.stats);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [level, pos, search, page]);

  // Reset page when filters change
  useEffect(() => { setPage(1); }, [level, pos, search]);

  const speak = (word: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const u = new SpeechSynthesisUtterance(word);
      u.lang = "en-US";
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar user={null} />
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Header */}
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: "0.375rem" }}>Từ vựng 📖</h1>
          <p style={{ color: "hsl(var(--text-muted))" }}>
            {total} từ vựng theo cấp độ CEFR — có phiên âm và ví dụ thực tế
          </p>
        </div>

        {/* Search & Filter */}
        <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
          <input
            className="input-field"
            style={{ flex: 1, minWidth: "200px" }}
            placeholder="🔍  Tìm từ vựng... (e.g. accomplish)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select className="input-field" style={{ width: "auto", minWidth: "130px", cursor: "pointer" }} value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="">Cấp độ</option>
            {["A1","A2","B1","B2","C1","C2"].map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <select className="input-field" style={{ width: "auto", minWidth: "140px", cursor: "pointer" }} value={pos} onChange={(e) => setPos(e.target.value)}>
            <option value="">Loại từ</option>
            {["noun","verb","adjective","adverb","phrase","exclamation"].map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        {/* Stats bar */}
        <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1rem 1.5rem", marginBottom: "1.5rem", display: "flex", gap: "2rem", flexWrap: "wrap" }}>
          <div>
            <div style={{ fontSize: "1.25rem", fontWeight: 800, color: "hsl(var(--primary))" }}>{total}</div>
            <div style={{ fontSize: "0.75rem", color: "hsl(var(--text-muted))" }}>Tổng từ vựng</div>
          </div>
          {Object.entries(stats).map(([lvl, count]) => (
            <div key={lvl}>
              <div style={{ fontSize: "1.25rem", fontWeight: 800, color: "hsl(var(--text))" }}>{count}</div>
              <div style={{ fontSize: "0.75rem", color: "hsl(var(--text-muted))" }}>Cấp {lvl}</div>
            </div>
          ))}
        </div>

        {/* Vocab grid */}
        {loading && vocab.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "hsl(var(--text-muted))" }}>Đang tải...</div>
        ) : vocab.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "hsl(var(--text-muted))" }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🔍</div>
            <p>Không tìm thấy từ vựng phù hợp.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1rem" }}>
            {vocab.map((v: any) => {
              const levelCode = v.level?.code ?? v.levelId ?? "";
              const posColor = POS_COLORS[v.partOfSpeech] ?? "hsl(var(--text-muted))";
              const tags: string[] = (() => { try { return JSON.parse(v.tags ?? "[]"); } catch { return []; } })();
              return (
                <div key={v.id} className="glass card-hover" style={{ borderRadius: "var(--radius-lg)", padding: "1.5rem", position: "relative", overflow: "hidden" }}>
                  {/* Top row */}
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                    <div>
                      <div style={{ fontSize: "1.3rem", fontWeight: 800, letterSpacing: "-0.01em", marginBottom: "0.15rem" }}>{v.word}</div>
                      <div style={{ fontSize: "0.82rem", color: "hsl(var(--text-muted))", fontFamily: "monospace" }}>{v.phonetic}</div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.375rem" }}>
                      {levelCode && (
                        <span className={LEVEL_COLORS[levelCode]} style={{ padding: "0.2rem 0.5rem", borderRadius: "9999px", fontSize: "0.7rem", fontWeight: 700 }}>{levelCode}</span>
                      )}
                      <button
                        onClick={() => speak(v.word)}
                        style={{ background: "hsl(var(--primary) / 0.1)", border: "1px solid hsl(var(--primary) / 0.2)", borderRadius: "50%", width: "30px", height: "30px", display: "grid", placeItems: "center", cursor: "pointer", color: "hsl(var(--primary))" }}
                        title="Nghe phát âm"
                      >
                        <Volume2 size={13} />
                      </button>
                    </div>
                  </div>

                  {/* POS */}
                  <div style={{ marginBottom: "0.75rem" }}>
                    <span style={{ fontSize: "0.7rem", fontWeight: 600, fontStyle: "italic", color: posColor, background: `${posColor}15`, padding: "0.15rem 0.5rem", borderRadius: "4px" }}>
                      {v.partOfSpeech}
                    </span>
                  </div>

                  {/* Definitions */}
                  <div style={{ marginBottom: "0.75rem" }}>
                    <div style={{ fontSize: "0.85rem", fontWeight: 500, marginBottom: "0.2rem", lineHeight: 1.5 }}>{v.definitionEn}</div>
                    <div style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))", lineHeight: 1.5 }}>🇻🇳 {v.definitionVi}</div>
                  </div>

                  {/* Example */}
                  {v.exampleEn && (
                    <div style={{ background: "hsl(var(--bg-hover))", borderRadius: "var(--radius-sm)", padding: "0.75rem", marginBottom: "0.875rem", borderLeft: "3px solid hsl(var(--primary) / 0.4)" }}>
                      <div style={{ fontSize: "0.8rem", fontStyle: "italic", marginBottom: "0.2rem" }}>"{v.exampleEn}"</div>
                      {v.exampleVi && <div style={{ fontSize: "0.75rem", color: "hsl(var(--text-muted))" }}>{v.exampleVi}</div>}
                    </div>
                  )}

                  {/* Tags + Flashcard */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", gap: "0.375rem", flexWrap: "wrap" }}>
                      {tags.map((tag: string) => (
                        <span key={tag} style={{ fontSize: "0.65rem", padding: "0.15rem 0.5rem", borderRadius: "9999px", background: "hsl(var(--bg-card))", border: "1px solid hsl(var(--border))", color: "hsl(var(--text-muted))" }}>
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <button className="btn-primary" style={{ padding: "0.3rem 0.75rem", fontSize: "0.72rem" }}>
                      + Flashcard
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Load more */}
        {vocab.length < total && (
          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <button className="btn-ghost" style={{ padding: "0.75rem 2rem" }} onClick={() => setPage(p => p + 1)} disabled={loading}>
              {loading ? "Đang tải..." : `Tải thêm (${total - vocab.length} từ còn lại)`}
              <ChevronDown size={15} style={{ marginLeft: "4px" }} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
