/**
 * Auth API — Login
 * 
 * Development: Uses in-memory store (no DB needed)
 * Production:  Uses Prisma → Neon PostgreSQL
 */
import { NextRequest, NextResponse } from "next/server";
import { createHash, randomBytes } from "crypto";

function hashPassword(password: string, salt: string) {
  return createHash("sha256").update(password + salt).digest("hex");
}

declare global {
  var __userStore: Map<string, {
    id: string; name: string; email: string;
    hash: string; salt: string; level: string;
  }>;
}
if (!global.__userStore) global.__userStore = new Map();

async function loginWithDB(email: string, password: string) {
  const { PrismaClient } = await import("@prisma/client");
  const prisma = new PrismaClient();
  try {
    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true, name: true, email: true,
        passwordHash: true, passwordSalt: true, currentLevel: true,
      },
    });
    if (!user || !user.passwordHash || !user.passwordSalt) {
      return { error: "Email hoặc mật khẩu không đúng", status: 401 };
    }

    const inputHash = hashPassword(password, user.passwordSalt);
    if (inputHash !== user.passwordHash) {
      return { error: "Email hoặc mật khẩu không đúng", status: 401 };
    }

    return {
      user: {
        id: user.id,
        name: user.name ?? email.split("@")[0],
        email: user.email,
        level: user.currentLevel ?? "A1",
      },
    };
  } finally {
    await prisma.$disconnect();
  }
}

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email?.trim() || !password) {
      return NextResponse.json({ error: "Vui lòng nhập email và mật khẩu" }, { status: 400 });
    }

    const key = email.toLowerCase().trim();
    let userId: string;
    let userName: string;
    let userLevel: string;

    const useDB = process.env.DATABASE_URL && !process.env.DATABASE_URL.includes("localhost");

    if (useDB) {
      // ── Production: Neon DB ──
      const result = await loginWithDB(key, password);
      if (result.error) {
        return NextResponse.json({ error: result.error }, { status: result.status ?? 500 });
      }
      userId = result.user!.id;
      userName = result.user!.name;
      userLevel = result.user!.level;
    } else {
      // ── Development: in-memory ──
      const user = global.__userStore.get(key);
      if (!user) {
        return NextResponse.json({ error: "Email hoặc mật khẩu không đúng" }, { status: 401 });
      }
      const inputHash = hashPassword(password, user.salt);
      if (inputHash !== user.hash) {
        return NextResponse.json({ error: "Email hoặc mật khẩu không đúng" }, { status: 401 });
      }
      userId = user.id;
      userName = user.name;
      userLevel = user.level;
    }

    const token = randomBytes(32).toString("hex");
    const response = NextResponse.json({
      success: true,
      user: { id: userId, name: userName, email: key, level: userLevel },
    });

    const cookieOpts = { sameSite: "lax" as const, maxAge: 7 * 24 * 60 * 60, path: "/" };
    response.cookies.set("session_token", token, { ...cookieOpts, httpOnly: true });
    response.cookies.set("user_name", userName, cookieOpts);
    response.cookies.set("user_level", userLevel, cookieOpts);
    response.cookies.set("user_id", userId, cookieOpts);

    return response;
  } catch (err: any) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Lỗi server: " + (err?.message ?? "Unknown") }, { status: 500 });
  }
}
