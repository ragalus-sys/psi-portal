"use client";

import { useEffect, useState, useCallback } from "react";
import { AlertTriangle, Sparkles, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

interface MatchResult {
  id: string;
  male_name: string;
  female_name: string;
  score: number;
  risk_level: string;
  rationale: string | null;
}

export default function MatchingPage() {
  const supabase = createSupabaseBrowserClient();
  const demoMode = !isSupabaseConfigured();
  const [matches, setMatches] = useState<MatchResult[]>([]);
  const [dogs, setDogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [calculating, setCalculating] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    if (!supabase) { setLoading(false); return; }
    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user) { setLoading(false); return; }

    const { data: dogData } = await supabase.from("dogs").select("*").eq("owner_id", userData.user.id);
    setDogs((dogData || []));

    const { data: matchData } = await supabase
      .from("ai_matches")
      .select("*")
      .order("score", { ascending: false });

    if (!matchData) { setLoading(false); return; }

    const dogIds = new Set<string>();
    (matchData as any[]).forEach((m: any) => { dogIds.add(m.male_dog_id); dogIds.add(m.female_dog_id); });

    const { data: allDogs } = await supabase.from("dogs").select("id, name").in("id", [...dogIds]);
    const nameMap = new Map((allDogs || []).map((d: any) => [d.id, d.name]));

    setMatches((matchData as any[]).map((m) => ({
      id: m.id,
      male_name: nameMap.get(m.male_dog_id) || "Nieznany",
      female_name: nameMap.get(m.female_dog_id) || "Nieznana",
      score: m.score,
      risk_level: m.risk_level,
      rationale: m.rationale,
    })));
    setLoading(false);
  }, [supabase]);

  useEffect(() => { fetchData(); }, [fetchData]);

  async function runMatching() {
    if (!supabase || dogs.length < 2) { setMessage("Potrzebujesz co najmniej 2 psów."); return; }
    setCalculating(true);
    setMessage(null);
    const males = dogs.filter((d) => d.sex === "male");
    const females = dogs.filter((d) => d.sex === "female");
    if (males.length === 0 || females.length === 0) { setMessage("Potrzebujesz psa i suki."); setCalculating(false); return; }

    let count = 0;
    for (const male of males) {
      for (const female of females) {
        try {
          const res = await fetch("/api/ai/match", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ male_dog_id: male.id, female_dog_id: female.id }),
          });
          if (res.ok) count++;
        } catch { /* skip */ }
      }
    }
    setCalculating(false);
    setMessage(`Obliczono ${count} dopasowań.`);
    fetchData();
  }

  const riskColors: Record<string, string> = {
    Niskie: "text-accent bg-accent/10",
    Średnie: "text-warning bg-warning/10",
    Wysokie: "text-destructive bg-destructive/10",
  };

  if (demoMode) {
    return (
      <main className="h-full overflow-y-auto p-6 lg:p-8">
        <p className="text-muted-foreground">Tryb demo: skonfiguruj Supabase.</p>
      </main>
    );
  }

  return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">AI Matching Engine</p>
          <h1 className="text-3xl font-bold">Dopasowania hodowlane</h1>
        </div>
        <Button onClick={runMatching} disabled={calculating || dogs.length < 2}>
          {calculating ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
          {calculating ? "Obliczanie..." : "Uruchom AI Matching"}
        </Button>
      </div>

      {message ? <p className="mt-4 rounded-md border bg-secondary p-3 text-sm">{message}</p> : null}

      {loading ? (
        <div className="mt-6 flex justify-center"><Loader2 className="h-6 w-6 animate-spin" /></div>
      ) : matches.length === 0 ? (
        <div className="mt-6 rounded-lg border bg-card p-6 text-sm text-muted-foreground">
          Brak dopasowań. Dodaj psy i uruchom AI Matching.
        </div>
      ) : (
        <div className="mt-6 grid gap-4">
          {matches.map((match) => (
            <article key={match.id} className="rounded-lg border bg-card p-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <h2 className="text-xl font-semibold">{match.male_name} + {match.female_name}</h2>
                  {match.rationale && (
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{match.rationale}</p>
                  )}
                </div>
                <div className="flex gap-3">
                  <span className="rounded-md bg-primary/10 px-3 py-2 text-sm font-bold text-primary">{match.score}/100</span>
                  <span className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm ${riskColors[match.risk_level] || "bg-secondary"}`}>
                    <AlertTriangle className="h-4 w-4" /> Ryzyko: {match.risk_level}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
