"use client";

import { useEffect, useState } from "react";
import { Bell, Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface NotificationSettings {
  new_messages: boolean;
  mating_requests: boolean;
  ai_matching_results: boolean;
  document_verification: boolean;
  premium_changes: boolean;
}

const labels: Record<keyof NotificationSettings, string> = {
  new_messages: "Nowe wiadomości",
  mating_requests: "Zapytania o krycie",
  ai_matching_results: "Wyniki AI Matching",
  document_verification: "Weryfikacja dokumentów",
  premium_changes: "Zmiany w planie premium",
};

export default function NotificationSettingsPage() {
  const [settings, setSettings] = useState<NotificationSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/notification-settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) setSettings(data.settings);
        else setMessage(data.error);
      })
      .catch(() => setMessage("Błąd ładowania ustawień"))
      .finally(() => setLoading(false));
  }, []);

  async function handleSave() {
    if (!settings) return;
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/notification-settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      setMessage(data.error || "Ustawienia zapisane");
    } catch {
      setMessage("Błąd zapisu");
    } finally {
      setSaving(false);
    }
  }

  function toggle(key: keyof NotificationSettings) {
    setSettings((prev) => prev ? { ...prev, [key]: !prev[key] } : prev);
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
        <p className="text-sm text-muted-foreground">Preferencje kontaktu</p>
        <h1 className="text-3xl font-bold">Powiadomienia</h1>
      </div>

      <section className="mt-6 max-w-2xl rounded-lg border bg-card p-5">
        <div className="flex items-center gap-3">
          <Bell className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Email i realtime</h2>
        </div>
        <div className="mt-5 space-y-4">
          {settings && Object.keys(labels).map((key) => (
            <div key={key} className="flex items-center gap-3">
              <Checkbox
                id={key}
                checked={settings[key as keyof NotificationSettings]}
                onChange={() => toggle(key as keyof NotificationSettings)}
              />
              <Label htmlFor={key}>{labels[key as keyof NotificationSettings]}</Label>
            </div>
          ))}
        </div>

        {message && (
          <p className="mt-4 rounded-md border bg-secondary p-3 text-sm">{message}</p>
        )}

        <Button onClick={handleSave} disabled={saving} className="mt-5">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Zapisz zmiany
        </Button>
      </section>
    </main>
  );
}
