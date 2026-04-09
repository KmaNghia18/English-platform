import { NextRequest, NextResponse } from "next/server";

const GROQ_API_KEY = process.env.GROQ_API_KEY || "";
const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODELS = ["llama-3.3-70b-versatile", "llama-4-scout-17b-16e-instruct", "llama3-70b-8192"];

const SENTENCES_BY_LEVEL: Record<string, string[]> = {
  A1: [
    "Hello, my name is John.", "I am a student.", "She has a cat.",
    "The book is on the table.", "We go to school every day.",
    "I like apples and oranges.", "He is my friend.", "The weather is nice today.",
  ],
  A2: [
    "I went to the market yesterday.", "She is studying English at school.",
    "Can you help me find the library?", "We had dinner at a restaurant last night.",
    "My favourite hobby is reading books.", "The train leaves at seven o'clock.",
    "I would like a cup of coffee, please.", "They visited the museum on Saturday.",
  ],
  B1: [
    "I have been learning English for three years.", "Could you explain what this word means?",
    "She said she would call me back later.", "If it rains tomorrow, we will stay indoors.",
    "The report needs to be submitted by Friday.", "I was wondering if you could help me.",
    "He has already finished his homework.", "They are planning to move to a new city.",
  ],
  B2: [
    "The government has introduced new environmental regulations.", "Despite the challenges, they managed to complete the project on time.",
    "It is widely believed that technology has transformed modern communication.", "Should corporations be held accountable for their environmental impact?",
    "The research findings suggest a correlation between diet and mental health.", "Had she arrived earlier, she would have met the director.",
  ],
  C1: [
    "The proliferation of misinformation on social media poses significant challenges to democratic discourse.",
    "It is imperative that policymakers adopt a more nuanced approach to immigration reform.",
    "The paradigm shift in renewable energy has far-reaching implications for global economies.",
    "Notwithstanding the merits of the argument, several critical limitations must be acknowledged.",
  ],
  C2: [
    "The epistemological ramifications of artificial intelligence challenge our most fundamental assumptions about cognition and consciousness.",
    "One might argue that the hegemony of neoliberal economics has systematically eroded the social contract.",
    "The ostensibly paradoxical nature of quantum mechanics has compelled physicists to reconsider deterministic models of causality.",
  ],
};

export async function GET(req: NextRequest) {
  const level = new URL(req.url).searchParams.get("level") || "B1";
  const sentences = SENTENCES_BY_LEVEL[level] || SENTENCES_BY_LEVEL.B1;
  const sentence = sentences[Math.floor(Math.random() * sentences.length)];
  return NextResponse.json({ ok: true, sentence });
}

export async function POST(req: NextRequest) {
  try {
    const { original, transcript, level } = await req.json();
    const apiKey = process.env.GROQ_API_KEY || GROQ_API_KEY;

    const prompt = `You are an English pronunciation coach for Vietnamese learners.
The student was asked to read: "${original}"
The speech recognition captured: "${transcript}"

Analyze the pronunciation accuracy. Return ONLY valid JSON:
{
  "accuracy": <0-100 integer>,
  "grade": "<Xuất sắc|Tốt|Khá|Cần luyện thêm>",
  "correct": [<words pronounced correctly>],
  "missed": [<words mispronounced or missing>],
  "feedbackVi": "<2-3 sentences feedback in Vietnamese>",
  "tips": ["<phonetic tip 1 in Vietnamese>", "<tip 2>"],
  "ipaPronunciation": "<IPA of the original sentence>"
}`;

    let lastError = "";
    for (const model of GROQ_MODELS) {
      try {
        const res = await fetch(GROQ_API_URL, {
          method: "POST",
          headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            model, temperature: 0.2, max_tokens: 600,
            response_format: { type: "json_object" },
            messages: [{ role: "user", content: prompt }],
          }),
        });
        if (!res.ok) { lastError = await res.text(); continue; }
        const data = await res.json();
        const parsed = JSON.parse(data.choices[0].message.content);
        return NextResponse.json({ ok: true, result: parsed });
      } catch (e: any) { lastError = e.message; continue; }
    }
    return NextResponse.json({ ok: false, error: lastError }, { status: 503 });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
