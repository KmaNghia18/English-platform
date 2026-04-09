"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, Loader2, CheckCircle, AlertCircle } from "lucide-react";

const PASSWORD_RULES = [
  { label: "Ít nhất 8 ký tự", test: (p: string) => p.length >= 8 },
  { label: "Có chữ hoa", test: (p: string) => /[A-Z]/.test(p) },
  { label: "Có chữ số", test: (p: string) => /\d/.test(p) },
];

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Đăng ký thất bại");
        return;
      }
      // Success — redirect to dashboard
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Không thể kết nối server. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "1.5rem" }}
      className="gradient-hero"
    >
      <div style={{ width: "100%", maxWidth: "420px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem", display: "inline-block" }}>📚</div>
            <span style={{ display: "block", fontWeight: 800, fontSize: "1.3rem" }} className="gradient-text">
              EnglishAI
            </span>
          </Link>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 700, marginTop: "1rem", marginBottom: "0.375rem" }}>
            Tạo tài khoản
          </h1>
          <p style={{ color: "hsl(var(--text-muted))", fontSize: "0.875rem" }}>
            Miễn phí · Không cần thẻ tín dụng
          </p>
        </div>

        <div className="glass-strong" style={{ borderRadius: "var(--radius-xl)", padding: "2rem" }}>
          <button className="btn-ghost" style={{ width: "100%", justifyContent: "center", marginBottom: "1.25rem", opacity: 0.6, cursor: "not-allowed" }} disabled>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
              <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            Tiếp tục với Google (coming soon)
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
            <div style={{ flex: 1, height: "1px", background: "hsl(var(--border))" }} />
            <span style={{ fontSize: "0.75rem", color: "hsl(var(--text-muted))" }}>hoặc</span>
            <div style={{ flex: 1, height: "1px", background: "hsl(var(--border))" }} />
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {error && (
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1rem", background: "hsl(var(--error) / 0.1)", border: "1px solid hsl(var(--error) / 0.3)", borderRadius: "var(--radius)", color: "hsl(var(--error))", fontSize: "0.82rem", fontWeight: 500 }}>
                <AlertCircle size={14} />
                {error}
              </div>
            )}
            {/* Name */}
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 500, marginBottom: "0.375rem", color: "hsl(var(--text-muted))" }}>
                Họ và tên
              </label>
              <div style={{ position: "relative" }}>
                <User size={16} style={{ position: "absolute", left: "0.875rem", top: "50%", transform: "translateY(-50%)", color: "hsl(var(--text-muted))", pointerEvents: "none" }} />
                <input
                  type="text"
                  className="input-field"
                  style={{ paddingLeft: "2.5rem" }}
                  placeholder="Nguyễn Văn A"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 500, marginBottom: "0.375rem", color: "hsl(var(--text-muted))" }}>
                Email
              </label>
              <div style={{ position: "relative" }}>
                <Mail size={16} style={{ position: "absolute", left: "0.875rem", top: "50%", transform: "translateY(-50%)", color: "hsl(var(--text-muted))", pointerEvents: "none" }} />
                <input
                  type="email"
                  className="input-field"
                  style={{ paddingLeft: "2.5rem" }}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 500, marginBottom: "0.375rem", color: "hsl(var(--text-muted))" }}>
                Mật khẩu
              </label>
              <div style={{ position: "relative" }}>
                <Lock size={16} style={{ position: "absolute", left: "0.875rem", top: "50%", transform: "translateY(-50%)", color: "hsl(var(--text-muted))", pointerEvents: "none" }} />
                <input
                  type={showPassword ? "text" : "password"}
                  className="input-field"
                  style={{ paddingLeft: "2.5rem", paddingRight: "2.5rem" }}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: "absolute", right: "0.875rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "hsl(var(--text-muted))", cursor: "pointer", padding: 0 }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {/* Password strength */}
              {form.password && (
                <div style={{ marginTop: "0.5rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                  {PASSWORD_RULES.map((rule) => {
                    const ok = rule.test(form.password);
                    return (
                      <div key={rule.label} style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.72rem", color: ok ? "hsl(var(--success))" : "hsl(var(--text-muted))" }}>
                        <CheckCircle size={11} style={{ opacity: ok ? 1 : 0.4 }} />
                        {rule.label}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <p style={{ fontSize: "0.75rem", color: "hsl(var(--text-muted))", lineHeight: 1.5 }}>
              Bằng cách đăng ký, bạn đồng ý với{" "}
              <Link href="/terms" style={{ color: "hsl(var(--primary))", textDecoration: "none" }}>Điều khoản sử dụng</Link>{" "}
              và{" "}
              <Link href="/privacy" style={{ color: "hsl(var(--primary))", textDecoration: "none" }}>Chính sách bảo mật</Link>.
            </p>

            <button
              type="submit"
              className="btn-primary"
              style={{ width: "100%", justifyContent: "center" }}
              disabled={loading}
            >
              {loading ? <Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} /> : <ArrowRight size={16} />}
              {loading ? "Đang tạo tài khoản..." : "Bắt đầu học ngay hôm nay"}
            </button>
          </form>

          <p style={{ textAlign: "center", fontSize: "0.82rem", color: "hsl(var(--text-muted))", marginTop: "1.25rem" }}>
            Đã có tài khoản?{" "}
            <Link href="/login" style={{ color: "hsl(var(--primary))", fontWeight: 600, textDecoration: "none" }}>
              Đăng nhập
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
