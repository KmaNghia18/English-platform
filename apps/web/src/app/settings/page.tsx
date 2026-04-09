"use client";
import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Settings, Save, CheckCircle, User, Target, BookOpen, Loader2 } from "lucide-react";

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

const DAILY_GOALS = [5, 10, 15, 20, 30, 45, 60];

export default function SettingsPage() {
  const getCookie = (n:string) => typeof document!=="undefined"
    ? decodeURIComponent(document.cookie.split("; ").find(r=>r.startsWith(n+"="))?.split("=")[1]??"") : "";
  const cookieLevel = (getCookie("user_level") || "A1") as Level;
  const cookieName  = getCookie("user_name") || "";
  const navUser = cookieName ? { name: cookieName, email: "", currentLevel: cookieLevel } : null;

  const [name,         setName]         = useState(cookieName);
  const [currentLevel, setCurrentLevel] = useState<Level>(cookieLevel);
  const [targetLevel,  setTargetLevel]  = useState<Level>("B2");
  const [dailyGoal,    setDailyGoal]    = useState(15);
  const [loading,      setLoading]      = useState(true);
  const [saving,       setSaving]       = useState(false);
  const [saved,        setSaved]        = useState(false);
  const [error,        setError]        = useState("");
  const [isLoggedIn,   setIsLoggedIn]   = useState(false);

  // Load from API on mount
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/user/settings");
        if (res.ok) {
          const d = await res.json();
          if (d.ok && d.user) {
            setName(d.user.name || "");
            setCurrentLevel(d.user.currentLevel as Level);
            setTargetLevel(d.user.targetLevel as Level);
            setDailyGoal(d.user.dailyGoalMinutes || 15);
            setIsLoggedIn(true);
          }
        }
      } catch {}
      setLoading(false);
    })();
  }, []);

  const save = async () => {
    setSaving(true); setError(""); setSaved(false);
    try {
      const res = await fetch("/api/user/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, currentLevel, targetLevel, dailyGoalMinutes: dailyGoal }),
      });
      const d = await res.json();
      if (!d.ok) throw new Error(d.error || "Lưu thất bại");
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
      // Reload page to sync navbar
      setTimeout(() => window.location.reload(), 1200);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar user={navUser} />
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "70vh" }}>
        <Loader2 size={32} style={{ animation: "spin 1s linear infinite", color: "hsl(var(--primary))" }} />
      </div>
      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar user={navUser} />
      <div style={{ maxWidth: "640px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>⚙️</div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "0.375rem" }}>Cài Đặt</h1>
          <p style={{ fontSize: "0.88rem", color: "hsl(var(--text-muted))" }}>Tuỳ chỉnh hành trình học tiếng Anh của bạn</p>
        </div>

        {!isLoggedIn && (
          <div style={{ borderRadius: "var(--radius-lg)", padding: "1.125rem 1.5rem", background: "hsl(var(--warning) / 0.1)", border: "1px solid hsl(var(--warning) / 0.3)", marginBottom: "1.5rem", fontSize: "0.85rem", color: "hsl(var(--warning))", textAlign: "center" }}>
            ⚠️ Bạn chưa đăng nhập. <a href="/login" style={{ color: "hsl(var(--primary))", fontWeight: 700 }}>Đăng nhập</a> để lưu cài đặt.
          </div>
        )}

        {/* Profile */}
        <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.5rem", marginBottom: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.125rem", fontWeight: 700, fontSize: "0.88rem" }}>
            <User size={15} style={{ color: "hsl(var(--primary))" }} /> Thông tin cá nhân
          </div>
          <div style={{ marginBottom: "0.875rem" }}>
            <label style={{ fontSize: "0.78rem", fontWeight: 600, color: "hsl(var(--text-muted))", display: "block", marginBottom: "0.375rem" }}>
              Tên hiển thị
            </label>
            <input value={name} onChange={e => setName(e.target.value)}
              placeholder="Nhập tên của bạn..." className="input-field"
              style={{ width: "100%", padding: "0.625rem 0.875rem" }} />
          </div>
        </div>

        {/* Current Level */}
        <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.5rem", marginBottom: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.125rem", fontWeight: 700, fontSize: "0.88rem" }}>
            <BookOpen size={15} style={{ color: "hsl(var(--primary))" }} /> Cấp độ hiện tại
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: "0.4rem", marginBottom: "0.625rem" }}>
            {LEVELS.map(lvl => {
              const m = LEVEL_META[lvl];
              const sel = currentLevel === lvl;
              return (
                <button key={lvl} onClick={() => setCurrentLevel(lvl)}
                  style={{ padding: "0.5rem 0.25rem", borderRadius: "var(--radius-sm)", border: `2px solid ${sel ? m.color : "hsl(var(--border))"}`, background: sel ? `${m.color}18` : "transparent", cursor: "pointer", transition: "all 0.15s" }}>
                  <span className={m.badge} style={{ display: "block", fontSize: "0.78rem", fontWeight: 800 }}>{lvl}</span>
                  <div style={{ fontSize: "0.55rem", color: "hsl(var(--text-muted))", marginTop: "0.15rem" }}>{m.label.split("-")[0]}</div>
                </button>
              );
            })}
          </div>
          <div style={{ fontSize: "0.75rem", color: "hsl(var(--text-muted))" }}>
            Chọn cấp độ thực tế của bạn để nhận bài học phù hợp.
          </div>
        </div>

        {/* Target Level */}
        <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.5rem", marginBottom: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.125rem", fontWeight: 700, fontSize: "0.88rem" }}>
            <Target size={15} style={{ color: "hsl(var(--accent))" }} /> Mục tiêu CEFR
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: "0.4rem", marginBottom: "0.625rem" }}>
            {LEVELS.map(lvl => {
              const m = LEVEL_META[lvl];
              const sel = targetLevel === lvl;
              return (
                <button key={lvl} onClick={() => setTargetLevel(lvl)}
                  style={{ padding: "0.5rem 0.25rem", borderRadius: "var(--radius-sm)", border: `2px solid ${sel ? m.color : "hsl(var(--border))"}`, background: sel ? `${m.color}18` : "transparent", cursor: "pointer", transition: "all 0.15s" }}>
                  <span className={m.badge} style={{ display: "block", fontSize: "0.78rem", fontWeight: 800 }}>{lvl}</span>
                </button>
              );
            })}
          </div>
          <div style={{ fontSize: "0.75rem", color: "hsl(var(--text-muted))" }}>
            Mục tiêu bạn muốn đạt được (hệ thống điều chỉnh lộ trình học).
          </div>
        </div>

        {/* Daily Goal */}
        <div className="glass" style={{ borderRadius: "var(--radius-lg)", padding: "1.5rem", marginBottom: "1.75rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", fontWeight: 700, fontSize: "0.88rem" }}>
            <Target size={15} style={{ color: "hsl(var(--level-b1))" }} /> Mục tiêu học mỗi ngày
          </div>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {DAILY_GOALS.map(g => {
              const sel = dailyGoal === g;
              return (
                <button key={g} onClick={() => setDailyGoal(g)}
                  style={{ padding: "0.5rem 1rem", borderRadius: "var(--radius-sm)", border: `2px solid ${sel ? "hsl(var(--accent))" : "hsl(var(--border))"}`, background: sel ? "hsl(var(--accent) / 0.15)" : "transparent", cursor: "pointer", fontSize: "0.82rem", fontWeight: sel ? 700 : 400, color: sel ? "hsl(var(--accent))" : "hsl(var(--text-muted))", transition: "all 0.15s" }}>
                  {g} phút
                </button>
              );
            })}
          </div>
        </div>

        {/* Save button */}
        {error && <div style={{ marginBottom: "0.875rem", color: "hsl(var(--error))", fontSize: "0.82rem", textAlign: "center" }}>{error}</div>}

        <button onClick={save} disabled={saving || !isLoggedIn} className="btn-primary"
          style={{ width: "100%", padding: "0.875rem", fontSize: "1rem", justifyContent: "center" }}>
          {saving ? <><Loader2 size={17} style={{ animation: "spin 1s linear infinite" }} /> Đang lưu...</>
           : saved  ? <><CheckCircle size={17} /> Đã lưu thành công!</>
           : <><Save size={17} /> Lưu cài đặt</>}
        </button>

        <div style={{ marginTop: "0.75rem", textAlign: "center", fontSize: "0.75rem", color: "hsl(var(--text-muted))" }}>
          Thay đổi sẽ được áp dụng ngay và đồng bộ trên tất cả trang.
        </div>

      </div>
      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
