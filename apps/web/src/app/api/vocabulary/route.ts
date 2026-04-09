import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const level = searchParams.get("level");
    const pos = searchParams.get("pos");
    const q = searchParams.get("q");
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1"));
    const limit = Math.min(50, parseInt(searchParams.get("limit") ?? "12"));
    const skip = (page - 1) * limit;

    const where: any = { isPublished: true };
    if (level) where.level = { code: level };
    if (pos) where.partOfSpeech = pos;
    if (q) where.word = { contains: q, mode: "insensitive" };

    const [data, total] = await Promise.all([
      prisma.vocabulary.findMany({
        where,
        include: { level: true },
        orderBy: [{ level: { order: "asc" } }, { word: "asc" }],
        skip,
        take: limit,
      }),
      prisma.vocabulary.count({ where }),
    ]);

    // Stats: count per CEFR level
    const levelCounts = await prisma.vocabulary.groupBy({
      by: ["levelId"],
      where: { isPublished: true },
      _count: { id: true },
    });

    // Map levelId → level code
    const levels = await prisma.level.findMany({ select: { id: true, code: true } });
    const levelMap = Object.fromEntries(levels.map(l => [l.id, l.code]));
    const stats: Record<string, number> = {};
    for (const row of levelCounts) {
      const code = levelMap[row.levelId];
      if (code) stats[code] = row._count.id;
    }

    return NextResponse.json({ ok: true, data, total, stats, page, limit });
  } catch (err: any) {
    console.error("[/api/vocabulary] Error:", err?.message);
    return NextResponse.json({ ok: false, error: err?.message }, { status: 500 });
  }
}
