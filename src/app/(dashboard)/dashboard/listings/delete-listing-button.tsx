"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";

export function DeleteListingButton({ id }: { id: string }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Usunąć to ogłoszenie?")) return;

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      alert("Tryb demo: usuwanie niedostępne.");
      return;
    }

    const { error } = await supabase.from("listings").delete().eq("id", id);
    if (error) {
      alert(error.message);
      return;
    }

    router.refresh();
  }

  return (
    <Button variant="ghost" size="sm" onClick={handleDelete}>
      <Trash2 className="h-4 w-4 text-destructive" />
    </Button>
  );
}
