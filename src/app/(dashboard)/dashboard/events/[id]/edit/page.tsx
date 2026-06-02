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
import type { EventType, EventStatus } from "@/lib/supabase/types";
import { eventTypeLabels, statusLabels } from "@/data/events";

const eventTypes = Object.entries(eventTypeLabels) as [EventType, string][];
const eventStatuses = Object.entries(statusLabels) as [EventStatus, string][];

type EventRow = {
  id: string;
  title: string;
  slug: string;
  type: string;
  description: string;
  long_description: string | null;
  start_date: string;
  end_date: string | null;
  location: string;
  city: string | null;
  address: string | null;
  organizer: string | null;
  website_url: string | null;
  image_url: string | null;
  status: string;
};

export default function EditEventPage() {
  const params = useParams();
  const router = useRouter();
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const demoMode = !isSupabaseConfigured();
  const id = params.id as string;
  const [event, setEvent] = useState<EventRow | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!supabase || demoMode) {
      setLoading(false);
      return;
    }
    supabase
      .from("events")
      .select("*")
      .eq("id", id)
      .single()
      .then(({ data }) => {
        setEvent(data as EventRow);
        setLoading(false);
      });
  }, [id, supabase, demoMode]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    if (!supabase || !event) {
      setMessage("Tryb demo: edycja zostałaby zapisana.");
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData(e.currentTarget);
    const { error } = await supabase
      .from("events")
      .update({
        title: String(formData.get("title") || ""),
        type: String(formData.get("type") || "other"),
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

  if (demoMode || !event) {
    return (
      <main className="h-full overflow-y-auto p-6 lg:p-8">
        <p className="text-muted-foreground">Tryb demo lub brak wydarzenia.</p>
        <Button asChild variant="outline" className="mt-4">
          <Link href="/dashboard/events">Wróć</Link>
        </Button>
      </main>
    );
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
        <p className="text-sm text-muted-foreground">Edycja rekordu events</p>
        <h1 className="text-3xl font-bold">Edytuj wydarzenie</h1>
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
            defaultValue={event.title}
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="type">Typ</Label>
          <Select id="type" name="type" defaultValue={event.type}>
            {eventTypes.map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="status">Status</Label>
          <Select id="status" name="status" defaultValue={event.status}>
            {eventStatuses.map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="startDate">Data rozpoczęcia</Label>
          <Input id="startDate" name="startDate" type="date" defaultValue={event.start_date?.split("T")[0]} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="endDate">Data zakończenia</Label>
          <Input id="endDate" name="endDate" type="date" defaultValue={event.end_date?.split("T")[0] || ""} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="city">Miasto</Label>
          <Input id="city" name="city" defaultValue={event.city || ""} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="location">Miejsce</Label>
          <Input id="location" name="location" defaultValue={event.location} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="address">Adres</Label>
          <Input id="address" name="address" defaultValue={event.address || ""} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="organizer">Organizator</Label>
          <Input id="organizer" name="organizer" defaultValue={event.organizer || ""} />
        </div>
        <div className="grid gap-2 lg:col-span-2">
          <Label htmlFor="description">Krótki opis</Label>
          <Textarea id="description" name="description" defaultValue={event.description} />
        </div>
        <div className="grid gap-2 lg:col-span-2">
          <Label htmlFor="longDescription">Pełny opis</Label>
          <Textarea id="longDescription" name="longDescription" className="min-h-[120px]" defaultValue={event.long_description || ""} />
        </div>
        <div className="grid gap-2 lg:col-span-2">
          <Label htmlFor="websiteUrl">Strona WWW</Label>
          <Input id="websiteUrl" name="websiteUrl" type="url" defaultValue={event.website_url || ""} />
        </div>
        <div className="grid gap-2 lg:col-span-2">
          <Label htmlFor="imageUrl">URL zdjęcia</Label>
          <Input id="imageUrl" name="imageUrl" type="url" defaultValue={event.image_url || ""} />
        </div>

        {message ? (
          <p className="rounded-md border bg-secondary p-3 text-sm text-muted-foreground lg:col-span-2">
            {message}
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
