import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import cookie from "@fastify/cookie";

// Routes
import { authRoutes } from "./routes/auth.js";
import { levelRoutes } from "./routes/levels.js";
import { lessonRoutes } from "./routes/lessons.js";
import { vocabularyRoutes } from "./routes/vocabulary.js";
import { flashcardsRoutes } from "./routes/flashcards.js";
import { quizzesRoutes } from "./routes/quizzes.js";
import { aiRoutes } from "./routes/ai.js";
import { progressRoutes } from "./routes/progress.js";
import { leaderboardRoutes } from "./routes/leaderboard.js";

const PORT = parseInt(process.env.API_PORT || "3001");
const HOST = process.env.HOST || "0.0.0.0";

async function buildServer() {
  const app = Fastify({
    logger: {
      level: process.env.NODE_ENV === "production" ? "error" : "info",
    },
  });

  // Security
  await app.register(helmet, { global: true });
  await app.register(rateLimit, {
    max: 100,
    timeWindow: "1 minute",
  });

  // CORS
  await app.register(cors, {
    origin: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
    credentials: true,
  });

  // Cookie
  await app.register(cookie, {
    secret: process.env.BETTER_AUTH_SECRET || "fallback-secret",
  });

  // Health check
  app.get("/health", async () => ({
    status: "ok",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  }));

  // API Routes
  await app.register(authRoutes, { prefix: "/api/v1/auth" });
  await app.register(levelRoutes, { prefix: "/api/v1/levels" });
  await app.register(lessonRoutes, { prefix: "/api/v1/lessons" });
  await app.register(vocabularyRoutes, { prefix: "/api/v1/vocabulary" });
  await app.register(flashcardsRoutes, { prefix: "/api/v1/flashcards" });
  await app.register(quizzesRoutes, { prefix: "/api/v1/quizzes" });
  await app.register(aiRoutes, { prefix: "/api/v1/ai" });
  await app.register(progressRoutes, { prefix: "/api/v1/progress" });
  await app.register(leaderboardRoutes, { prefix: "/api/v1/leaderboard" });

  return app;
}

async function start() {
  try {
    const app = await buildServer();
    await app.listen({ port: PORT, host: HOST });
    console.log(`🚀 API running at http://localhost:${PORT}`);
    console.log(`❤️  Health: http://localhost:${PORT}/health`);
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();
