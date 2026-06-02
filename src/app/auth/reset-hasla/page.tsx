"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PublicHeader } from "@/components/public-header";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const supabase = createSupabaseBrowserClient();
  const demoMode = !isSupabaseConfigured();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase || demoMode) { setMessage("Tryb demo: funkcja dostępna z Supabase."); return; }
    setSending(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/zmien-haslo`,
    });
    setSending(false);
    if (error) setMessage(error.message);
    else setMessage("Link do resetu hasła został wysłany na podany adres email.");
  }

  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />
      <section className="mx-auto max-w-md px-6 py-20">
        <Button asChild variant="ghost" className="mb-6 px-0">
          <Link href="/auth/login"><ArrowLeft className="h-4 w-4" /> Powrót do logowania</Link>
        </Button>
        <h1 className="text-3xl font-bold">Reset hasła</h1>
        <p className="mt-2 text-muted-foreground">Podaj adres email powiązany z kontem.</p>
        <form onSubmit={handleReset} className="mt-6 space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          {message && <p className="rounded-md border bg-secondary p-3 text-sm">{message}</p>}
          <Button type="submit" className="w-full" disabled={sending}>
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Wyślij link resetujący
          </Button>
        </form>
      </section>
    </main>
  );
}
