import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function createNotification(
  userId: string,
  type: string,
  title: string,
  body?: string | null
) {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return;

  await supabase.from("notifications").insert({
    user_id: userId,
    type,
    title,
    body: body || null,
    is_read: false,
  });
}

export async function createNotificationFromApi(
  userId: string,
  type: string,
  title: string,
  body?: string | null
) {
  await fetch("/api/notifications", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: userId, type, title, body }),
  });
}
