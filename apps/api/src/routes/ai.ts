import type { FastifyPluginAsync } from "fastify";
import { PrismaClient } from "@prisma/client";
import Anthropic from "@anthropic-ai/sdk";

const prisma = new PrismaClient();
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export const aiRoutes: FastifyPluginAsync = async (app) => {
  // POST /api/v1/ai/chat — send message and get AI response
  app.post<{
    Body: { sessionId?: string; message: string; scenario: string; level: string; userId: string }
  }>("/chat", async (request, reply) => {
    const { sessionId, message, scenario, level, userId } = request.body;

    // Get or create conversation session
    let session;
    if (sessionId) {
      session = await prisma.conversationSession.findUnique({
        where: { id: sessionId },
        include: { messages: { orderBy: { createdAt: "asc" }, take: 20 } },
      });
    }

    if (!session) {
      session = await prisma.conversationSession.create({
        data: { userId, scenario, level: level as any, title: `${scenario} practice` },
        include: { messages: true },
      });
    }

    // Save user message
    await prisma.conversationMessage.create({
      data: { sessionId: session.id, role: "user", content: message },
    });

    // Build conversation history
    const history = (session.messages || []).map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    }));

    // System prompt
    const systemPrompt = `You are an expert English language teacher helping a Vietnamese learner at ${level} CEFR level practice conversational English.

Scenario: ${scenario}

Rules:
1. Respond naturally in English as called for by the scenario
2. After your main response, provide a brief "📝 Feedback" section that:
   - Corrects any grammar mistakes in the user's message
   - Suggests better vocabulary if applicable
   - Gives a grammar score (0-100)
   - Provides the correction in both English and Vietnamese
3. Keep responses concise (under 150 words for main response)
4. Be encouraging and patient
5. Adapt your language complexity to ${level} level

Always format your response as:
[Your natural response in the scenario]

📝 **Feedback:**
- Grammar: [score/100] [correction if needed]
- Vocabulary: [suggestion if applicable]
- 🇻🇳 [Vietnamese explanation of main correction]`;

    const response = await anthropic.messages.create({
      model: "claude-3-5-haiku-20241022",
      max_tokens: 600,
      system: systemPrompt,
      messages: [
        ...history,
        { role: "user", content: message }
      ],
    });

    const aiContent = response.content[0].type === "text" ? response.content[0].text : "";

    // Save AI response
    const aiMessage = await prisma.conversationMessage.create({
      data: {
        sessionId: session.id,
        role: "assistant",
        content: aiContent,
        feedback: {
          model: "claude-3-5-haiku-20241022",
          level,
          scenario,
        },
      },
    });

    return {
      success: true,
      data: {
        sessionId: session.id,
        message: aiContent,
        messageId: aiMessage.id,
      },
    };
  });

  // GET /api/v1/ai/sessions/:userId — get user's conversation sessions
  app.get<{ Params: { userId: string } }>("/sessions/:userId", async (request) => {
    const sessions = await prisma.conversationSession.findMany({
      where: { userId: request.params.userId },
      orderBy: { updatedAt: "desc" },
      take: 10,
      include: {
        _count: { select: { messages: true } },
        messages: { orderBy: { createdAt: "desc" }, take: 1 },
      },
    });
    return { success: true, data: sessions };
  });

  // POST /api/v1/ai/generate-lesson — generate lesson content with AI
  app.post<{
    Body: { level: string; type: string; topic: string }
  }>("/generate-lesson", async (request, reply) => {
    const { level, type, topic } = request.body;

    const prompt = `Generate an English learning lesson for CEFR level ${level} on the topic "${topic}" (type: ${type}).

Return a JSON object with:
{
  "titleEn": "Lesson title in English",
  "titleVi": "Tiêu đề bài học bằng tiếng Việt",
  "descriptionEn": "Brief description",
  "descriptionVi": "Mô tả ngắn",
  "content": {
    "introduction": "Brief intro paragraph",
    "mainContent": "Main lesson content with examples",
    "keyPoints": ["point 1", "point 2", "point 3"],
    "exercises": [
      {"question": "...", "answer": "...", "hint": "..."}
    ]
  },
  "vocabulary": [
    {"word": "...", "definition": "...", "definitionVi": "...", "example": "..."}
  ]
}

Make it engaging, practical, and appropriate for ${level} learners.`;

    const response = await anthropic.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 2000,
      messages: [{ role: "user", content: prompt }],
    });

    const text = response.content[0].type === "text" ? response.content[0].text : "{}";
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const lessonData = jsonMatch ? JSON.parse(jsonMatch[0]) : {};

    return { success: true, data: lessonData };
  });
};
