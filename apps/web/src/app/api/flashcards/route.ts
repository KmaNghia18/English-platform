import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { cookies } from "next/headers";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const level = searchParams.get("level");
  const limit = parseInt(searchParams.get("limit") ?? "10");

  // Get user ID from cookie for SRS state
  const cookieStore = await cookies();
  const userId = cookieStore.get("user_id")?.value;

  // Base query: flashcards optionally filtered by level
  const flashcards = await prisma.flashcard.findMany({
    where: {
      vocabulary: {
        isPublished: true,
        ...(level ? { level: { code: level as any } } : {}),
      },
    },
    include: {
      vocabulary: { include: { level: true } },
      ...(userId
        ? {
            reviews: { where: { userId } },
          }
        : {}),
    },
    take: limit,
    orderBy: { createdAt: "asc" },
  });

  // Shape response with SRS data if user is logged in
  const cards = flashcards.map((fc) => {
    const review = userId && "reviews" in fc ? (fc.reviews as any[])[0] : null;
    return {
      id: fc.id,
      frontText: fc.frontText,
      backText: fc.backText,
      level: fc.vocabulary?.level?.code ?? "A1",
      word: fc.vocabulary?.word,
      phonetic: fc.vocabulary?.phonetic,
      // SRS state
      ease: review?.ease ?? 2.5,
      interval: review?.interval ?? 1,
      repetitions: review?.repetitions ?? 0,
      nextReview: review?.nextReview ?? new Date().toISOString(),
    };
  });

  return NextResponse.json({ ok: true, data: cards });
}
