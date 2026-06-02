"use client";

import { useEffect, useState, useCallback } from "react";
import { Bell, Loader2, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  body: string | null;
  is_read: boolean;
  created_at: string;
}

export default function NotificationsPage() {
  const supabase = createSupabaseBrowserClient();
  const demoMode = !isSupabaseConfigured();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = useCallback(async () => {
    if (!supabase) { setLoading(false); return; }
    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user) { setLoading(false); return; }

    const { data } = await supabase
      .from("notifications")
      .select("*")
      .eq("user_id", userData.user.id)
      .order("created_at", { ascending: false })
      .limit(50);

    setNotifications((data || []) as Notification[]);
    setLoading(false);
  }, [supabase]);

  useEffect(() => { fetchNotifications(); }, [fetchNotifications]);

  async function markRead(id: string) {
    if (!supabase) return;
    await supabase.from("notifications").update({ is_read: true }).eq("id", id);
    fetchNotifications();
  }

  async function markAllRead() {
    if (!supabase) return;
    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user) return;
    await supabase.from("notifications").update({ is_read: true }).eq("user_id", userData.user.id).eq("is_read", false);
    fetchNotifications();
  }

  if (demoMode) {
    return (
      <main className="h-full overflow-y-auto p-6 lg:p-8">
        <p className="text-muted-foreground">Tryb demo: skonfiguruj Supabase.</p>
      </main>
    );
  }

  return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Powiadomienia</p>
          <h1 className="text-3xl font-bold">Powiadomienia</h1>
        </div>
        {notifications.some((n) => !n.is_read) && (
          <Button variant="outline" size="sm" onClick={markAllRead}>
            <CheckCheck className="h-4 w-4" /> Oznacz wszystkie jako przeczytane
          </Button>
        )}
      </div>

      {loading ? (
        <div className="mt-6 flex justify-center"><Loader2 className="h-6 w-6 animate-spin" /></div>
      ) : notifications.length === 0 ? (
        <p className="mt-6 text-sm text-muted-foreground">Brak powiadomień.</p>
      ) : (
        <div className="mt-6 space-y-2">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`rounded-lg border p-4 transition-colors ${n.is_read ? "bg-card" : "bg-primary/5 border-primary/20"}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium">{n.title}</p>
                  {n.body && <p className="mt-1 text-sm text-muted-foreground">{n.body}</p>}
                  <p className="mt-1 text-xs text-muted-foreground">
                    {new Date(n.created_at).toLocaleDateString("pl-PL")}
                  </p>
                </div>
                {!n.is_read && (
                  <Button variant="ghost" size="icon" onClick={() => markRead(n.id)}>
                    <CheckCheck className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
