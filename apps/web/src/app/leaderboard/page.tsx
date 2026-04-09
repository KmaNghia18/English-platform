import { cookies } from "next/headers";
import { Navbar } from "@/components/Navbar";
import { Trophy, Flame, Star, TrendingUp, Medal, Crown } from "lucide-react";

const MOCK_LEADERS = [
  { rank: 1, name: "Minh Tuấn", avatar: "MT", level: "C1", xp: 12450, streak: 87, country: "VN" },
  { rank: 2, name: "Sarah K.", avatar: "SK", level: "B2", xp: 11200, streak: 62, country: "US" },
  { rank: 3, name: "Thanh Hà", avatar: "TH", level: "B2", xp: 10890, streak: 45, country: "VN" },
  { rank: 4, name: "Nguyễn Văn A", avatar: "NA", level: "B1", xp: 2840, streak: 12, country: "VN", isMe: true },
  { rank: 5, name: "Linh Phương", avatar: "LP", level: "B1", xp: 9720, streak: 38, country: "VN" },
  { rank: 6, name: "James W.", avatar: "JW", level: "C1", xp: 9100, streak: 71, country: "GB" },
  { rank: 7, name: "Bảo An", avatar: "BA", level: "A2", xp: 8650, streak: 29, country: "VN" },
  { rank: 8, name: "Hương Giang", avatar: "HG", level: "B1", xp: 7900, streak: 33, country: "VN" },
  { rank: 9, name: "Kim Loan", avatar: "KL", level: "B2", xp: 7200, streak: 19, country: "VN" },
  { rank: 10, name: "Alex M.", avatar: "AM", level: "A2", xp: 6850, streak: 25, country: "AU" },
];

// Country flag emoji lookup
const COUNTRY_FLAGS: Record<string, string> = {
  VN: "\u{1F1FB}\u{1F1F3}",
  US: "\u{1F1FA}\u{1F1F8}",
  GB: "\u{1F1EC}\u{1F1E7}",
  AU: "\u{1F1E6}\u{1F1FA}",
  JP: "\u{1F1EF}\u{1F1F5}",
  KR: "\u{1F1F0}\u{1F1F7}",
  CN: "\u{1F1E8}\u{1F1F3}",
  FR: "\u{1F1EB}\u{1F1F7}",
  DE: "\u{1F1E9}\u{1F1EA}",
};

function flag(code: string): string {
  return COUNTRY_FLAGS[code.toUpperCase()] ?? code;
}

const LEVEL_COLORS: Record<string, string> = {
  A1: "badge-a1", A2: "badge-a2", B1: "badge-b1",
  B2: "badge-b2", C1: "badge-c1", C2: "badge-c2",
};

const RANK_STYLES: Record<number, { bg: string; color: string; icon: React.ReactNode }> = {
  1: { bg: "linear-gradient(135deg, #f59e0b, #fbbf24)", color: "#92400e", icon: <Crown size={16} /> },
  2: { bg: "linear-gradient(135deg, #94a3b8, #cbd5e1)", color: "#1e293b", icon: <Medal size={16} /> },
  3: { bg: "linear-gradient(135deg, #92400e, #b45309)", color: "#fff", icon: <Medal size={16} /> },
};

const TABS = [
  { id: "weekly", label: "Tuần này" },
  { id: "monthly", label: "Tháng này" },
  { id: "alltime", label: "Tất cả" },
];

