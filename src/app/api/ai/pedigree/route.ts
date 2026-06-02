import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
  }

  const body = await request.json();
  const { male_dog_id, female_dog_id } = body;

  if (!male_dog_id || !female_dog_id) {
    return NextResponse.json({ error: "Wymagane ID obu psów" }, { status: 400 });
  }

  const { data: male } = await supabase.from("dogs").select("*").eq("id", male_dog_id).single();
  const { data: female } = await supabase.from("dogs").select("*").eq("id", female_dog_id).single();

  if (!male || !female) {
    return NextResponse.json({ error: "Nie znaleziono psów" }, { status: 404 });
  }

  const { data: maleHealth } = await supabase.from("dog_health").select("*").eq("dog_id", male_dog_id);
  const { data: femaleHealth } = await supabase.from("dog_health").select("*").eq("dog_id", female_dog_id);

  const maleHealthNames = (maleHealth || []).map((h: any) => `${h.test_name}: ${h.result}`);
  const femaleHealthNames = (femaleHealth || []).map((h: any) => `${h.test_name}: ${h.result}`);

  const compatIssues: string[] = [];
  const compatGood: string[] = [];

  if (male.breed.toLowerCase() === female.breed.toLowerCase()) {
    compatGood.push("Zgodność rasy: pełna");
  } else if (male.fci_group && male.fci_group === female.fci_group) {
    compatGood.push("Zgodność rasy: ta sama grupa FCI");
    compatIssues.push("Różne rasy w tej samej grupie FCI — sprawdź zgodność wzorca");
  } else {
    compatIssues.push("Różne grupy FCI — krycie międzyrasowe");
  }

  if (male.breeding_status === "available" || male.breeding_status === "active") {
    compatGood.push("Reproduktor dostępny");
  } else {
    compatIssues.push("Reproduktor niedostępny (status: " + male.breeding_status + ")");
  }

  if (female.breeding_status === "available" || female.breeding_status === "active") {
    compatGood.push("Suka dostępna");
  } else {
    compatIssues.push("Suka niedostępna (status: " + female.breeding_status + ")");
  }

  const maleCity = male.city || "";
  const femaleCity = female.city || "";
  if (maleCity && femaleCity && maleCity.toLowerCase() === femaleCity.toLowerCase()) {
    compatGood.push("Lokalizacja: to samo miasto");
  }

  const allHealthChecks = [...(maleHealth || []), ...(femaleHealth || [])];
  const hasHD = allHealthChecks.some((h: any) => h.test_name.toUpperCase().includes("HD"));
  const hasED = allHealthChecks.some((h: any) => h.test_name.toUpperCase().includes("ED"));
  if (hasHD && hasED) {
    compatGood.push("Badania HD/ED: kompletne");
  } else {
    compatIssues.push("Uzupełnij badania HD/ED");
  }

  const maleHasPedigree = !!male.pedigree_number;
  const femaleHasPedigree = !!female.pedigree_number;
  if (maleHasPedigree && femaleHasPedigree) {
    compatGood.push("Oba psy posiadają rodowody");
  } else if (!maleHasPedigree || !femaleHasPedigree) {
    compatIssues.push("Brak rodowodu u jednego z psów");
  }

  const score = Math.min(
    100,
    50
      + (male.breed === female.breed ? 20 : male.fci_group === female.fci_group ? 10 : 0)
      + (hasHD && hasED ? 10 : 0)
      + (maleHasPedigree && femaleHasPedigree ? 10 : 0)
      + ((male.breeding_status === "available" || male.breeding_status === "active") ? 5 : 0)
      + ((female.breeding_status === "available" || female.breeding_status === "active") ? 5 : 0)
  );

  const riskLevel =
    score >= 80 ? "Niskie" :
    score >= 60 ? "Średnie" :
    "Wysokie";

  const apiKey = process.env.OPENAI_API_KEY;
  let aiRationale = null;

  if (apiKey) {
    try {
      const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: "Jesteś ekspertem kynologiem. Oceń zgodność hodowlaną pary psów w 2-3 zdaniach po polsku.",
            },
            {
              role: "user",
              content: `Pies: ${male.name} (${male.breed}), zdrowie: ${maleHealthNames.join(", ") || "brak danych"}. Suka: ${female.name} (${female.breed}), zdrowie: ${femaleHealthNames.join(", ") || "brak danych"}.`,
            },
          ],
          max_tokens: 200,
        }),
      });

      const aiData = await aiRes.json();
      aiRationale = aiData.choices?.[0]?.message?.content || null;
    } catch {
      aiRationale = null;
    }
  }

  await supabase.from("ai_matches").insert({
    male_dog_id,
    female_dog_id,
    score,
    risk_level: riskLevel,
    rationale: aiRationale,
  });

  return NextResponse.json({
    score,
    risk_level: riskLevel,
    male: { name: male.name, breed: male.breed, health: maleHealthNames },
    female: { name: female.name, breed: female.breed, health: femaleHealthNames },
    positives: compatGood,
    warnings: compatIssues,
    ai_rationale: aiRationale,
  });
}
