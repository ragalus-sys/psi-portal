"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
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
import type { Database } from "@/lib/supabase/types";

type ListingRow = Database["public"]["Tables"]["listings"]["Row"];
type DogOption = {
  id: string;
  name: string;
  breed: string;
  sex: "male" | "female";
};

export default function EditListingPage() {
  const params = useParams();
  const router = useRouter();
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const demoMode = !isSupabaseConfigured();
  const id = params.id as string;

  const [listing, setListing] = useState<ListingRow | null>(null);
  const [dogs, setDogs] = useState<DogOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!supabase || demoMode) {
      setLoading(false);
      return;
    }

    async function load() {
      const sb = supabase!;
      const { data: { user } } = await sb.auth.getUser();

      const { data: listingData } = await sb
        .from("listings")
        .select("*")
        .eq("id", id)
        .single();
      setListing(listingData as ListingRow);

      if (user) {
        const { data: dogsData } = await sb
          .from("dogs")
          .select("id,name,breed,sex")
          .eq("owner_id", user.id)
          .order("created_at", { ascending: false });
        setDogs((dogsData || []) as DogOption[]);
      }

      setLoading(false);
    }

    load();
  }, [id, supabase, demoMode]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    if (!supabase || !listing) {
      setMessage("Tryb demo: edycja zostałaby zapisana.");
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData(e.currentTarget);
    const { error } = await supabase
      .from("listings")
      .update({
        title: String(formData.get("title") || ""),
        type: String(formData.get("type") || "stud"),
        dog_id: String(formData.get("dog_id") || "") || null,
        description: String(formData.get("description") || "") || null,
        price_cents: Number(formData.get("price") || 0) * 100 || null,
        status: String(formData.get("status") || "draft"),
      })
      .eq("id", id);

    setIsSubmitting(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Zapisano!");
    router.refresh();
  }

  if (loading) {
    return (
      <main className="h-full overflow-y-auto p-6 lg:p-8">
        <p className="text-muted-foreground">Ładowanie...</p>
      </main>
    );
  }

  if (demoMode || !listing) {
    return (
      <main className="h-full overflow-y-auto p-6 lg:p-8">
        <p className="text-muted-foreground">Tryb demo lub brak ogłoszenia.</p>
        <Button asChild variant="outline" className="mt-4">
          <Link href="/dashboard/listings">Wróć</Link>
        </Button>
      </main>
    );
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
        <p className="text-sm text-muted-foreground">Edycja ogłoszenia</p>
        <h1 className="text-3xl font-bold">{listing.title}</h1>
      </div>

      <form
        onSubmit={onSubmit}
        className="mt-6 grid max-w-4xl gap-6 rounded-lg border bg-card p-5 lg:grid-cols-2"
      >
        <div className="grid gap-2 lg:col-span-2">
          <Label htmlFor="title">Tytuł</Label>
          <Input id="title" name="title" defaultValue={listing.title} required />
        </div>
        <div className="grid gap-2 lg:col-span-2">
          <Label htmlFor="dog_id">Powiązany pies</Label>
          <Select id="dog_id" name="dog_id" defaultValue={listing.dog_id || ""}>
            <option value="">Brak powiązania</option>
            {dogs.map((dog) => (
              <option key={dog.id} value={dog.id}>
                {dog.name} / {dog.breed} / {dog.sex === "male" ? "reproduktor" : "suka hodowlana"}
              </option>
            ))}
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="type">Typ</Label>
          <Select id="type" name="type" defaultValue={listing.type}>
            <option value="stud">Reproduktor</option>
            <option value="female">Suka hodowlana</option>
            <option value="litter">Planowany miot</option>
            <option value="puppy">Szczenięta</option>
            <option value="adoption">Adopcja</option>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="status">Status</Label>
          <Select id="status" name="status" defaultValue={listing.status}>
            <option value="draft">Szkic</option>
            <option value="active">Aktywne</option>
            <option value="published">Opublikowane</option>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="price">Cena PLN</Label>
          <Input
            id="price"
            name="price"
            type="number"
            min="0"
            step="50"
            defaultValue={listing.price_cents ? listing.price_cents / 100 : ""}
          />
        </div>
        <div className="grid gap-2 lg:col-span-2">
          <Label htmlFor="description">Opis</Label>
          <Textarea
            id="description"
            name="description"
            defaultValue={listing.description || ""}
          />
        </div>

        {message ? (
          <p className="rounded-md border bg-secondary p-3 text-sm text-muted-foreground lg:col-span-2">
            {message}
          </p>
        ) : null}

        {demoMode ? (
          <p className="text-sm text-muted-foreground lg:col-span-2">
            Tryb demo: skonfiguruj Supabase, aby zapisywać zmiany.
          </p>
        ) : null}

        <div className="lg:col-span-2">
          <Button type="submit" disabled={isSubmitting}>
            <Save className="h-4 w-4" />
            {isSubmitting ? "Zapisywanie..." : "Zapisz zmiany"}
          </Button>
        </div>
      </form>
    </main>
  );
}
