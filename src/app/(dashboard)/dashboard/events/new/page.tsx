"use client";

import { useMemo, useState } from "react";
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
import type { EventType, EventStatus } from "@/lib/supabase/types";
import { eventTypeLabels, statusLabels } from "@/data/events";

const eventTypes = Object.entries(eventTypeLabels) as [EventType, string][];
const eventStatuses = Object.entries(statusLabels) as [EventStatus, string][];

export default function NewEventPage() {
  const router = useRouter();
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const demoMode = !isSupabaseConfigured();
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") || "").trim();
    const slug = generateSlug(title);

    if (!title) {
      setMessage("Dodaj tytuł wydarzenia.");
      setIsSubmitting(false);
      return;
    }

    if (!supabase) {
      setMessage("Tryb demo: wydarzenie zostałoby zapisane w bazie.");
      setIsSubmitting(false);
      return;
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setMessage("Zaloguj się, aby zapisać wydarzenie.");
      setIsSubmitting(false);
      return;
    }

    const { error } = await supabase.from("events").insert({
      title,
      slug,
      type: String(formData.get("type") || "other") as EventType,
      description: String(formData.get("description") || ""),
      long_description: String(formData.get("longDescription") || "") || null,
      start_date: String(formData.get("startDate") || ""),
      end_date: String(formData.get("endDate") || "") || null,
      location: String(formData.get("location") || ""),
      city: String(formData.get("city") || "") || null,
      address: String(formData.get("address") || "") || null,
      organizer: String(formData.get("organizer") || "") || null,
      website_url: String(formData.get("websiteUrl") || "") || null,
      image_url: String(formData.get("imageUrl") || "") || null,
      status: String(formData.get("status") || "draft") as EventStatus,
      created_by: user.id,
    });

    setIsSubmitting(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    router.push("/dashboard/events");
    router.refresh();
  }

  return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <Button asChild variant="ghost" className="mb-4 px-0">
        <Link href="/dashboard/events">
          <ArrowLeft className="h-4 w-4" />
          Wróć do wydarzeń
        </Link>
      </Button>

      <div>
        <p className="text-sm text-muted-foreground">Nowy rekord events</p>
        <h1 className="text-3xl font-bold">Dodaj wydarzenie</h1>
      </div>

      <form
        onSubmit={onSubmit}
        className="mt-6 grid max-w-4xl gap-6 rounded-lg border bg-card p-5 lg:grid-cols-2"
      >
        <div className="grid gap-2 lg:col-span-2">
          <Label htmlFor="title">Tytuł wydarzenia</Label>
          <Input
            id="title"
            name="title"
            placeholder="Międzynarodowa Wystawa Psów Rasowych"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="type">Typ</Label>
          <Select id="type" name="type" defaultValue="exhibition">
            {eventTypes.map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="status">Status</Label>
          <Select id="status" name="status" defaultValue="draft">
            {eventStatuses.map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="startDate">Data rozpoczęcia</Label>
          <Input id="startDate" name="startDate" type="date" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="endDate">Data zakończenia</Label>
          <Input id="endDate" name="endDate" type="date" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="city">Miasto</Label>
          <Input id="city" name="city" placeholder="Warszawa" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="location">Miejsce</Label>
          <Input id="location" name="location" placeholder="Ptak Warsaw Expo" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="address">Adres</Label>
          <Input id="address" name="address" placeholder="Al. Katowicka 62" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="organizer">Organizator</Label>
          <Input id="organizer" name="organizer" placeholder="Związek Kynologiczny w Polsce" />
        </div>
        <div className="grid gap-2 lg:col-span-2">
          <Label htmlFor="description">Krótki opis</Label>
          <Textarea
            id="description"
            name="description"
            placeholder="Krótki opis wydarzenia (max 2 zdania)"
          />
        </div>
        <div className="grid gap-2 lg:col-span-2">
          <Label htmlFor="longDescription">Pełny opis</Label>
          <Textarea
            id="longDescription"
            name="longDescription"
            placeholder="Szczegółowy opis wydarzenia..."
            className="min-h-[120px]"
          />
        </div>
        <div className="grid gap-2 lg:col-span-2">
          <Label htmlFor="websiteUrl">Strona WWW</Label>
          <Input
            id="websiteUrl"
            name="websiteUrl"
            type="url"
            placeholder="https://..."
          />
        </div>
        <div className="grid gap-2 lg:col-span-2">
          <Label htmlFor="imageUrl">URL zdjęcia</Label>
          <Input
            id="imageUrl"
            name="imageUrl"
            type="url"
            placeholder="https://images.unsplash.com/..."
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
            zapisywał rekordy w tabeli events.
          </p>
        ) : null}

        <div className="lg:col-span-2">
          <Button type="submit" disabled={isSubmitting}>
            <Save className="h-4 w-4" />
            {isSubmitting ? "Zapisywanie..." : "Zapisz wydarzenie"}
          </Button>
        </div>
      </form>
    </main>
  );
}
