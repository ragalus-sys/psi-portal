"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

export default function NewKennelPage() {
  const router = useRouter();
  const supabase = createSupabaseBrowserClient();
  const demoMode = !isSupabaseConfigured();
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const form = new FormData(e.target as HTMLFormElement);
    const name = String(form.get("name") || "").trim();
    const city = String(form.get("city") || "").trim();

    if (!name || !city) {
      setMessage("Uzupełnij nazwę hodowli i miasto.");
      setIsSubmitting(false);
      return;
    }

    if (!supabase) {
      setMessage("Tryb demo: profil hodowli zostałby zapisany.");
      setIsSubmitting(false);
      return;
    }

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      setMessage("Zaloguj się, aby zapisać profil hodowli.");
      setIsSubmitting(false);
      return;
    }

    const { error } = await supabase.from("breeder_profiles").insert({
      user_id: user.id,
      name,
      city,
      country: String(form.get("country") || "Polska"),
      description: String(form.get("description") || "") || null,
    });

    setIsSubmitting(false);
    if (error) { setMessage(error.message); return; }
    router.push("/dashboard/kennels");
    router.refresh();
  }

  return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <Button asChild variant="ghost" className="mb-4 px-0">
        <Link href="/dashboard/kennels">
          <ArrowLeft className="h-4 w-4" />
          Wróć do listy hodowli
        </Link>
      </Button>

      <div>
        <p className="text-sm text-muted-foreground">Nowa hodowla</p>
        <h1 className="text-3xl font-bold">Dodaj profil hodowli</h1>
      </div>

      <form onSubmit={onSubmit} className="mt-6 grid max-w-3xl gap-6 rounded-lg border bg-card p-5">
        <div className="grid gap-2">
          <Label htmlFor="name">Nazwa hodowli</Label>
          <Input id="name" name="name" placeholder="Golden Star FCI" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="city">Miasto</Label>
          <Input id="city" name="city" placeholder="Warszawa" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="country">Kraj</Label>
          <Input id="country" name="country" placeholder="Polska" defaultValue="Polska" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="description">Opis hodowli</Label>
          <Textarea id="description" name="description" placeholder="Opisz swoją hodowlę, doświadczenie, osiągnięcia..." rows={5} />
        </div>

        {message ? (
          <p className="rounded-md border bg-secondary p-3 text-sm text-muted-foreground">{message}</p>
        ) : null}
        {demoMode ? (
          <p className="text-sm text-muted-foreground">Tryb demo: skonfiguruj Supabase, aby zapisywać.</p>
        ) : null}

        <div>
          <Button type="submit" disabled={isSubmitting}>
            <Save className="h-4 w-4" />
            {isSubmitting ? "Zapisywanie..." : "Zapisz profil"}
          </Button>
        </div>
      </form>
    </main>
  );
}
