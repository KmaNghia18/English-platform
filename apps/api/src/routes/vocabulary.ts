import type { FastifyPluginAsync } from "fastify";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const vocabularyRoutes: FastifyPluginAsync = async (app) => {
  // GET /api/v1/vocabulary?level=B1&search=hello&pos=verb&page=1
  app.get<{
    Querystring: { level?: string; search?: string; pos?: string; page?: string; limit?: string }
  }>("/", async (request) => {
    const { level, search, pos, page = "1", limit = "24" } = request.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where: any = { isPublished: true };
    if (level) where.level = { code: level.toUpperCase() };
    if (pos) where.partOfSpeech = pos;
    if (search) where.word = { contains: search, mode: "insensitive" };

    const [vocabs, total] = await Promise.all([
      prisma.vocabulary.findMany({
        where,
        orderBy: { word: "asc" },
        skip,
        take: parseInt(limit),
        include: { level: { select: { code: true } } },
      }),
      prisma.vocabulary.count({ where }),
    ]);

    return {
      success: true,
      data: vocabs,
      meta: { total, page: parseInt(page), totalPages: Math.ceil(total / parseInt(limit)) },
    };
  });

  // GET /api/v1/vocabulary/:id
  app.get<{ Params: { id: string } }>("/:id", async (request, reply) => {
    const vocab = await prisma.vocabulary.findUnique({
      where: { id: request.params.id },
      include: { level: true },
    });
    if (!vocab) return reply.code(404).send({ success: false, error: "Word not found" });
    return { success: true, data: vocab };
  });
};
