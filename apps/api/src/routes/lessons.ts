import type { FastifyPluginAsync } from "fastify";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const lessonRoutes: FastifyPluginAsync = async (app) => {
  // GET /api/v1/lessons?level=B1&type=GRAMMAR&page=1&limit=20
  app.get<{
    Querystring: { level?: string; type?: string; page?: string; limit?: string }
  }>("/", async (request) => {
    const { level, type, page = "1", limit = "20" } = request.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where: any = { isPublished: true };
    if (level) where.level = { code: level.toUpperCase() };
    if (type) where.type = type.toUpperCase();

    const [lessons, total] = await Promise.all([
      prisma.lesson.findMany({
        where,
        orderBy: [{ level: { order: "asc" } }, { order: "asc" }],
        skip,
        take: parseInt(limit),
        include: { level: { select: { code: true, nameEn: true, nameVi: true } } },
      }),
      prisma.lesson.count({ where }),
    ]);

    return {
      success: true,
      data: lessons,
      meta: { total, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(total / parseInt(limit)) },
    };
  });

  // GET /api/v1/lessons/:id
  app.get<{ Params: { id: string } }>("/:id", async (request, reply) => {
    const lesson = await prisma.lesson.findUnique({
      where: { id: request.params.id },
      include: {
        level: true,
        quizzes: { where: { isPublished: true }, include: { questions: { orderBy: { order: "asc" } } } },
      },
    });
    if (!lesson) return reply.code(404).send({ success: false, error: "Lesson not found" });
    return { success: true, data: lesson };
  });
};
