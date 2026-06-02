"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Plus, Trash2, Upload, ShieldCheck, Trophy, Camera, Save, AlertTriangle } from "lucide-react";
import { UploadButton } from "@/components/upload-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";
import type { Database } from "@/lib/supabase/types";

type DogRow = Database["public"]["Tables"]["dogs"]["Row"];
type HealthItem = { id: string; test_name: string; result: string; tested_at: string | null; document_url: string | null };
type TitleItem = { id: string; title: string; event: string | null; awarded_at: string | null };
type PhotoItem = { id: string; url: string; sort_order: number };

type Tab = "info" | "health" | "titles" | "photos";

export default function DogDetailPage() {
  const params = useParams();
  const router = useRouter();
  const supabase = createSupabaseBrowserClient();
  const demoMode = !isSupabaseConfigured();
  const dogId = params.id as string;

  const [dog, setDog] = useState<DogRow | null>(null);
  const [health, setHealth] = useState<HealthItem[]>([]);
  const [titles, setTitles] = useState<TitleItem[]>([]);
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("info");
  const [message, setMessage] = useState<string | null>(null);

  const [newHealth, setNewHealth] = useState({ test_name: "", result: "", tested_at: "" });
  const [newTitle, setNewTitle] = useState({ title: "", event: "", awarded_at: "" });
  const [newPhotoUrl, setNewPhotoUrl] = useState("");

  const fetchData = useCallback(async () => {
    setLoading(true);
    if (!supabase) {
      setLoading(false);
      return;
    }
    const { data: dogData } = await supabase.from("dogs").select("*").eq("id", dogId).single();
    setDog(dogData as DogRow);

    const { data: healthData } = await supabase.from("dog_health").select("*").eq("dog_id", dogId).order("created_at", { ascending: false });
    setHealth((healthData || []).map((r: any) => ({ id: r.id, test_name: r.test_name, result: r.result, tested_at: r.tested_at, document_url: r.document_url })));

    const { data: titlesData } = await supabase.from("dog_titles").select("*").eq("dog_id", dogId).order("created_at", { ascending: false });
    setTitles((titlesData || []).map((r: any) => ({ id: r.id, title: r.title, event: r.event, awarded_at: r.awarded_at })));

    const { data: photosData } = await supabase.from("dog_photos").select("*").eq("dog_id", dogId).order("sort_order", { ascending: true });
    setPhotos((photosData || []).map((r: any) => ({ id: r.id, url: r.url, sort_order: r.sort_order })));

    setLoading(false);
  }, [dogId, supabase]);

  useEffect(() => { fetchData(); }, [fetchData]);

  async function updateDog(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);
    if (!supabase || !dog) return;
    const form = new FormData(e.target as HTMLFormElement);
    const { error } = await supabase.from("dogs").update({
      name: String(form.get("name") || ""),
      kennel_name: String(form.get("kennel_name") || "") || null,
      breed: String(form.get("breed") || ""),
      sex: String(form.get("sex") || "male") as "male" | "female",
      birth_date: String(form.get("birth_date") || "") || null,
      city: String(form.get("city") || "") || null,
      country: String(form.get("country") || "Polska"),
      pedigree_number: String(form.get("pedigree_number") || "") || null,
      kennel_organization: String(form.get("kennel_organization") || "") || null,
      color: String(form.get("color") || "") || null,
      fci_group: String(form.get("fci_group") || "") || null,
      breeding_status: String(form.get("breeding_status") || "draft"),
    }).eq("id", dogId);
    if (error) setMessage(error.message);
    else setMessage("Zapisano!");
  }

  async function addHealth() {
    if (!supabase || !newHealth.test_name || !newHealth.result) return;
    const { error } = await supabase.from("dog_health").insert({
      dog_id: dogId, test_name: newHealth.test_name, result: newHealth.result, tested_at: newHealth.tested_at || null,
    });
    if (error) setMessage(error.message);
    else { setNewHealth({ test_name: "", result: "", tested_at: "" }); fetchData(); }
  }

  async function deleteHealth(id: string) {
    if (!supabase) return;
    await supabase.from("dog_health").delete().eq("id", id);
    fetchData();
  }

  async function addTitle() {
    if (!supabase || !newTitle.title) return;
    const { error } = await supabase.from("dog_titles").insert({
      dog_id: dogId, title: newTitle.title, event: newTitle.event || null, awarded_at: newTitle.awarded_at || null,
    });
    if (error) setMessage(error.message);
    else { setNewTitle({ title: "", event: "", awarded_at: "" }); fetchData(); }
  }

  async function deleteTitle(id: string) {
    if (!supabase) return;
    await supabase.from("dog_titles").delete().eq("id", id);
    fetchData();
  }

  async function addPhoto() {
    if (!supabase || !newPhotoUrl) return;
    const { error } = await supabase.from("dog_photos").insert({
      dog_id: dogId, url: newPhotoUrl, sort_order: photos.length,
    });
    if (error) setMessage(error.message);
    else { setNewPhotoUrl(""); fetchData(); }
  }

  async function deletePhoto(id: string) {
    if (!supabase) return;
    await supabase.from("dog_photos").delete().eq("id", id);
    fetchData();
  }

  function setPhotoOrder(id: string, dir: -1 | 1) {
    if (!supabase) return;
    const idx = photos.findIndex((p) => p.id === id);
    const target = idx + dir;
    if (target < 0 || target >= photos.length) return;
    const updated = [...photos];
    const temp = updated[idx].sort_order;
    updated[idx] = { ...updated[idx], sort_order: updated[target].sort_order };
    updated[target] = { ...updated[target], sort_order: temp };
    supabase.from("dog_photos").update({ sort_order: updated[idx].sort_order }).eq("id", updated[idx].id).then(() =>
      supabase.from("dog_photos").update({ sort_order: updated[target].sort_order }).eq("id", updated[target].id)
    );
    setPhotos(updated.sort((a, b) => a.sort_order - b.sort_order));
  }

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: "info", label: "Informacje", icon: <ShieldCheck className="h-4 w-4" /> },
    { key: "health", label: "Zdrowie", icon: <AlertTriangle className="h-4 w-4" /> },
    { key: "titles", label: "Osiągnięcia", icon: <Trophy className="h-4 w-4" /> },
    { key: "photos", label: "Zdjęcia", icon: <Camera className="h-4 w-4" /> },
  ];

  if (loading) {
    return (
      <main className="h-full overflow-y-auto p-6 lg:p-8">
        <p className="text-muted-foreground">Ładowanie...</p>
      </main>
    );
  }

  if (!dog) {
    return (
      <main className="h-full overflow-y-auto p-6 lg:p-8">
        <p className="text-muted-foreground">Nie znaleziono psa.</p>
        <Button asChild variant="outline" className="mt-4">
          <Link href="/dashboard/dogs">Wróć do listy</Link>
        </Button>
      </main>
    );
  }

  return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <Button asChild variant="ghost" className="mb-4 px-0">
        <Link href="/dashboard/dogs">
          <ArrowLeft className="h-4 w-4" />
          Wróć do listy psów
        </Link>
      </Button>

      <div>
        <p className="text-sm text-muted-foreground">Profil psa</p>
        <h1 className="text-3xl font-bold">{dog.name}</h1>
      </div>

      <div className="mt-4 flex gap-1 rounded-lg border bg-card p-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              tab === t.key ? "bg-primary text-primary-foreground" : "hover:bg-muted"
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {message ? (
        <p className="mt-4 rounded-md border bg-secondary p-3 text-sm text-muted-foreground">{message}</p>
      ) : null}
      {demoMode ? (
        <p className="mt-4 text-sm text-muted-foreground">Tryb demo: skonfiguruj Supabase, aby zarządzać danymi.</p>
      ) : null}

      {tab === "info" && (
        <form onSubmit={updateDog} className="mt-6 grid max-w-5xl gap-6 rounded-lg border bg-card p-5 lg:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="name">Imię psa</Label>
            <Input id="name" name="name" defaultValue={dog.name} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="kennel_name">Przydomek hodowlany</Label>
            <Input id="kennel_name" name="kennel_name" defaultValue={dog.kennel_name || ""} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="breed">Rasa</Label>
            <Input id="breed" name="breed" defaultValue={dog.breed} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="sex">Płeć</Label>
            <Select id="sex" name="sex" defaultValue={dog.sex}>
              <option value="male">Reproduktor</option>
              <option value="female">Suka hodowlana</option>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="birth_date">Data urodzenia</Label>
            <Input id="birth_date" name="birth_date" type="date" defaultValue={dog.birth_date || ""} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="city">Miasto</Label>
            <Input id="city" name="city" defaultValue={dog.city || ""} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="country">Kraj</Label>
            <Input id="country" name="country" defaultValue={dog.country || "Polska"} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="pedigree_number">Numer rodowodu</Label>
            <Input id="pedigree_number" name="pedigree_number" defaultValue={dog.pedigree_number || ""} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="kennel_organization">Organizacja</Label>
            <Input id="kennel_organization" name="kennel_organization" defaultValue={dog.kennel_organization || ""} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="color">Umaszczenie</Label>
            <Input id="color" name="color" defaultValue={dog.color || ""} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="fci_group">Grupa FCI</Label>
            <Input id="fci_group" name="fci_group" defaultValue={dog.fci_group || ""} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="breeding_status">Status hodowlany</Label>
            <Select id="breeding_status" name="breeding_status" defaultValue={dog.breeding_status}>
              <option value="draft">Szkic</option>
              <option value="available">Dostępny do krycia</option>
              <option value="planned_litter">Planowany miot</option>
              <option value="verification">Weryfikacja dokumentów</option>
            </Select>
          </div>
          <div className="lg:col-span-2">
            <Button type="submit"><Save className="h-4 w-4" /> Zapisz zmiany</Button>
          </div>
        </form>
      )}

      {tab === "health" && (
        <div className="mt-6 max-w-5xl">
          <div className="rounded-lg border bg-card p-5">
            <h2 className="text-lg font-semibold">Badania i certyfikaty</h2>
            {health.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">Brak badań. Dodaj pierwsze badanie.</p>
            ) : (
              <div className="mt-4 space-y-2">
                {health.map((h) => (
                  <div key={h.id} className="flex items-center justify-between gap-4 rounded-md border p-3">
                    <div>
                      <p className="font-medium">{h.test_name}</p>
                      <p className="text-sm text-muted-foreground">Wynik: {h.result} {h.tested_at ? `/ ${h.tested_at}` : ""}</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => deleteHealth(h.id)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-4 flex flex-wrap items-end gap-3">
              <div className="grid gap-1">
                <Label className="text-xs">Badanie</Label>
                <Input placeholder="HD, ED, PRA..." value={newHealth.test_name} onChange={(e) => setNewHealth({ ...newHealth, test_name: e.target.value })} />
              </div>
              <div className="grid gap-1">
                <Label className="text-xs">Wynik</Label>
                <Input placeholder="A, 0/0, clear..." value={newHealth.result} onChange={(e) => setNewHealth({ ...newHealth, result: e.target.value })} />
              </div>
              <div className="grid gap-1">
                <Label className="text-xs">Data</Label>
                <Input type="date" value={newHealth.tested_at} onChange={(e) => setNewHealth({ ...newHealth, tested_at: e.target.value })} />
              </div>
              <Button size="sm" onClick={addHealth}><Plus className="h-4 w-4" /> Dodaj</Button>
            </div>
          </div>
        </div>
      )}

      {tab === "titles" && (
        <div className="mt-6 max-w-5xl">
          <div className="rounded-lg border bg-card p-5">
            <h2 className="text-lg font-semibold">Tytuły i osiągnięcia</h2>
            {titles.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">Brak tytułów. Dodaj pierwsze osiągnięcie.</p>
            ) : (
              <div className="mt-4 space-y-2">
                {titles.map((t) => (
                  <div key={t.id} className="flex items-center justify-between gap-4 rounded-md border p-3">
                    <div>
                      <p className="font-medium">{t.title}</p>
                      <p className="text-sm text-muted-foreground">{t.event || ""} {t.awarded_at ? `/ ${t.awarded_at}` : ""}</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => deleteTitle(t.id)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-4 flex flex-wrap items-end gap-3">
              <div className="grid gap-1">
                <Label className="text-xs">Tytuł</Label>
                <Input placeholder="Ch. PL, CACIB..." value={newTitle.title} onChange={(e) => setNewTitle({ ...newTitle, title: e.target.value })} />
              </div>
              <div className="grid gap-1">
                <Label className="text-xs">Wydarzenie</Label>
                <Input placeholder="Wystawa Warszawa 2025" value={newTitle.event} onChange={(e) => setNewTitle({ ...newTitle, event: e.target.value })} />
              </div>
              <div className="grid gap-1">
                <Label className="text-xs">Data</Label>
                <Input type="date" value={newTitle.awarded_at} onChange={(e) => setNewTitle({ ...newTitle, awarded_at: e.target.value })} />
              </div>
              <Button size="sm" onClick={addTitle}><Plus className="h-4 w-4" /> Dodaj</Button>
            </div>
          </div>
        </div>
      )}

      {tab === "photos" && (
        <div className="mt-6 max-w-5xl">
          <div className="rounded-lg border bg-card p-5">
            <h2 className="text-lg font-semibold">Galeria zdjęć</h2>
            {photos.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">Brak zdjęć. Dodaj pierwsze zdjęcie.</p>
            ) : (
              <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {photos.map((p, i) => (
                  <div key={p.id} className="group relative overflow-hidden rounded-lg border">
                    <img src={p.url} alt="" className="aspect-4/3 w-full object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                      <Button variant="secondary" size="icon" disabled={i === 0} onClick={() => setPhotoOrder(p.id, -1)}>←</Button>
                      <Button variant="secondary" size="icon" disabled={i === photos.length - 1} onClick={() => setPhotoOrder(p.id, 1)}>→</Button>
                      <Button variant="destructive" size="icon" onClick={() => deletePhoto(p.id)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-4 flex flex-wrap items-end gap-3">
              <div className="flex-1 grid gap-1">
                <Label className="text-xs">URL zdjęcia</Label>
                <Input placeholder="https://images.unsplash.com/photo-..." value={newPhotoUrl} onChange={(e) => setNewPhotoUrl(e.target.value)} />
              </div>
              <UploadButton
                bucket="dogImages"
                onUploaded={(url) => setNewPhotoUrl(url)}
                label="Wybierz plik"
              />
              <Button size="sm" onClick={addPhoto}><Upload className="h-4 w-4" /> Dodaj</Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
