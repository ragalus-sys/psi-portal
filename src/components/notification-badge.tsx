"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function NotificationBadge() {
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    async function fetchCount() {
      const sb = supabase!;
      const { data: { user } } = await sb.auth.getUser();
      if (!user) return;

      const { count } = await sb
        .from("notifications")
        .select("*", { count: "exact", head: true })
        .eq("user_id", user.id)
        .eq("is_read", false);

      setUnreadCount(count || 0);
    }

    fetchCount();

    const channel = supabase!
      .channel("notifications")
      .on("postgres_changes", { event: "*", schema: "public", table: "notifications" }, () => {
        fetchCount();
      })
      .subscribe();

    return () => { supabase!.removeChannel(channel); };
  }, []);

  if (unreadCount === 0) return null;

  return (
    <span className="rounded-md bg-primary px-1.5 py-0.5 text-xs text-primary-foreground">
      {unreadCount > 99 ? "99+" : unreadCount}
    </span>
  );
}
