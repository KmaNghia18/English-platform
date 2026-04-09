import type { FastifyPluginAsync } from "fastify";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const levelRoutes: FastifyPluginAsync = async (app) => {
  // GET /api/v1/levels — all levels
  app.get("/", async (request, reply) => {
    const levels = await prisma.level.findMany({
      orderBy: { order: "asc" },
      include: {
        _count: { select: { lessons: { where: { isPublished: true } } } },
      },
    });
    return { success: true, data: levels };
  });

  // GET /api/v1/levels/:code — single level
  app.get<{ Params: { code: string } }>("/:code", async (request, reply) => {
    const { code } = request.params;
    const level = await prisma.level.findUnique({
      where: { code: code.toUpperCase() as any },
      include: {
        lessons: { where: { isPublished: true }, orderBy: { order: "asc" } },
        vocabularies: { where: { isPublished: true }, take: 10 },
        grammarRules: { where: { isPublished: true }, orderBy: { order: "asc" }, take: 5 },
        _count: { select: { lessons: true, vocabularies: true } },
      },
    });
    if (!level) return reply.code(404).send({ success: false, error: "Level not found" });
    return { success: true, data: level };
  });
};
