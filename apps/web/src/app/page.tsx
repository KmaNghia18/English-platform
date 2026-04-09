"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import {
  BookOpen, Brain, MessageSquare, Trophy,
  Zap, Target, TrendingUp, Star, ArrowRight,
  CheckCircle
} from "lucide-react";

const CEFR_LEVELS = [
  { code: "A1", label: "Beginner", labelVi: "Sơ cấp", color: "var(--level-a1)", topics: "Greetings, numbers, colors", total: 24 },
  { code: "A2", label: "Elementary", labelVi: "Tiền trung cấp", color: "var(--level-a2)", topics: "Family, food, shopping", total: 30 },
  { code: "B1", label: "Intermediate", labelVi: "Trung cấp", color: "var(--level-b1)", topics: "Travel, work, opinions", total: 36 },
  { code: "B2", label: "Upper-Intermediate", labelVi: "Trung cao cấp", color: "var(--level-b2)", topics: "Media, culture, debates", total: 42 },
  { code: "C1", label: "Advanced", labelVi: "Cao cấp", color: "var(--level-c1)", topics: "Academic, business, idioms", total: 48 },
  { code: "C2", label: "Proficient", labelVi: "Thành thạo", color: "var(--level-c2)", topics: "Literature, nuance, mastery", total: 36 },
];

const FEATURES = [
  {
    icon: BookOpen,
    key: "feature_levels",
    color: "hsl(var(--primary))",
    bg: "hsl(var(--primary) / 0.1)",
  },
  {
    icon: MessageSquare,
    key: "feature_ai",
    color: "hsl(var(--secondary))",
    bg: "hsl(var(--secondary) / 0.1)",
  },
  {
    icon: Brain,
    key: "feature_srs",
    color: "hsl(var(--accent))",
    bg: "hsl(var(--accent) / 0.1)",
  },
  {
    icon: Trophy,
    key: "feature_gamification",
    color: "hsl(var(--level-b1))",
    bg: "hsl(var(--level-b1) / 0.1)",
  },
];

const STATS = [
  { value: "50K+", key: "stats_learners", icon: Target },
  { value: "216", key: "stats_lessons", icon: BookOpen },
  { value: "5,000+", key: "stats_words", icon: Star },
];

