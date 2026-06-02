"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

type DogOption = {
  id: string;
  name: string;
  breed: string;
  city: string | null;
  sex: "male" | "female";
};

export default function NewListingPage() {
  const router = useRouter();
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const demoMode = !isSupabaseConfigured();
  const [dogs, setDogs] = useState<DogOption[]>([]);
  const [dogsLoaded, setDogsLoaded] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadDogs() {
      if (!supabase) {
        setDogsLoaded(true);
        return;
      }

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setDogsLoaded(true);
        return;
      }

      const { data } = await supabase
        .from("dogs")
        .select("id,name,breed,city,sex")
        .eq("owner_id", user.id)
        .order("created_at", { ascending: false });

      if (active) {
        setDogs((data || []) as DogOption[]);
        setDogsLoaded(true);
      }
    }

    loadDogs();

    return () => {
      active = false;
    };
  }, [supabase]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") || "").trim();
    const type = String(formData.get("type") || "stud");
    const price = Number(formData.get("price") || 0);
    const dogId = String(formData.get("dog_id") || "") || null;

    if (!title) {
      setMessage("Dodaj tytuł ogłoszenia.");
      setIsSubmitting(false);
      return;
    }

    if (!supabase) {
      setMessage("Tryb demo: ogłoszenie zostałoby zapisane w tabeli listings.");
      setIsSubmitting(false);
      return;
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setMessage("Zaloguj się, aby zapisać ogłoszenie w Supabase.");
      setIsSubmitting(false);
      return;
    }

    const { error } = await supabase.from("listings").insert({
      owner_id: user.id,
      dog_id: dogId,
      type,
      title,
      description: String(formData.get("description") || "") || null,
      price_cents: Number.isFinite(price) && price > 0 ? price * 100 : null,
      currency: "PLN",
      status: String(formData.get("status") || "draft"),
    });

    setIsSubmitting(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    router.push("/dashboard/listings");
    router.refresh();
  }

  return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <Button asChild variant="ghost" className="mb-4 px-0">
        <Link href="/dashboard/listings">
          <ArrowLeft className="h-4 w-4" />
          Wróć do ogłoszeń
        </Link>
      </Button>

      <div>
        <p className="text-sm text-muted-foreground">Nowy rekord listings</p>
        <h1 className="text-3xl font-bold">Dodaj ogłoszenie</h1>
      </div>

      <form
        onSubmit={onSubmit}
        className="mt-6 grid max-w-4xl gap-6 rounded-lg border bg-card p-5 lg:grid-cols-2"
      >
        <div className="grid gap-2 lg:col-span-2">
          <Label htmlFor="title">Tytuł</Label>
          <Input
            id="title"
            name="title"
            placeholder="Rex Golden Star dostępny do krycia"
            required
          />
        </div>
        <div className="grid gap-2 lg:col-span-2">
          <Label htmlFor="dog_id">Powiązany pies</Label>
          <Select id="dog_id" name="dog_id" disabled={!dogsLoaded}>
            <option value="">
              {dogsLoaded ? "Bez powiązania z psem" : "Ładowanie psów..."}
            </option>
            {dogs.map((dog) => (
              <option key={dog.id} value={dog.id}>
                {dog.name} / {dog.breed} /{" "}
                {dog.sex === "male" ? "reproduktor" : "suka hodowlana"}
                {dog.city ? ` / ${dog.city}` : ""}
              </option>
            ))}
          </Select>
          <p className="text-xs text-muted-foreground">
            Powiązanie pozwala automatycznie pokazać rasę, miasto i profil psa w
            ogłoszeniu.
          </p>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="type">Typ</Label>
          <Select id="type" name="type" defaultValue="stud">
            <option value="stud">Reproduktor</option>
            <option value="female">Suka hodowlana</option>
            <option value="litter">Planowany miot</option>
            <option value="puppy">Szczenięta</option>
            <option value="adoption">Adopcja</option>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="status">Status</Label>
          <Select id="status" name="status" defaultValue="draft">
            <option value="draft">Szkic</option>
            <option value="active">Aktywne</option>
            <option value="published">Opublikowane</option>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="price">Cena PLN</Label>
          <Input id="price" name="price" type="number" min="0" step="50" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="city">Miasto</Label>
          <Input id="city" name="city" placeholder="Warszawa" />
        </div>
        <div className="grid gap-2 lg:col-span-2">
          <Label htmlFor="description">Opis</Label>
          <Textarea
            id="description"
            name="description"
            placeholder="Warunki krycia, badania, rodowód, preferowany kontakt."
          />
        </div>

        {message ? (
          <p className="rounded-md border bg-secondary p-3 text-sm text-muted-foreground lg:col-span-2">
            {message}
          </p>
        ) : null}

        {demoMode ? (
          <p className="text-sm text-muted-foreground lg:col-span-2">
            Tryb demo: skonfiguruj Supabase w `.env.local`, aby formularz
            zapisywał rekordy w tabeli listings.
          </p>
        ) : null}

        <div className="lg:col-span-2">
          <Button type="submit" disabled={isSubmitting}>
            <Save className="h-4 w-4" />
            {isSubmitting ? "Zapisywanie..." : "Zapisz ogłoszenie"}
          </Button>
        </div>
      </form>
    </main>
  );
}
