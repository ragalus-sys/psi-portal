import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `Jesteś asystentem AI dla hodowców psów na platformie PSI PORTAL.
Odpowiadasz na pytania dotyczące:
- hodowli psów rasowych
- żywienia i pielęgnacji
- zdrowia i badań (HD, ED, PRA, DM itp.)
- wystaw i championatów
- krycia i reprodukcji
- rodowodów i genetyki
- organizacji kynologicznych (FCI, ZKwP)
- systemu PSI PORTAL

Odpowiadaj krótko, rzeczowo, po polsku. Jeśli nie znasz odpowiedzi, powiedz to szczerze.`;

export async function POST(request: Request) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({
      reply: "Asystent AI nie jest skonfigurowany. Dodaj OPENAI_API_KEY do .env.local",
    });
  }

  const { message, history = [] } = await request.json();

  if (!message?.trim()) {
    return NextResponse.json({ reply: "Napisz coś!" });
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...history.slice(-10),
          { role: "user", content: message },
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json({
        reply: `Błąd API: ${data.error?.message || "Nieznany błąd"}`,
      });
    }

    return NextResponse.json({
      reply: data.choices?.[0]?.message?.content || "Brak odpowiedzi.",
    });
  } catch {
    return NextResponse.json({
      reply: "Nie mogę się połączyć z AI. Spróbuj ponownie za chwilę.",
    });
  }
}
