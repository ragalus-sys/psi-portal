"use client";

import { useState } from "react";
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

export default function NewDogPage() {
  const router = useRouter();
  const supabase = createSupabaseBrowserClient();
  const demoMode = !isSupabaseConfigured();
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const breed = String(formData.get("breed") || "").trim();
    const sex = String(formData.get("sex") || "male") as "male" | "female";

    if (!name || !breed) {
      setMessage("Uzupełnij przynajmniej imię psa i rasę.");
      setIsSubmitting(false);
      return;
    }

    if (!supabase) {
      setMessage("Tryb demo: profil zostałby zapisany w tabeli dogs.");
      setIsSubmitting(false);
      return;
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setMessage("Zaloguj się, aby zapisać profil psa w Supabase.");
      setIsSubmitting(false);
      return;
    }

    const { error } = await supabase.from("dogs").insert({
      owner_id: user.id,
      name,
      kennel_name: String(formData.get("kennel_name") || "") || null,
      breed,
      sex,
      birth_date: String(formData.get("birth_date") || "") || null,
      country: "Polska",
      city: String(formData.get("city") || "") || null,
      pedigree_number: String(formData.get("pedigree_number") || "") || null,
      kennel_organization:
        String(formData.get("kennel_organization") || "") || null,
      color: String(formData.get("color") || "") || null,
      fci_group: String(formData.get("fci_group") || "") || null,
      breeding_status: String(formData.get("breeding_status") || "draft"),
    });

    setIsSubmitting(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    router.push("/dashboard/dogs");
    router.refresh();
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
        <p className="text-sm text-muted-foreground">Nowy rekord dogs</p>
        <h1 className="text-3xl font-bold">Dodaj profil psa</h1>
      </div>

      <form
        onSubmit={onSubmit}
        className="mt-6 grid max-w-5xl gap-6 rounded-lg border bg-card p-5 lg:grid-cols-2"
      >
        <div className="grid gap-2">
          <Label htmlFor="name">Imię psa</Label>
          <Input id="name" name="name" placeholder="Rex Golden Star" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="kennel_name">Przydomek hodowlany</Label>
          <Input id="kennel_name" name="kennel_name" placeholder="Golden Star" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="breed">Rasa</Label>
          <Input id="breed" name="breed" placeholder="Golden retriever" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="sex">Płeć</Label>
          <Select id="sex" name="sex" defaultValue="male">
            <option value="male">Reproduktor</option>
            <option value="female">Suka hodowlana</option>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="birth_date">Data urodzenia</Label>
          <Input id="birth_date" name="birth_date" type="date" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="city">Miasto</Label>
          <Input id="city" name="city" placeholder="Warszawa" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="pedigree_number">Numer rodowodu</Label>
          <Input id="pedigree_number" name="pedigree_number" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="kennel_organization">Organizacja</Label>
          <Input id="kennel_organization" name="kennel_organization" placeholder="ZKwP / FCI" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="color">Umaszczenie</Label>
          <Input id="color" name="color" placeholder="zloty" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="fci_group">Grupa FCI</Label>
          <Input id="fci_group" name="fci_group" placeholder="VIII" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="breeding_status">Status hodowlany</Label>
          <Select id="breeding_status" name="breeding_status" defaultValue="available">
            <option value="draft">Szkic</option>
            <option value="available">Dostępny do krycia</option>
            <option value="planned_litter">Planowany miot</option>
            <option value="verification">Weryfikacja dokumentów</option>
          </Select>
        </div>
        <div className="grid gap-2 lg:col-span-2">
          <Label htmlFor="notes">Notatki hodowlane</Label>
          <Textarea
            id="notes"
            name="notes"
            placeholder="Miejsce na opis temperamentu, osiągnięć i najważniejszych badań."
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
            zapisywał rekordy w tabeli dogs.
          </p>
        ) : null}

        <div className="lg:col-span-2">
          <Button type="submit" disabled={isSubmitting}>
            <Save className="h-4 w-4" />
            {isSubmitting ? "Zapisywanie..." : "Zapisz profil"}
          </Button>
        </div>
      </form>
    </main>
  );
}
