"use client";

import { useEffect, useState } from "react";
import { Heart, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

interface Favorite {
  id: string;
  target_id: string;
  target_type: string;
  created_at: string;
}

export default function FavoritesPage() {
  const supabase = createSupabaseBrowserClient();
  const demoMode = !isSupabaseConfigured();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (demoMode) {
      setLoading(false);
      setMessage("Tryb demo: skonfiguruj Supabase, aby korzystać z ulubionych.");
      return;
    }

    fetch("/api/favorites")
      .then((res) => res.json())
      .then((data) => {
        if (data.error) setMessage(data.error);
        else setFavorites(data.favorites || []);
      })
      .catch(() => setMessage("Błąd ładowania"))
      .finally(() => setLoading(false));
  }, [demoMode]);

  async function removeFavorite(fav: Favorite) {
    if (!supabase) return;
    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("id", fav.id);

    if (!error) {
      setFavorites((prev) => prev.filter((f) => f.id !== fav.id));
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
        <p className="text-sm text-muted-foreground">Zapisane profile</p>
        <h1 className="text-3xl font-bold">Ulubione</h1>
      </div>

      {message && (
        <p className="mt-6 rounded-md border bg-secondary p-3 text-sm">{message}</p>
      )}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {favorites.map((fav) => (
          <article key={fav.id} className="rounded-lg border bg-card p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-destructive/10">
                  <Heart className="h-5 w-5 text-destructive fill-current" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">{fav.target_id}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {fav.target_type === "dog" ? "Profil psa" : fav.target_type === "kennel" ? "Hodowla" : "Ogłoszenie"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Dodano: {new Date(fav.created_at).toLocaleDateString("pl-PL")}
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => removeFavorite(fav)}>
                <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
              </Button>
            </div>
          </article>
        ))}

        {!loading && favorites.length === 0 && !message && (
          <p className="col-span-full text-center text-sm text-muted-foreground py-10">
            Brak ulubionych. Przeglądaj profile psów i hodowli, aby dodać je do ulubionych.
          </p>
        )}
      </div>
    </main>
  );
}
