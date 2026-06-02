"use client";

import { Suspense, useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle, XCircle, Loader2, Send, ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";
import type { Database } from "@/lib/supabase/types";

type MatingRequest = Database["public"]["Tables"]["mating_requests"]["Row"];
type DogRow = Database["public"]["Tables"]["dogs"]["Row"];

const statusLabels: Record<string, string> = {
  pending: "Oczekuje",
  accepted: "Zaakceptowane",
  rejected: "Odrzucone",
  completed: "Zrealizowane",
};

const statusColors: Record<string, string> = {
  pending: "bg-warning/10 text-warning",
  accepted: "bg-accent/10 text-accent",
  rejected: "bg-destructive/10 text-destructive",
  completed: "bg-primary/10 text-primary",
};

function MatingRequestsInner() {
  const searchParams = useSearchParams();
  const supabase = createSupabaseBrowserClient();
  const demoMode = !isSupabaseConfigured();
  const [requests, setRequests] = useState<(MatingRequest & { male_name?: string; female_name?: string })[]>([]);
  const [dogs, setDogs] = useState<DogRow[]>([]);
  const [allDogs, setAllDogs] = useState<DogRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [showNewForm, setShowNewForm] = useState(false);
  const [femaleSearch, setFemaleSearch] = useState("");
  const [newRequest, setNewRequest] = useState({
    receiver_id: "", male_dog_id: "", female_dog_id: "", message: "",
  });

  const fetchData = useCallback(async () => {
    if (!supabase) { setLoading(false); return; }
    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user) { setLoading(false); return; }

    const { data: reqData } = await supabase
      .from("mating_requests")
      .select("*")
      .or(`sender_id.eq.${userData.user.id},receiver_id.eq.${userData.user.id}`)
      .order("created_at", { ascending: false });

    const { data: dogData } = await supabase
      .from("dogs")
      .select("*")
      .eq("owner_id", userData.user.id);

    setDogs((dogData || []) as DogRow[]);

    const { data: allDogData } = await supabase
      .from("dogs")
      .select("*")
      .neq("owner_id", userData.user.id)
      .limit(50);

    setAllDogs((allDogData || []) as DogRow[]);

    if (!reqData) { setLoading(false); return; }

    const dogIds = new Set<string>();
    reqData.forEach((r: any) => {
      if (r.male_dog_id) dogIds.add(r.male_dog_id);
      if (r.female_dog_id) dogIds.add(r.female_dog_id);
    });

    const { data: nameData } = await supabase
      .from("dogs")
      .select("id, name")
      .in("id", [...dogIds]);

    const dogNameMap = new Map((nameData || []).map((d: any) => [d.id, d.name]));

    setRequests(
      (reqData as any[]).map((r) => ({
        ...r,
        male_name: r.male_dog_id ? dogNameMap.get(r.male_dog_id) : undefined,
        female_name: r.female_dog_id ? dogNameMap.get(r.female_dog_id) : undefined,
      }))
    );
    setLoading(false);
  }, [supabase]);

  useEffect(() => { fetchData(); }, [fetchData]);

  useEffect(() => {
    const maleId = searchParams.get("male_dog_id");
    const femaleId = searchParams.get("female_dog_id");
    const receiverId = searchParams.get("receiver_id");
    if (maleId || femaleId || receiverId) {
      setNewRequest((prev) => ({
        ...prev,
        male_dog_id: maleId || prev.male_dog_id,
        female_dog_id: femaleId || prev.female_dog_id,
        receiver_id: receiverId || prev.receiver_id,
      }));
      setShowNewForm(true);
    }
  }, [searchParams]);

  async function updateStatus(id: string, status: string) {
    if (!supabase) return;
    await supabase.from("mating_requests").update({ status }).eq("id", id);
    fetchData();
  }

  async function sendRequest() {
    if (!supabase) return;
    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user) { setMessage("Zaloguj się."); return; }
    if (!newRequest.male_dog_id || !newRequest.female_dog_id) {
      setMessage("Wybierz psa i sukę."); return;
    }

    const maleDog = dogs.find((d) => d.id === newRequest.male_dog_id);
    if (!maleDog) { setMessage("Nie znaleziono psa."); return; }

    const receiverId = maleDog.owner_id;
    if (receiverId === userData.user.id) {
      setMessage("Nie możesz wysłać zapytania do samego siebie.");
      return;
    }

    const { error } = await supabase.from("mating_requests").insert({
      sender_id: userData.user.id,
      receiver_id: receiverId,
      male_dog_id: newRequest.male_dog_id,
      female_dog_id: newRequest.female_dog_id,
      message: newRequest.message || null,
    });

    if (error) { setMessage(error.message); return; }

    await supabase.from("notifications").insert({
      user_id: receiverId,
      type: "mating_request",
      title: "Nowe zapytanie o krycie",
      body: `Otrzymałeś nowe zapytanie o krycie.`,
      is_read: false,
    });

    setShowNewForm(false);
    setNewRequest({ receiver_id: "", male_dog_id: "", female_dog_id: "", message: "" });
    setMessage("Zapytanie wysłane!");
    fetchData();
  }

  if (demoMode) {
    return (
      <main className="h-full overflow-y-auto p-6 lg:p-8">
        <p className="text-muted-foreground">Tryb demo: skonfiguruj Supabase, aby korzystać z zapytań o krycie.</p>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="flex h-full items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </main>
    );
  }

  return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Hodowla</p>
          <h1 className="text-3xl font-bold">Zapytania o krycie</h1>
        </div>
        <Button onClick={() => setShowNewForm(!showNewForm)}>
          <Send className="h-4 w-4" /> Nowe zapytanie
        </Button>
      </div>

      {message ? (
        <p className="mt-4 rounded-md border bg-secondary p-3 text-sm">{message}</p>
      ) : null}

      {showNewForm && dogs.length >= 1 && (
        <div className="mt-6 rounded-lg border bg-card p-5 max-w-2xl">
          <h2 className="text-lg font-semibold">Wyślij zapytanie o krycie</h2>
          <div className="mt-4 grid gap-4">
            <div className="grid gap-2">
              <Label>Twój pies (reproduktor)</Label>
              <select
                className="flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm"
                value={newRequest.male_dog_id}
                onChange={(e) => setNewRequest({ ...newRequest, male_dog_id: e.target.value })}
              >
                <option value="">Wybierz psa...</option>
                {dogs.filter((d) => d.sex === "male").map((d) => (
                  <option key={d.id} value={d.id}>{d.name} ({d.breed})</option>
                ))}
              </select>
            </div>
            <div className="grid gap-2">
              <Label>Suka hodowlana</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Szukaj suki po nazwie lub rasie..."
                  className="pl-9"
                  value={femaleSearch}
                  onChange={(e) => setFemaleSearch(e.target.value)}
                />
              </div>
              {femaleSearch && (
                <div className="max-h-48 overflow-y-auto rounded-md border bg-background p-1">
                  {allDogs
                    .filter(
                      (d) =>
                        d.sex === "female" &&
                        (d.name.toLowerCase().includes(femaleSearch.toLowerCase()) ||
                          d.breed.toLowerCase().includes(femaleSearch.toLowerCase()))
                    )
                    .slice(0, 10)
                    .map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        className={`w-full rounded-sm px-3 py-2 text-left text-sm hover:bg-secondary ${
                          newRequest.female_dog_id === d.id ? "bg-secondary font-medium" : ""
                        }`}
                        onClick={() => {
                          setNewRequest({ ...newRequest, female_dog_id: d.id, receiver_id: d.owner_id });
                          setFemaleSearch("");
                        }}
                      >
                        {d.name} ({d.breed}) — {d.city || "Lokalizacja nieznana"}
                      </button>
                    ))}
                  {allDogs.filter(
                    (d) =>
                      d.sex === "female" &&
                      (d.name.toLowerCase().includes(femaleSearch.toLowerCase()) ||
                        d.breed.toLowerCase().includes(femaleSearch.toLowerCase()))
                  ).length === 0 && (
                    <p className="px-3 py-2 text-sm text-muted-foreground">Brak wyników</p>
                  )}
                </div>
              )}
              {newRequest.female_dog_id && !femaleSearch && (
                <p className="text-sm text-accent">
                  Wybrano: {allDogs.find((d) => d.id === newRequest.female_dog_id)?.name || "Nieznana suka"}
                </p>
              )}
            </div>
            <div className="grid gap-2">
              <Label>Wiadomość</Label>
              <Textarea
                placeholder="Przedstaw warunki krycia, terminy..."
                value={newRequest.message}
                onChange={(e) => setNewRequest({ ...newRequest, message: e.target.value })}
                rows={3}
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={sendRequest} disabled={!newRequest.male_dog_id || !newRequest.female_dog_id}>
                <Send className="h-4 w-4" /> Wyślij
              </Button>
              <Button variant="outline" onClick={() => setShowNewForm(false)}>Anuluj</Button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 space-y-3">
        {requests.length > 0 ? requests.map((req) => (
          <div key={req.id} className="rounded-lg border bg-card p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{req.male_name || "Nieznany pies"}</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  <span className="font-semibold">{req.female_name || "Nieznana suka"}</span>
                </div>
                {req.message && (
                  <p className="mt-2 text-sm text-muted-foreground">{req.message}</p>
                )}
                <p className="mt-1 text-xs text-muted-foreground">
                  {new Date(req.created_at).toLocaleDateString("pl-PL")}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded-md px-3 py-1 text-sm font-medium ${statusColors[req.status] || "bg-secondary"}`}>
                  {statusLabels[req.status] || req.status}
                </span>
                {req.status === "pending" && (
                  <div className="flex gap-1">
                    <Button size="sm" variant="outline" onClick={() => updateStatus(req.id, "accepted")}>
                      <CheckCircle className="h-4 w-4" /> Akceptuj
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => updateStatus(req.id, "rejected")}>
                      <XCircle className="h-4 w-4" /> Odrzuć
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )) : (
          <div className="rounded-lg border bg-card p-6 text-sm text-muted-foreground">
            Brak zapytań o krycie. Wyślij pierwsze zapytanie, aby rozpocząć.
          </div>
        )}
      </div>
    </main>
  );
}

export default function MatingRequestsPage() {
  return (
    <Suspense fallback={
      <main className="flex h-full items-center justify-center p-6 lg:p-8">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </main>
    }>
      <MatingRequestsInner />
    </Suspense>
  );
}
