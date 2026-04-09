"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import {
  BookOpen, Layers, Brain, BarChart3, Trophy,
  MessageSquare, Menu, X, Globe, LogOut, User, PenLine,
  Mic, BookMarked, Gamepad2, Headphones, Settings, Home, LayoutDashboard
} from "lucide-react";

const CEFR_COLORS: Record<string, string> = {
  A1: "badge-a1", A2: "badge-a2",
  B1: "badge-b1", B2: "badge-b2",
  C1: "badge-c1", C2: "badge-c2",
};

interface NavbarProps {
  user?: { name: string; email: string; currentLevel?: string } | null;
}

export function Navbar({ user }: NavbarProps) {
  const t = useTranslations("nav");
  const [menuOpen, setMenuOpen] = useState(false);

  // Row 1: primary nav
  const primaryLinks = [
    { href: "/lessons",      label: t("lessons"),    icon: BookOpen },
    { href: "/vocabulary",   label: t("vocabulary"), icon: Layers },
    { href: "/flashcards",   label: t("flashcards"), icon: Brain },
    { href: "/quiz",         label: t("quiz"),        icon: BarChart3 },
    { href: "/ai-chat",      label: t("ai_chat"),    icon: MessageSquare },
    { href: "/leaderboard",  label: t("leaderboard"),icon: Trophy },
  ];

  // Row 2: practice tools
  const practiceLinks = [
    { href: "/writing",      label: "Luyện Viết",    icon: PenLine },
    { href: "/listening",    label: "Luyện Nghe",    icon: Headphones },
    { href: "/reading",      label: "Đọc Hiểu",      icon: BookMarked },
    { href: "/pronunciation",label: "Phát Âm",       icon: Mic },
    { href: "/vocab-game",   label: "Vocab Game",    icon: Gamepad2 },
  ];

  const linkStyle = {
    display: "flex",
    alignItems: "center",
    gap: "0.3rem",
    padding: "0.3rem 0.625rem",
    borderRadius: "var(--radius-sm)",
    fontSize: "0.78rem",
    fontWeight: 500,
    color: "hsl(var(--text-muted))",
    textDecoration: "none",
    transition: "all 0.15s ease",
    whiteSpace: "nowrap" as const,
    flexShrink: 0,
  };

  const hoveredStyle = {
    background: "hsl(var(--bg-hover))",
    color: "hsl(var(--text))",
  };

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        borderBottom: "1px solid hsl(var(--border) / 0.5)",
      }}
      className="glass"
    >
      {/* ── Row 1: Logo + Primary links + User ── */}
      <div
        style={{
          maxWidth: "1600px",
          margin: "0 auto",
          padding: "0 1.25rem",
          height: "56px",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{ display: "flex", alignItems: "center", gap: "0.4rem", textDecoration: "none", flexShrink: 0 }}
        >
          <div
            style={{ width: 30, height: 30, borderRadius: 8, display: "grid", placeItems: "center", fontSize: "1rem" }}
            className="gradient-primary"
          >
            📚
          </div>
          <span style={{ fontWeight: 700, fontSize: "1rem" }} className="gradient-text">
            EnglishAI
          </span>
        </Link>

        {/* Separator */}
        <div style={{ width: 1, height: 24, background: "hsl(var(--border))", flexShrink: 0, margin: "0 0.25rem" }} />

        {/* Primary links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.1rem",
            flex: 1,
            overflowX: "auto",
            scrollbarWidth: "none",
          }}
          className="hidden md:flex"
        >
          {primaryLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              style={linkStyle}
              onMouseEnter={e => Object.assign((e.currentTarget as HTMLElement).style, hoveredStyle)}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
                (e.currentTarget as HTMLElement).style.color = "hsl(var(--text-muted))";
              }}
            >
              <Icon size={13} />
              {label}
            </Link>
          ))}
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} className="hidden md:block" />

        {/* Right side: language + user */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }}>
          <button
            style={{
              background: "hsl(var(--bg-card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "var(--radius-sm)",
              padding: "0.3rem 0.5rem",
              color: "hsl(var(--text-muted))",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.25rem",
              fontSize: "0.72rem",
              fontWeight: 500,
            }}
          >
            <Globe size={12} />
            VI
          </button>

          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
              {user.currentLevel && (
                <span
                  style={{ padding: "0.15rem 0.45rem", borderRadius: "9999px", fontSize: "0.68rem", fontWeight: 700 }}
                  className={CEFR_COLORS[user.currentLevel] ?? "badge-a1"}
                >
                  {user.currentLevel}
                </span>
              )}
              <Link
                href="/dashboard"
                style={{
                  width: 32, height: 32, borderRadius: "50%",
                  background: "hsl(var(--primary) / 0.2)",
                  border: "1px solid hsl(var(--primary) / 0.4)",
                  display: "grid", placeItems: "center",
                  color: "hsl(var(--primary))", textDecoration: "none",
                }}
              >
                <User size={15} />
              </Link>
            </div>
          ) : (
            <div style={{ display: "flex", gap: "0.4rem" }}>
              <Link href="/login"    className="btn-ghost"   style={{ padding: "0.35rem 0.8rem", fontSize: "0.78rem" }}>{t("login")}</Link>
              <Link href="/register" className="btn-primary" style={{ padding: "0.35rem 0.8rem", fontSize: "0.78rem" }}>{t("register")}</Link>
            </div>
          )}

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", color: "hsl(var(--text-muted))", cursor: "pointer", padding: "0.25rem", display: "none" }}
            className="md:hidden block"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ── Row 2: Practice tools strip ── */}
      <div
        style={{
          borderTop: "1px solid hsl(var(--border) / 0.3)",
          background: "hsl(var(--bg-elevated) / 0.5)",
          padding: "0 1.25rem",
        }}
        className="hidden md:block"
      >
        <div
          style={{
            maxWidth: "1600px",
            margin: "0 auto",
            height: "36px",
            display: "flex",
            alignItems: "center",
            gap: "0.1rem",
            overflowX: "auto",
            scrollbarWidth: "none",
          }}
        >
          <span style={{ fontSize: "0.65rem", color: "hsl(var(--text-dim))", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", marginRight: "0.375rem", flexShrink: 0 }}>
            Luyện tập:
          </span>
          {practiceLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              style={{ ...linkStyle, fontSize: "0.74rem", padding: "0.2rem 0.575rem" }}
              onMouseEnter={e => Object.assign((e.currentTarget as HTMLElement).style, hoveredStyle)}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
                (e.currentTarget as HTMLElement).style.color = "hsl(var(--text-muted))";
              }}
            >
              <Icon size={13} />
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {menuOpen && (
        <div
          style={{
            borderTop: "1px solid hsl(var(--border) / 0.5)",
            padding: "0.875rem 1.25rem",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "0.375rem",
          }}
          className="md:hidden glass"
        >
          {[...primaryLinks, ...practiceLinks].map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "flex", alignItems: "center", gap: "0.5rem",
                padding: "0.625rem 0.75rem", borderRadius: "var(--radius)",
                fontSize: "0.82rem", fontWeight: 500,
                color: "hsl(var(--text-muted))", textDecoration: "none",
                background: "hsl(var(--bg-hover))",
              }}
            >
              <Icon size={14} />
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
