import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Database } from "@/lib/supabase/types";

type DogRow = Database["public"]["Tables"]["dogs"]["Row"];

function calculateScore(male: DogRow, female: DogRow) {
  let score = 50;
  const details: string[] = [];

  if (male.breed.toLowerCase() === female.breed.toLowerCase()) {
    score += 20;
    details.push("Zgodność rasy: pełna");
  } else if (male.fci_group && male.fci_group === female.fci_group) {
    score += 10;
    details.push("Zgodność rasy: ta sama grupa FCI");
  } else {
    details.push("Zgodność rasy: różne grupy FCI");
  }

  if (male.breeding_status === "available" && female.breeding_status === "available") {
    score += 5;
    details.push("Oba psy dostępne do krycia");
  }

  if (male.city && female.city && male.city.toLowerCase() === female.city.toLowerCase()) {
    score += 5;
    details.push("Lokalizacja: to samo miasto");
  } else {
    score += 2;
    details.push("Lokalizacja: różne miasta");
  }

  if (male.birth_date && female.birth_date) {
    const maleAge = new Date().getFullYear() - new Date(male.birth_date).getFullYear();
    const femaleAge = new Date().getFullYear() - new Date(female.birth_date).getFullYear();
    if (maleAge >= 1 && maleAge <= 8 && femaleAge >= 1 && femaleAge <= 8) {
      score += 5;
      details.push("Wiek: optymalny dla rozrodu");
    } else {
      score -= 5;
      details.push("Wiek: poza optymalnym zakresem");
    }
  }

  return { score: Math.min(99, Math.max(1, score)), details };
}

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const { male_dog_id, female_dog_id } = await request.json();
  if (!male_dog_id || !female_dog_id) {
    return NextResponse.json({ error: "male_dog_id and female_dog_id required" }, { status: 400 });
  }

  const { data: maleData } = await supabase.from("dogs").select("*").eq("id", male_dog_id).single();
  const { data: femaleData } = await supabase.from("dogs").select("*").eq("id", female_dog_id).single();

  if (!maleData || !femaleData) {
    return NextResponse.json({ error: "Dog not found" }, { status: 404 });
  }

  const male = maleData as DogRow;
  const female = femaleData as DogRow;

  const { score, details } = calculateScore(male, female);

  let riskLevel = "Niskie";
  if (score < 60) riskLevel = "Wysokie";
  else if (score < 75) riskLevel = "Średnie";

  const apiKey = process.env.OPENAI_API_KEY;
  let rationale = details.join(". ");

  if (apiKey && apiKey !== "your_openai_api_key") {
    try {
      const prompt = `Ocen zgodnosc hodowlana dwoch psow:
- Reproduktor: ${male.name} (rasa: ${male.breed}, FCI: ${male.fci_group || "brak"})
- Suka: ${female.name} (rasa: ${female.breed}, FCI: ${female.fci_group || "brak"})
Wynik bazowy: ${score}/100. Wygeneruj krotkie uzasadnienie (2-3 zdania).`;

      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: "Jesteś ekspertem kynologicznym oceniającym zgodność hodowlaną psów." },
            { role: "user", content: prompt },
          ],
          max_tokens: 200,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        rationale = data.choices?.[0]?.message?.content || rationale;
      }
    } catch {
      // fallback to deterministic rationale
    }
  }

  const { data: existing } = await supabase
    .from("ai_matches")
    .select("*")
    .eq("male_dog_id", male_dog_id)
    .eq("female_dog_id", female_dog_id)
    .maybeSingle();

  if (!existing) {
    await supabase.from("ai_matches").insert({
      male_dog_id,
      female_dog_id,
      score,
      risk_level: riskLevel,
      rationale,
    });
  } else {
    await supabase.from("ai_matches").update({
      score,
      risk_level: riskLevel,
      rationale,
    }).eq("id", existing.id);
  }

  return NextResponse.json({
    male: male.name,
    female: female.name,
    score,
    risk_level: riskLevel,
    rationale,
  });
}