export default function HomePage() {
  const t = useTranslations("home");
  const tCommon = useTranslations("common");

  // Read user from cookies client-side
  const getCookie = (name: string) => {
    if (typeof document === "undefined") return undefined;
    return document.cookie.split("; ").find((r) => r.startsWith(name + "="))?.split("=")[1];
  };
  const userName = decodeURIComponent(getCookie("user_name") ?? "") || undefined;
  const userLevel = getCookie("user_level") || undefined;
  const navUser = userName ? { name: userName, email: "", currentLevel: userLevel } : null;

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navbar user={navUser} />

      {/* Hero Section */}
      <section
        className="gradient-hero"
        style={{
          padding: "5rem 1.5rem 6rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative blobs */}
        <div
          style={{
            position: "absolute",
            top: "-10rem",
            left: "50%",
            transform: "translateX(-50%)",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background: "hsl(var(--primary) / 0.08)",
            filter: "blur(80px)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{ maxWidth: "760px", margin: "0 auto", position: "relative" }}
        >
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "hsl(var(--primary) / 0.1)",
              border: "1px solid hsl(var(--primary) / 0.3)",
              borderRadius: "9999px",
              padding: "0.375rem 1rem",
              fontSize: "0.8rem",
              fontWeight: 600,
              color: "hsl(var(--primary))",
              marginBottom: "1.5rem",
            }}
          >
            <Zap size={13} />
            Powered by Claude AI · CEFR A1–C2
          </div>

          <h1
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              marginBottom: "1.25rem",
              letterSpacing: "-0.02em",
            }}
          >
            <span className="gradient-text">{t("hero_title")}</span>
          </h1>

          <p
            style={{
              fontSize: "1.1rem",
              color: "hsl(var(--text-muted))",
              maxWidth: "560px",
              margin: "0 auto 2rem",
              lineHeight: 1.7,
            }}
          >
            {t("hero_subtitle")}
          </p>

          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link href="/register" className="btn-primary" style={{ fontSize: "1rem", padding: "0.75rem 2rem" }}>
              {t("cta_start")}
              <ArrowRight size={16} />
            </Link>
            <Link href="/placement-test" className="btn-ghost" style={{ fontSize: "1rem", padding: "0.75rem 2rem" }}>
              {t("cta_placement")}
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            maxWidth: "640px",
            margin: "3.5rem auto 0",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1rem",
          }}
        >
          {STATS.map(({ value, key, icon: Icon }) => (
            <div
              key={key}
              className="glass"
              style={{
                borderRadius: "var(--radius)",
                padding: "1.25rem 1rem",
                textAlign: "center",
              }}
            >
              <Icon size={20} style={{ color: "hsl(var(--primary))", margin: "0 auto 0.5rem" }} />
              <div style={{ fontSize: "1.6rem", fontWeight: 800, lineHeight: 1 }}>{value}</div>
              <div style={{ fontSize: "0.75rem", color: "hsl(var(--text-muted))", marginTop: "0.25rem" }}>
                {t(key as any)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CEFR Level Grid */}
      <section style={{ padding: "4rem 1.5rem", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <h2 style={{ fontSize: "1.8rem", fontWeight: 700, marginBottom: "0.5rem" }}>
            Lộ Trình Học Chuẩn CEFR
          </h2>
          <p style={{ color: "hsl(var(--text-muted))" }}>
            Từ người mới bắt đầu đến thành thạo hoàn toàn — có lộ trình rõ ràng
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1rem",
          }}
        >
          {CEFR_LEVELS.map((level, index) => (
            <Link
              key={level.code}
              href={`/levels/${level.code.toLowerCase()}`}
              className="card-hover glass"
              style={{
                borderRadius: "var(--radius-lg)",
                padding: "1.5rem",
                textDecoration: "none",
                display: "block",
                animationDelay: `${index * 0.05}s`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                <span
                  style={{
                    padding: "0.35rem 0.85rem",
                    borderRadius: "9999px",
                    fontSize: "0.85rem",
                    fontWeight: 800,
                    background: `hsl(${level.color} / 0.15)`,
                    color: `hsl(${level.color})`,
                    border: `1px solid hsl(${level.color} / 0.3)`,
                  }}
                >
                  {level.code}
                </span>
                <span style={{ fontSize: "0.75rem", color: "hsl(var(--text-muted))" }}>
                  {level.total} bài
                </span>
              </div>

              <div style={{ marginBottom: "0.5rem" }}>
                <div style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "0.15rem" }}>
                  {level.label}
                </div>
                <div style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))" }}>
                  {level.labelVi}
                </div>
              </div>

              <p style={{ fontSize: "0.8rem", color: "hsl(var(--text-muted))", marginBottom: "1rem" }}>
                {level.topics}
              </p>

              <div
                style={{
                  fontSize: "0.75rem",
                  color: `hsl(${level.color})`,
                  display: "flex",
                  alignItems: "center",
                  gap: "0.25rem",
                  fontWeight: 600,
                }}
              >
                Xem bài học <ArrowRight size={12} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section
        style={{
          padding: "4rem 1.5rem",
          background: "hsl(var(--bg-card) / 0.3)",
        }}
      >
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <h2 style={{ fontSize: "1.8rem", fontWeight: 700, marginBottom: "0.5rem" }}>
              {t("features_title")}
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: "1rem",
            }}
          >
            {FEATURES.map(({ icon: Icon, key, color, bg }) => (
              <div
                key={key}
                className="glass card-hover"
                style={{
                  borderRadius: "var(--radius-lg)",
                  padding: "1.75rem 1.5rem",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    background: bg,
                    display: "grid",
                    placeItems: "center",
                    margin: "0 auto 1rem",
                  }}
                >
                  <Icon size={24} style={{ color }} />
                </div>
                <h3 style={{ fontWeight: 700, marginBottom: "0.5rem", fontSize: "0.95rem" }}>
                  {t(key as any)}
                </h3>
                <p style={{ fontSize: "0.82rem", color: "hsl(var(--text-muted))", lineHeight: 1.6 }}>
                  {t(`${key}_desc` as any)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: "5rem 1.5rem", textAlign: "center" }}>
        <div
          className="glass"
          style={{
            maxWidth: "680px",
            margin: "0 auto",
            borderRadius: "var(--radius-xl)",
            padding: "3rem 2rem",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg, hsl(var(--primary) / 0.06), hsl(var(--secondary) / 0.06))",
            }}
          />
          <div style={{ position: "relative" }}>
            <TrendingUp
              size={40}
              style={{ color: "hsl(var(--primary))", margin: "0 auto 1rem" }}
            />
            <h2 style={{ fontSize: "1.6rem", fontWeight: 800, marginBottom: "0.75rem" }}>
              Bắt đầu hành trình học tiếng Anh của bạn ngay hôm nay
            </h2>
            <p style={{ color: "hsl(var(--text-muted))", marginBottom: "1.5rem" }}>
              Hoàn toàn miễn phí. Không cần thẻ tín dụng.
            </p>
            <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", flexWrap: "wrap" }}>
              {["AI Feedback", "SRS Flashcards", "CEFR Certified Path", "Progress Tracking"].map((f) => (
                <span
                  key={f}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.25rem",
                    fontSize: "0.75rem",
                    color: "hsl(var(--text-muted))",
                  }}
                >
                  <CheckCircle size={13} style={{ color: "hsl(var(--accent))" }} />
                  {f}
                </span>
              ))}
            </div>
            <div style={{ marginTop: "1.5rem" }}>
              <Link href="/register" className="btn-primary" style={{ fontSize: "1rem", padding: "0.875rem 2.5rem" }}>
                Tạo tài khoản miễn phí
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid hsl(var(--border) / 0.5)",
          padding: "2rem 1.5rem",
          textAlign: "center",
          color: "hsl(var(--text-muted))",
          fontSize: "0.8rem",
        }}
      >
        © {new Date().getFullYear()} English Platform. Made with ❤️ for Vietnamese learners.
      </footer>
    </div>
  );
}
