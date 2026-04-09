import { NextRequest, NextResponse } from "next/server";

const GROQ_API_KEY = process.env.GROQ_API_KEY || "";
const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODELS = ["llama-3.3-70b-versatile", "llama-4-scout-17b-16e-instruct", "llama3-70b-8192"];

const TOPICS_BY_LEVEL: Record<string, string[]> = {
  A1: ["My Family", "Daily Routine", "My School", "Favourite Food", "Animals"],
  A2: ["A Trip to the Market", "Weekend Activities", "My Neighbourhood", "Weather and Seasons", "A Memorable Day"],
  B1: ["Social Media and Youth", "Environmental Problems", "My Dream Career", "Travelling Abroad", "Technology in Education"],
  B2: ["Artificial Intelligence in Daily Life", "Climate Change Solutions", "Urban vs Rural Living", "The Future of Work", "Healthcare Systems"],
  C1: ["The Ethics of Genetic Engineering", "Globalisation and Cultural Identity", "Democracy in the Digital Age", "Economic Inequality", "The Role of Art in Society"],
  C2: ["Post-truth Politics and Epistemology", "The Anthropocene and Human Responsibility", "Consciousness and Artificial Minds", "The Limits of Liberal Democracy", "Capitalism and Climate Justice"],
};

const WORD_COUNTS: Record<string, number> = { A1: 80, A2: 120, B1: 180, B2: 250, C1: 320, C2: 400 };

export async function POST(req: NextRequest) {
  try {
    const { level, topic } = await req.json();
    const apiKey = process.env.GROQ_API_KEY || GROQ_API_KEY;
    const wordCount = WORD_COUNTS[level] || 180;
    const topicList = TOPICS_BY_LEVEL[level] || TOPICS_BY_LEVEL.B1;
    const chosenTopic = topic || topicList[Math.floor(Math.random() * topicList.length)];

    const prompt = `Create an English reading comprehension exercise for a CEFR ${level} student.
Topic: "${chosenTopic}"
Word count: approximately ${wordCount} words.

Return ONLY valid JSON:
{
  "title": "<article title>",
  "topic": "${chosenTopic}",
  "passage": "<the full reading passage, ${wordCount} words>",
  "vocabulary": [
    {"word": "<word>", "definitionVi": "<Vietnamese definition>", "example": "<example sentence>"}
  ],
  "questions": [
    {
      "question": "<question text>",
      "options": ["A. <option>", "B. <option>", "C. <option>", "D. <option>"],
      "correctIndex": <0-3>,
      "explanationVi": "<Vietnamese explanation why this is correct>"
    }
  ]
}
Generate exactly 5 comprehension questions of varying difficulty. Vocabulary list: 4-6 key words.`;

    let lastError = "";
    for (const model of GROQ_MODELS) {
      try {
        const res = await fetch(GROQ_API_URL, {
          method: "POST",
          headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            model, temperature: 0.6, max_tokens: 2000,
            response_format: { type: "json_object" },
            messages: [{ role: "user", content: prompt }],
          }),
        });
        if (!res.ok) { const t = await res.text(); lastError = t; if (res.status === 429 || res.status === 404) continue; break; }
        const data = await res.json();
        const parsed = JSON.parse(data.choices[0].message.content);
        return NextResponse.json({ ok: true, result: parsed, model });
      } catch (e: any) { lastError = e.message; continue; }
    }
    return NextResponse.json({ ok: false, error: lastError }, { status: 503 });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const level = new URL(req.url).searchParams.get("level") || "B1";
  return NextResponse.json({ ok: true, topics: TOPICS_BY_LEVEL[level] || TOPICS_BY_LEVEL.B1 });
}
