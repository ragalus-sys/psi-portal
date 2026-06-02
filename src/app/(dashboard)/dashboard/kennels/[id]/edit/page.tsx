"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";
import type { Database } from "@/lib/supabase/types";

type BreederProfile = Database["public"]["Tables"]["breeder_profiles"]["Row"];

export default function EditKennelPage() {
  const params = useParams();
  const router = useRouter();
  const supabase = createSupabaseBrowserClient();
  const demoMode = !isSupabaseConfigured();
  const id = params.id as string;

  const [profile, setProfile] = useState<BreederProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!supabase || demoMode) { setLoading(false); return; }
    supabase.from("breeder_profiles").select("*").eq("id", id).single().then(({ data }) => {
      setProfile(data as BreederProfile);
      setLoading(false);
    });
  }, [id, supabase, demoMode]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);
    if (!supabase || !profile) return;

    const form = new FormData(e.target as HTMLFormElement);
    const { error } = await supabase.from("breeder_profiles").update({
      name: String(form.get("name") || ""),
      city: String(form.get("city") || ""),
      country: String(form.get("country") || "Polska"),
      description: String(form.get("description") || "") || null,
    }).eq("id", id);

    setIsSubmitting(false);
    if (error) { setMessage(error.message); return; }
    setMessage("Zapisano!");
    router.refresh();
  }

  if (loading) return <main className="h-full overflow-y-auto p-6 lg:p-8"><p className="text-muted-foreground">Ładowanie...</p></main>;
  if (demoMode || !profile) return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <p className="text-muted-foreground">Tryb demo lub brak profilu.</p>
      <Button asChild variant="outline" className="mt-4"><Link href="/dashboard/kennels">Wróć</Link></Button>
    </main>
  );

  return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <Button asChild variant="ghost" className="mb-4 px-0">
        <Link href="/dashboard/kennels"><ArrowLeft className="h-4 w-4" /> Wróć do listy</Link>
      </Button>
      <div>
        <p className="text-sm text-muted-foreground">Edycja hodowli</p>
        <h1 className="text-3xl font-bold">{profile.name}</h1>
      </div>
      <form onSubmit={onSubmit} className="mt-6 grid max-w-3xl gap-6 rounded-lg border bg-card p-5">
        <div className="grid gap-2">
          <Label htmlFor="name">Nazwa hodowli</Label>
          <Input id="name" name="name" defaultValue={profile.name} required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="city">Miasto</Label>
          <Input id="city" name="city" defaultValue={profile.city} required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="country">Kraj</Label>
          <Input id="country" name="country" defaultValue={profile.country} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="description">Opis</Label>
          <Textarea id="description" name="description" defaultValue={profile.description || ""} rows={5} />
        </div>
        {message ? <p className="rounded-md border bg-secondary p-3 text-sm">{message}</p> : null}
        <div><Button type="submit" disabled={isSubmitting}><Save className="h-4 w-4" /> Zapisz zmiany</Button></div>
      </form>
    </main>
  );
}
