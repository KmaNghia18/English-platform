import { NextRequest, NextResponse } from "next/server";

const GROQ_API_KEY = process.env.GROQ_API_KEY || "";
const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODELS = [
  "llama-3.3-70b-versatile",
  "llama-4-scout-17b-16e-instruct",
  "llama3-70b-8192",
];

const SYSTEM_PROMPT = `You are an expert English writing coach for Vietnamese learners. 
Your job is to analyze the student's English writing, find ALL errors, and return a structured JSON response.

CRITICAL: You MUST respond with ONLY valid JSON. No markdown, no explanation outside JSON.

Response format:
{
  "score": <number 1-10>,
  "correctedText": "<full corrected version of the text>",
  "errors": [
    {
      "original": "<wrong phrase>",
      "correction": "<correct phrase>",
      "type": "<Grammar|Spelling|Vocabulary|Punctuation|Style>",
      "explanationVi": "<explanation in Vietnamese, clear and simple>"
    }
  ],
  "overallFeedbackVi": "<2-3 sentences of overall feedback in Vietnamese>",
  "strengths": ["<what the student did well, in Vietnamese>"],
  "tips": ["<1-3 actionable improvement tips in Vietnamese>"]
}

Be thorough but encouraging. Adapt feedback complexity to the CEFR level provided.`;

export async function POST(req: NextRequest) {
  try {
    const { text, level, topic } = await req.json();

    if (!text || text.trim().length < 5) {
      return NextResponse.json({ ok: false, error: "Văn bản quá ngắn" }, { status: 400 });
    }

    const userPrompt = `CEFR Level: ${level}
Topic/Prompt: ${topic || "Free writing"}
Student's text:
---
${text}
---
Analyze this writing, find ALL errors, and respond with ONLY the JSON object.`;

    const apiKey = process.env.GROQ_API_KEY || GROQ_API_KEY;
    let lastError = "";

    for (const model of GROQ_MODELS) {
      try {
        const response = await fetch(GROQ_API_URL, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: "system", content: SYSTEM_PROMPT },
              { role: "user", content: userPrompt },
            ],
            max_tokens: 1500,
            temperature: 0.3,
            response_format: { type: "json_object" },
          }),
        });

        if (!response.ok) {
          const errText = await response.text();
          const shouldFallback = response.status === 404 || response.status === 429 || response.status === 503;
          if (shouldFallback) { lastError = `[${model}] ${response.status}`; continue; }
          return NextResponse.json({ ok: false, error: `Groq error: ${errText}` }, { status: 500 });
        }

        const data = await response.json();
        const raw = data.choices?.[0]?.message?.content;
        if (!raw) { lastError = "Empty response"; continue; }

        const parsed = JSON.parse(raw);
        return NextResponse.json({ ok: true, result: parsed, model });
      } catch (e: any) {
        lastError = e.message;
        continue;
      }
    }

    return NextResponse.json({ ok: false, error: `AI không khả dụng: ${lastError}` }, { status: 503 });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
