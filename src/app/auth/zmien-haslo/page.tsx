"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PublicHeader } from "@/components/public-header";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

export default function ChangePasswordPage() {
  const supabase = createSupabaseBrowserClient();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!supabase || !isSupabaseConfigured()) return;
    supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setReady(true);
    });
  }, [supabase]);

  async function handleChange(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    const { error } = await supabase.auth.updateUser({ password });
    setSaving(false);
    if (error) setMessage(error.message);
    else {
      setMessage("Hasło zostało zmienione. Za chwilę zostaniesz przekierowany.");
      setTimeout(() => router.push("/dashboard"), 2000);
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />
      <section className="mx-auto max-w-md px-6 py-20">
        <h1 className="text-3xl font-bold">Ustaw nowe hasło</h1>
        {ready ? (
          <form onSubmit={handleChange} className="mt-6 space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="password">Nowe hasło</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
            </div>
            {message && <p className="rounded-md border bg-secondary p-3 text-sm">{message}</p>}
            <Button type="submit" className="w-full" disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Zmień hasło
            </Button>
          </form>
        ) : (
          <p className="mt-6 text-muted-foreground">Weryfikacja linku resetującego...</p>
        )}
      </section>
    </main>
  );
}
