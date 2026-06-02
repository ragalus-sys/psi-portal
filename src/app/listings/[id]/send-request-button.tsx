"use client";

import { useRouter } from "next/navigation";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function SendRequestButton({
  targetDogId,
  targetOwnerId,
  listingType,
}: {
  targetDogId: string;
  targetOwnerId: string;
  listingType: string;
}) {
  const router = useRouter();

  async function handleClick() {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      router.push("/auth/login");
      return;
    }

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push("/auth/login");
      return;
    }

    if (user.id === targetOwnerId) {
      alert("To Twoje własne ogłoszenie.");
      return;
    }

    const targetField = listingType === "stud" ? "male_dog_id" : "female_dog_id";
    const params = new URLSearchParams({ [targetField]: targetDogId, receiver_id: targetOwnerId });
    router.push(`/dashboard/mating-requests?${params.toString()}`);
  }

  return (
    <Button onClick={handleClick}>
      <Mail className="h-4 w-4" />
      Wyślij zapytanie o krycie
    </Button>
  );
}
