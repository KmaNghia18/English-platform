/**
 * Auth API — Register
 * 
 * Development: Uses in-memory store (no DB needed)
 * Production:  Uses Prisma → Neon PostgreSQL
 * 
 * Switch modes by setting NEXT_PUBLIC_USE_DB=true in .env
 */
import { NextRequest, NextResponse } from "next/server";
import { createHash, randomBytes } from "crypto";

function hashPassword(password: string, salt: string) {
  return createHash("sha256").update(password + salt).digest("hex");
}

// ─── In-memory fallback (dev mode) ─────────────────────────────────────────
declare global {
  var __userStore: Map<string, {
    id: string; name: string; email: string;
    hash: string; salt: string; level: string;
  }>;
}
if (!global.__userStore) global.__userStore = new Map();

// ─── DB mode (production) ───────────────────────────────────────────────────
async function registerWithDB(name: string, email: string, password: string) {
  // Dynamic import so build doesn't fail if DB not configured
  const { PrismaClient } = await import("@prisma/client");
  const prisma = new PrismaClient();
  try {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return { error: "Email này đã được sử dụng", status: 409 };

    const salt = randomBytes(16).toString("hex");
    const passwordHash = hashPassword(password, salt);

    const user = await prisma.user.create({
      data: {
        email,
        name,
        passwordHash,
        passwordSalt: salt,
        currentLevel: "A1",
      },
    });

    return { user: { id: user.id, name: user.name ?? name, email: user.email, level: "A1" } };
  } finally {
    await prisma.$disconnect();
  }
}

// ─── Handler ────────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();

    if (!name?.trim() || !email?.trim() || !password) {
      return NextResponse.json({ error: "Vui lòng điền đầy đủ thông tin" }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json({ error: "Mật khẩu phải có ít nhất 8 ký tự" }, { status: 400 });
    }
    if (!email.includes("@")) {
      return NextResponse.json({ error: "Email không hợp lệ" }, { status: 400 });
    }

    const key = email.toLowerCase().trim();
    let userId: string;
    let userName: string;

    const useDB = process.env.DATABASE_URL && !process.env.DATABASE_URL.includes("localhost");

    if (useDB) {
      // ── Production: Neon DB ──
      const result = await registerWithDB(name.trim(), key, password);
      if (result.error) {
        return NextResponse.json({ error: result.error }, { status: result.status ?? 500 });
      }
      userId = result.user!.id;
      userName = result.user!.name;
    } else {
      // ── Development: in-memory ──
      if (global.__userStore.has(key)) {
        return NextResponse.json({ error: "Email này đã được sử dụng" }, { status: 409 });
      }
      const salt = randomBytes(16).toString("hex");
      const hash = hashPassword(password, salt);
      userId = randomBytes(12).toString("hex");
      userName = name.trim();
      global.__userStore.set(key, { id: userId, name: userName, email: key, hash, salt, level: "A1" });
    }

    const token = randomBytes(32).toString("hex");
    const response = NextResponse.json({
      success: true,
      user: { id: userId, name: userName, email: key, level: "A1" },
    });

    const cookieOpts = { sameSite: "lax" as const, maxAge: 7 * 24 * 60 * 60, path: "/" };
    response.cookies.set("session_token", token, { ...cookieOpts, httpOnly: true });
    response.cookies.set("user_name", userName, cookieOpts);
    response.cookies.set("user_level", "A1", cookieOpts);
    response.cookies.set("user_id", userId, cookieOpts);

    return response;
  } catch (err: any) {
    console.error("Register error:", err);
    return NextResponse.json({ error: "Lỗi server: " + (err?.message ?? "Unknown") }, { status: 500 });
  }
}
