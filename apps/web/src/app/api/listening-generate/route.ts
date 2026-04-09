import { NextRequest, NextResponse } from "next/server";

const GROQ_API_KEY = process.env.GROQ_API_KEY || "";
const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODELS  = ["llama-3.3-70b-versatile", "llama-4-scout-17b-16e-instruct", "llama3-70b-8192"];

const TOPICS: Record<string, string[]> = {
  A1: ["Greetings and introductions", "Numbers and colours", "Family members", "Daily routines", "Food and drinks"],
  A2: ["Shopping at a market", "Asking for directions", "Making plans with friends", "Describing your home", "Talking about hobbies"],
  B1: ["Job interview conversation", "Discussing travel experiences", "Environmental problems", "Phone conversation at work", "Giving opinions on social media"],
  B2: ["Debate on remote work", "News discussion on climate change", "Academic lecture excerpt", "Negotiating a deal", "Discussing globalisation"],
  C1: ["Philosophical discussion on AI ethics", "Political debate excerpt", "Research presentation", "Complex interview on economics", "Literary analysis discussion"],
  C2: ["Advanced academic lecture", "High-level diplomatic negotiation", "Complex philosophical debate", "Multi-party political discussion", "Nuanced sociolinguistic analysis"],
};

const WORD_COUNTS: Record<string, number> = {
  A1: 80, A2: 130, B1: 200, B2: 280, C1: 360, C2: 450,
};

export async function POST(req: NextRequest) {
  try {
    const { level, topic } = await req.json();
    const apiKey    = process.env.GROQ_API_KEY || GROQ_API_KEY;
    const wordCount = WORD_COUNTS[level] || 200;
    const topicList = TOPICS[level] || TOPICS.B1;
    const chosen    = topic || topicList[Math.floor(Math.random() * topicList.length)];

    const prompt = `Create a CEFR ${level} level English listening comprehension exercise.
Topic: "${chosen}"
Word count: ~${wordCount} words.
Format: A realistic dialogue or monologue (not an essay).

Return ONLY valid JSON:
{
  "title": "<exercise title>",
  "topic": "${chosen}",
  "type": "<dialogue|monologue>",
  "speakers": ["<SpeakerA name>", "<SpeakerB name>"] or ["<single speaker>"],
  "transcript": "<full script, using 'SpeakerName: text' format for dialogue, plain text for monologue>",
  "summary": "<1 sentence summary in Vietnamese>",
  "vocabulary": [
    {"word": "<key word>", "definitionVi": "<Vietnamese meaning>", "timestamp": "<approx position e.g. 'early/mid/late'>"}
  ],
  "questions": [
    {
      "question": "<listening comprehension question>",
      "options": ["A. <opt>", "B. <opt>", "C. <opt>", "D. <opt>"],
      "correctIndex": <0-3>,
      "explanationVi": "<Vietnamese explanation>"
    }
  ]
}
Generate exactly 4 questions. Vocabulary: 4-5 key words. Make the dialogue/monologue realistic and natural-sounding.`;

    let lastError = "";
    for (const model of GROQ_MODELS) {
      try {
        const res = await fetch(GROQ_API_URL, {
          method: "POST",
          headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            model, temperature: 0.7, max_tokens: 2200,
            response_format: { type: "json_object" },
            messages: [{ role: "user", content: prompt }],
          }),
        });
        if (!res.ok) { lastError = await res.text(); if (res.status === 404 || res.status === 429) continue; break; }
        const data   = await res.json();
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
  return NextResponse.json({ ok: true, topics: TOPICS[level] || TOPICS.B1 });
}
