import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const level = searchParams.get("level");
    const type = searchParams.get("type");
    const published = searchParams.get("published") !== "false";

    const lessons = await prisma.lesson.findMany({
      where: {
        isPublished: published,
        ...(type ? { type: type as any } : {}),
        ...(level ? { level: { code: level as any } } : {}),
      },
      include: { level: true },
      orderBy: [{ level: { order: "asc" } }, { order: "asc" }],
    });

    return NextResponse.json({ ok: true, data: lessons });
  } catch (err: any) {
    console.error("[/api/lessons] Error:", err?.message, err?.code);
    return NextResponse.json({ ok: false, error: err?.message ?? "DB error" }, { status: 500 });
  }
}
