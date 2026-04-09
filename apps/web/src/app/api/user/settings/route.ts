import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { cookies } from "next/headers";

// GET /api/user/settings — load current settings
export async function GET() {
  try {
    const cookieStore = await cookies();
    const userId = cookieStore.get("user_id")?.value;
    if (!userId) return NextResponse.json({ ok: false, error: "Not logged in" }, { status: 401 });

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        name: true, email: true,
        currentLevel: true, targetLevel: true,
        nativeLanguage: true, dailyGoalMinutes: true,
      },
    });
    if (!user) return NextResponse.json({ ok: false, error: "User not found" }, { status: 404 });

    return NextResponse.json({ ok: true, user });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

// PATCH /api/user/settings — update settings
export async function PATCH(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const userId = cookieStore.get("user_id")?.value;
    if (!userId) return NextResponse.json({ ok: false, error: "Not logged in" }, { status: 401 });

    const body = await req.json();
    const { name, currentLevel, targetLevel, dailyGoalMinutes } = body;

    const updated = await prisma.user.update({
      where: { id: userId },
      data: {
        ...(name ? { name } : {}),
        ...(currentLevel ? { currentLevel } : {}),
        ...(targetLevel ? { targetLevel } : {}),
        ...(dailyGoalMinutes ? { dailyGoalMinutes: parseInt(dailyGoalMinutes) } : {}),
      },
      select: { name: true, currentLevel: true, targetLevel: true, dailyGoalMinutes: true },
    });

    // Sync cookies so Navbar/Dashboard refresh
    const response = NextResponse.json({ ok: true, user: updated });
    if (name) response.cookies.set("user_name", name, { path: "/", maxAge: 60 * 60 * 24 * 30 });
    if (currentLevel) response.cookies.set("user_level", currentLevel, { path: "/", maxAge: 60 * 60 * 24 * 30 });

    return response;
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
