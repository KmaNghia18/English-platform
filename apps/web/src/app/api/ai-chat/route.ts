import { NextRequest, NextResponse } from "next/server";

const GROQ_API_KEY = process.env.GROQ_API_KEY || "";
const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

// Groq models — openai-compatible, ultra-fast inference
const GROQ_MODELS = [
  "llama-4-scout-17b-16e-instruct",   // Llama 4 Scout — fastest, multilingual
  "llama-3.3-70b-versatile",           // Llama 3.3 70B — highest quality
  "llama3-70b-8192",                   // Llama 3 70B — fallback
  "mixtral-8x7b-32768",               // Mixtral — last resort
];

export async function POST(req: NextRequest) {
  try {
    const { messages, systemPrompt } = await req.json();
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
              { role: "system", content: systemPrompt },
              ...messages,
            ],
            max_tokens: 700,
            temperature: 0.72,
          }),
        });

        if (!response.ok) {
          const errText = await response.text();
          const shouldFallback =
            response.status === 404 ||
            response.status === 429 ||
            response.status === 503 ||
            errText.includes("model_not_found") ||
            errText.includes("rate_limit") ||
            errText.includes("overloaded");

          if (shouldFallback) {
            lastError = `[${model}] HTTP ${response.status}`;
            console.warn(`[ai-chat] Groq ${model} → ${response.status}, trying next...`);
            continue;
          }
          return NextResponse.json(
            { ok: false, error: `Groq error: ${errText}` },
            { status: response.status }
          );
        }

        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;
        if (!content) {
          lastError = `[${model}] Empty response`;
          continue;
        }

        return NextResponse.json({ ok: true, content, model });
      } catch (fetchErr: any) {
        lastError = fetchErr.message;
        continue;
      }
    }

    return NextResponse.json(
      { ok: false, error: `AI không khả dụng, thử lại sau. (${lastError})` },
      { status: 503 }
    );
  } catch (err: any) {
    console.error("[ai-chat] Route error:", err);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
