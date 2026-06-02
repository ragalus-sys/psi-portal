"use client";

import { useEffect, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ProfileData {
  id: string;
  email: string;
  name: string;
  avatar: string | null;
  role: string;
  city: string;
  country: string;
  description: string;
  verified: boolean;
}

export default function ProfileSettingsPage() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/profile")
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setMessage(data.error);
          return;
        }
        setProfile(data);
        setName(data.name);
        setCity(data.city || "");
        setDescription(data.description || "");
      })
      .catch(() => setMessage("Nie udało się załadować profilu"))
      .finally(() => setLoading(false));
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, city, description }),
      });
      const data = await res.json();
      if (data.error) {
        setMessage(data.error);
      } else {
        setMessage("Profil zaktualizowany");
      }
    } catch {
      setMessage("Błąd zapisu");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="h-full overflow-y-auto p-6 lg:p-8">
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      </main>
    );
  }

  return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <div>
        <p className="text-sm text-muted-foreground">Ustawienia konta</p>
        <h1 className="text-3xl font-bold">Profil</h1>
      </div>

      <form onSubmit={handleSave} className="mt-6 max-w-2xl space-y-5 rounded-lg border bg-card p-5">
        {profile && (
          <div className="grid gap-2">
            <Label>Email</Label>
            <Input value={profile.email} disabled />
          </div>
        )}
        <div className="grid gap-2">
          <Label htmlFor="name">Imię i nazwisko</Label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="city">Miasto</Label>
          <Input id="city" value={city} onChange={(e) => setCity(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="description">O hodowli</Label>
          <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={4} />
        </div>

        {message && (
          <p className="rounded-md border bg-secondary p-3 text-sm">{message}</p>
        )}

        <Button type="submit" disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Zapisz zmiany
        </Button>
      </form>
    </main>
  );
}