export default async function LeaderboardPage() {
  const cookieStore = await cookies();
  const userName = cookieStore.get("user_name")?.value ?? undefined;
  const userLevel = cookieStore.get("user_level")?.value ?? undefined;
  const navUser = userName ? { name: userName, email: "", currentLevel: userLevel } : null;

  const top3 = MOCK_LEADERS.slice(0, 3);
  const rest = MOCK_LEADERS.slice(3);
  const myEntry = MOCK_LEADERS.find((l) => l.isMe);

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar user={navUser} />

      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>🏆</div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: "0.375rem" }}>Bảng Xếp Hạng</h1>
          <p style={{ color: "hsl(var(--text-muted))" }}>Cạnh tranh lành mạnh với cộng đồng học viên toàn cầu</p>
        </div>

        {/* Tab selector */}
        <div style={{ display: "flex", gap: "0.375rem", background: "hsl(var(--bg-card))", padding: "0.3rem", borderRadius: "var(--radius)", marginBottom: "2rem" }}>
          {TABS.map((tab, i) => (
            <button
              key={tab.id}
              style={{
                flex: 1,
                padding: "0.5rem",
                borderRadius: "calc(var(--radius) - 2px)",
                border: "none",
                background: i === 0 ? "hsl(var(--primary))" : "transparent",
                color: i === 0 ? "white" : "hsl(var(--text-muted))",
                fontWeight: i === 0 ? 700 : 400,
                fontSize: "0.82rem",
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* My rank banner */}
        {myEntry && (
          <div
            className="glass"
            style={{
              borderRadius: "var(--radius-lg)",
              padding: "1rem 1.25rem",
              marginBottom: "1.5rem",
              background: "linear-gradient(135deg, hsl(var(--primary) / 0.1), hsl(var(--secondary) / 0.05))",
              border: "1px solid hsl(var(--primary) / 0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <span style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))", fontWeight: 600 }}>Vị trí của bạn</span>
              <span style={{ fontSize: "1.5rem", fontWeight: 900, color: "hsl(var(--primary))" }}>#{myEntry.rank}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontWeight: 800, color: "hsl(var(--level-b1))" }}>{myEntry.xp.toLocaleString()}</div>
                <div style={{ fontSize: "0.7rem", color: "hsl(var(--text-muted))" }}>XP</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontWeight: 800, color: "hsl(25 95% 53%)" }}>{myEntry.streak}</div>
                <div style={{ fontSize: "0.7rem", color: "hsl(var(--text-muted))" }}>🔥 ngày</div>
              </div>
            </div>
            <div style={{ fontSize: "0.78rem", color: "hsl(var(--text-muted))" }}>
              Cần <strong style={{ color: "hsl(var(--primary))" }}>6,880 XP</strong> nữa để lên #3
            </div>
          </div>
        )}

        {/* Podium top 3 */}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "1rem", marginBottom: "2rem" }}>
          {[top3[1], top3[0], top3[2]].map((leader, i) => {
            const realRank = i === 0 ? 2 : i === 1 ? 1 : 3;
            const heights = ["120px", "150px", "100px"];
            const style = RANK_STYLES[realRank];
            return (
              <div key={leader.rank} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", flex: 1 }}>
                <div
                  style={{
                    width: "52px", height: "52px",
                    borderRadius: "50%",
                    background: style.bg,
                    display: "grid", placeItems: "center",
                    fontSize: "1rem",
                    fontWeight: 800,
                    color: style.color,
                    border: "3px solid hsl(var(--border))",
                    position: "relative",
                  }}
                >
                  {leader.avatar}
                  <div style={{ position: "absolute", top: "-8px", right: "-4px", background: style.bg, borderRadius: "50%", width: "20px", height: "20px", display: "grid", placeItems: "center", color: style.color, fontSize: "0.65rem" }}>
                    {style.icon}
                  </div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "0.78rem", fontWeight: 700 }}>{leader.name}</div>
                  <div style={{ fontSize: "0.7rem", color: "hsl(var(--text-muted))" }}>{flag(leader.country)}</div>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: heights[i],
                    background: style.bg,
                    borderRadius: "var(--radius) var(--radius) 0 0",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.25rem",
                  }}
                >
                  <span style={{ fontSize: "1.1rem", fontWeight: 900, color: style.color }}>#{realRank}</span>
                  <span style={{ fontSize: "0.7rem", color: style.color, fontWeight: 600 }}>{leader.xp.toLocaleString()} XP</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rest of leaderboard */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {rest.map((leader) => (
            <div
              key={leader.rank}
              className={leader.isMe ? "" : "glass card-hover"}
              style={{
                borderRadius: "var(--radius)",
                padding: "0.875rem 1.25rem",
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                background: leader.isMe ? "hsl(var(--primary) / 0.1)" : undefined,
                border: leader.isMe ? "1px solid hsl(var(--primary) / 0.4)" : undefined,
              }}
            >
              {/* Rank */}
              <span style={{ width: "28px", fontWeight: 800, fontSize: "1rem", color: "hsl(var(--text-muted))", textAlign: "center", flexShrink: 0 }}>
                #{leader.rank}
              </span>

              {/* Avatar */}
              <div style={{
                width: "38px", height: "38px",
                borderRadius: "50%",
                background: leader.isMe ? "hsl(var(--primary) / 0.2)" : "hsl(var(--bg-hover))",
                display: "grid", placeItems: "center",
                fontWeight: 700,
                fontSize: "0.8rem",
                flexShrink: 0,
                color: leader.isMe ? "hsl(var(--primary))" : "hsl(var(--text-muted))",
                border: leader.isMe ? "2px solid hsl(var(--primary) / 0.5)" : "none",
              }}>
                {leader.avatar}
              </div>

              {/* Name + country */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: leader.isMe ? 700 : 500, fontSize: "0.9rem", display: "flex", alignItems: "center", gap: "0.375rem" }}>
                  {flag(leader.country)} {leader.name}
                  {leader.isMe && <span style={{ fontSize: "0.65rem", background: "hsl(var(--primary) / 0.15)", color: "hsl(var(--primary))", padding: "0.1rem 0.4rem", borderRadius: "4px", fontWeight: 700 }}>YOU</span>}
                </div>
                <span className={LEVEL_COLORS[leader.level]} style={{ fontSize: "0.68rem", fontWeight: 700, padding: "0.1rem 0.4rem", borderRadius: "4px" }}>
                  {leader.level}
                </span>
              </div>

              {/* Stats */}
              <div style={{ display: "flex", gap: "1.25rem", alignItems: "center", flexShrink: 0 }}>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "0.85rem", fontWeight: 800, color: "hsl(var(--level-b1))" }}>
                    {leader.xp.toLocaleString()}
                  </div>
                  <div style={{ fontSize: "0.68rem", color: "hsl(var(--text-muted))" }}>XP</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "0.85rem", fontWeight: 800, color: "hsl(25 95% 53%)" }}>
                    {leader.streak}🔥
                  </div>
                  <div style={{ fontSize: "0.68rem", color: "hsl(var(--text-muted))" }}>days</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
